/* =====================================================================
   EL MAÑANA NUNCA MUERE · EL FINAL (agente G): a contestar, Alba, el lunes, el tejado y el cartel
   (sufijo MN; las ayudas propias llevan el prefijo de su escena: alm…, des…, lun…, tej…, car…, y fin… las que comparten)
   · A CONTESTAR (MNALM): la Plaza Mayor el sábado por la mañana, sembrada de aviones de papel (FIN_MN.siembra, sorteada una vez en la
     carga). La cuarta silla con Doña Paz haciendo punto. Teo lee uno; Valeria, Hortensia, Tito; Lola en el quiosco; Próspero subido al
     pretil. En `contestan` todo el pueblo escribe (Rosa, encima del sombrero de Ramiro). El Barón, de espaldas (se le pinta la trasera
     encima del sprite), sopla en SON_MN.soplo y los aviones despegan hacia la derecha (hacia Rejilla) en SON_MN.despegan.
   · ALBA (MNDES): la terraza del paseo de la Bruma (drawBruma: la única terraza con mesas que hay), vestida de Molienda: su pizarra,
     mesas de desayuno propias (las de la cena se quitan mientras dura el cuadro), tazas, tostadas. Todo lo de la tarima va en la lista
     de profundidad por delante de BRU.TER.z0 (desZtMN), porque la tarima se pinta entera en esa profundidad. Los personajes son más
     bajos que las mesas: se sientan EN las sillas (pies a 46 cm de la tarima).
   · LUNES (MNLUN): el vestíbulo con la fila de MNV.COLA, de trece: once que fichan (un paso por ¡CLAC!) y, al final, los dos que hablan,
     que no avanzan (hoy nadie empuja). Dos becarios, uno a hombros del otro, apagan la megafonía con el palo de una escoba (SON_MN.megaOff).
   · EL TEJADO (MNTEJ): cinco planos, uno por golpe de chapa (SON_MN.chapas): el tejado, el Gran Escáner oxidado, el charco, el charco
     de cerca, el pico. «...Cuec». Negro.
   · EL CARTEL (MNCAR): la tarjeta con «MAÑANA · ______», la frase, RAMIRO LAGOS VOLVERÁ, un avión rosa y, con el último golpe, «...Cuec».
   Lo que escriben otros módulos (avionMN, bandadaPantMN, bocinaMN, tarjetaPantMN, charcoMN, el sprite b48, SON_MN…) se llama con guarda
   y tiene aquí un sustituto sencillo. Todo es función de t.
   ===================================================================== */
const FIN_MN = {};
const finFadesMN = (t, S, fi = .8, fo = .6) => { fadeTo('#000', 1 - seg(t, S.A, S.A + fi)); if (fo > 0 && t > S.END - fo) fadeTo('#000', seg(t, S.END - fo, S.END)); };
/* los instantes exactos del sonido (SON_MN, de 65_musica.js) si ya existen */
const finSonMN = (k, def) => (typeof SON_MN !== 'undefined' && SON_MN[k] !== undefined) ? SON_MN[k] : def;
/* un avión de papel en el mundo y en pantalla (los de 20_cosas.js si existen; si no, tres trazos) */
function finAvionMN(x, y, z, k = 1, o = {}) { if (z - CAM.z < 20) return; if (typeof avionMN === 'function') { avionMN(x, y, z, k, o); return; }
  const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(249,247,240)'; ctx.beginPath(); ctx.moveTo(p[0] + 12 * s, p[1]); ctx.lineTo(p[0] - 12 * s, p[1] - 5 * s); ctx.lineTo(p[0] - 7 * s, p[1] + 3 * s); ctx.closePath(); ctx.fill(); }
function finAvionPantMN(cx, cy, s, rot = 0, o = {}) { if (typeof avionPantMN === 'function') { avionPantMN(cx, cy, s, rot, o); return; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(cx, cy); ctx.rotate(rot); ctx.globalAlpha = o.a ?? 1; ctx.fillStyle = 'rgb(248,216,222)'; ctx.beginPath(); ctx.moveTo(s * .5, 0); ctx.lineTo(-s * .5, -s * .22); ctx.lineTo(-s * .3, s * .12); ctx.closePath(); ctx.fill(); ctx.restore(); T0(); }
/* una hoja de formulario en el mundo (21 × 30 cm × k), de cara: los pliegues del avión que fue y, con o.escrito (0…1), renglones a boli;
   o.plano: tumbada sobre algo; o.rot */
function finHojaMN(x, y, z, k = 1, o = {}) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * k, w = 21 * s, h = 29.7 * s * (o.plano ? .36 : 1), n = 6; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = 'rgba(30,26,40,.22)'; ctx.fillRect(-w / 2 + 1.2 * s, -h / 2 + 1.2 * s, w, h); ctx.fillStyle = cssc(o.col || [249, 247, 240]); ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = 'rgba(170,170,184,.6)'; ctx.lineWidth = Math.max(.4 / U, .25 * s); ctx.beginPath(); ctx.moveTo(0, -h / 2); ctx.lineTo(0, h / 2); ctx.moveTo(-w / 2, -h * .12); ctx.lineTo(0, -h / 2); ctx.lineTo(w / 2, -h * .12); ctx.stroke();
  const e = clamp(o.escrito ?? 0); if (e > 0) { ctx.strokeStyle = 'rgba(38,52,120,.85)'; ctx.lineWidth = Math.max(.5 / U, .55 * s); ctx.beginPath(); for (let i = 0; i < n; i++) { const u = clamp(e * n - i); if (u <= 0) break; const yy = -h * .3 + i * h * .12; ctx.moveTo(-w * .36, yy); ctx.lineTo(-w * .36 + w * .72 * u * (i === n - 1 ? .5 : 1), yy); } ctx.stroke(); }
  ctx.restore(); }
/* el lápiz que escribe: un palito amarillo que tiembla sobre la hoja */
function finLapizMN(x, y, z, t, ph = 0, k = 1) { if (z - CAM.z < 20) return; const p = PJ(x + Math.sin(t * 19 + ph) * 3 * k, -(y + Math.abs(Math.sin(t * 23 + ph)) * 1.5 * k), z), s = PS(z) * k; ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgb(236,186,60)'; ctx.lineWidth = Math.max(1 / U, 1.7 * s); ctx.beginPath(); ctx.moveTo(p[0] + 1 * s, p[1] - 2 * s); ctx.lineTo(p[0] + 6 * s, p[1] - 13 * s); ctx.stroke(); ctx.strokeStyle = 'rgb(50,44,52)'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 1 * s, p[1] - 2 * s); ctx.stroke(); ctx.lineCap = 'butt'; }

/* =====================================================================
   A CONTESTAR · la Plaza Mayor, sábado 9 de enero, 9:00
   ===================================================================== */
const ALM_MN = { SILLA: [196, 780], PLACA: [124, 0, 764], TEO: [-260, 620], VAL: [-380, 640], HOR: [370, 660], TITO: [60, 560], PROS: [-60, 792], PY: 50, BAR: [700, 66, 760], LOLA: [-1500, 70, 1105],
  RAM: [-640, 500], ROSA: [-752, 520],
  GENTE: [['severino', -940, 690], ['pipa', -1000, 560], ['bruno', -1270, 720], ['capitan', -1330, 600], ['clemencia', 980, 900], ['botones', 1150, 850], ['tarifa', 1340, 720], ['anselmo', 990, 520]] };
/* la siembra: dónde cayó cada avión (una vez, en la carga). En el adoquín, en el pretil de la fuente, en los bancos, en el quiosco y en
   los naranjos. Cada uno: {x, y, z, rot, col, k, pos (posado), llega (los rezagados: el segundo en que aterrizan, contado desde S.plaza)} */
function almSiembraMN() { const r = mulberry32(3109), L = [], P = ALM_MN, ocup = [P.TEO, P.VAL, P.HOR, P.TITO, P.RAM, P.ROSA, [P.BAR[0], P.BAR[2]], P.SILLA, [P.PLACA[0], P.PLACA[2]], [P.PROS[0], P.PROS[1]]].concat(P.GENTE.map(g => [g[1], g[2]]));
  let n = 0; while (L.length < 176 && n++ < 6000) { const x = -1750 + r() * 3500, z = -180 + r() * 1790; if (z < 300 && Math.abs(x) > 1100 + z) continue;
    if (Math.hypot(x, (z - 1000) * 1.25) < 330 || Math.hypot(x + 1500, z - 1250) < 320) continue;
    if (ocup.some(([a, b]) => Math.abs(x - a) < 64 && Math.abs(z - b) < 44) || L.some(q => Math.abs(q.x - x) < 50 && Math.abs(q.z - z) < 30)) continue;
    L.push({ x, y: 2, z, rot: r() * TAU, col: r() < .45 ? 0 : 1 + Math.floor(r() * 4), k: 1.5 + r() * .5, pos: true }); }
  L.slice(0, 4).forEach((q, i) => { q.llega = 1.2 + i * .85; });
  for (const [x, dz] of [[-158, 0], [-112, 6], [34, 4], [92, -2], [154, 5]]) L.push({ x, y: 52, z: 774 + dz, rot: r() * TAU, col: Math.floor(r() * 5), k: 1.4, pos: true });
  for (const [bx, bz] of [[-560, 760], [560, 760], [-380, 1300], [380, 1300]]) L.push({ x: bx + (r() - .5) * 60, y: 47, z: bz - 6, rot: r() * TAU, col: Math.floor(r() * 5), k: 1.4, pos: true });
  for (const [tx, tz] of [[-800, 1550], [850, 1560], [-2300, 1450], [2400, 720]]) for (let i = 0; i < 4; i++) L.push({ x: tx - 130 + i * 86 + r() * 30, y: 330 + r() * 150, z: tz - 30, rot: r() * TAU, col: Math.floor(r() * 5), k: 1.7, pos: false, alabeo: (r() - .5) * 1.2, cabeceo: (r() - .5) * .7 });
  for (const [dx, dz] of [[-96, -40], [104, -30], [30, -120]]) L.push({ x: P.LOLA[0] + dx, y: P.LOLA[1] + 2, z: P.LOLA[2] + dz + 60, rot: r() * TAU, col: Math.floor(r() * 5), k: 1.4, pos: true });
  FIN_MN.siembra = L; }
LOAD_MO.push(['Sembrando la plaza de aviones…', () => almSiembraMN()]);
/* el Barón, DE ESPALDAS: su sprite (baronDraw: flota sobre su chorro) y, pintada encima en sus mismas celdas, la trasera de un secamanos:
   esmalte liso, la pletina de pared con sus cuatro tornillos, la rejilla, la etiqueta y el cable */
function almBaronMN(t, x, y, z, soplo) { if (z - CAM.z < 30) return; const f = { blow: soplo > .1 };
  if (typeof baronDraw === 'function') baronDraw(t, x, y, z, f, { jet: lerp(.35, 1, soplo), jetLen: 150 }); else { pxDraw(ELENCO.secamanos ? 'secamanos' : 'teo', f, x, y, z, {}); posMark('secamanos', x, y, z, 90); }
  if (!ELENCO.secamanos) return; const yy = y + (typeof baronBob === 'function' ? baronBob(t) : 0), c = pxCell('secamanos', z), [fx, fy] = pxFoot(x, yy, z), X0 = Math.round(fx - 10.5 * c), Y0 = Math.round(fy - 26 * c), R = (i, j, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(X0 + i * c, Y0 + j * c, w * c, h * c); };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  R(0, 2, 20, 14, 'rgb(226,224,216)'); R(17, 2, 3, 14, 'rgb(198,196,190)'); R(0, 14, 20, 2, 'rgb(198,196,190)'); R(0, 1, 20, 1, 'rgb(244,243,238)');
  R(5, 4, 10, 7, 'rgb(150,154,164)'); R(5, 4, 10, 1, 'rgb(182,186,196)'); R(6, 5, 1, 1, 'rgb(52,52,60)'); R(13, 5, 1, 1, 'rgb(52,52,60)'); R(6, 9, 1, 1, 'rgb(52,52,60)'); R(13, 9, 1, 1, 'rgb(52,52,60)'); R(9, 6, 2, 3, 'rgb(112,116,128)');
  for (let i = 0; i < 3; i++) R(1, 5 + i * 2, 3, 1, 'rgb(120,124,134)'); R(16, 11, 3, 2, 'rgb(246,240,214)'); R(16, 12, 2, 1, 'rgb(150,150,160)');
  R(1, 16, 1, 4, 'rgb(52,52,60)'); R(0, 20, 1, 3, 'rgb(52,52,60)'); R(-1, 23, 2, 1, 'rgb(52,52,60)');
  ctx.restore(); T0(); }
/* la onda de aire caliente que corre por el adoquín desde el Barón (a = segundos desde el soplido) */
function almOndaMN(x, z, a) { if (a <= 0 || a > 2.6) return; for (let k = 0; k < 3; k++) { const R = (a - k * .22) * 1500; if (R <= 0 || R > 3600) continue; const al = .34 * (1 - R / 3600), N = 40; ctx.beginPath(); let on = false;
    for (let i = 0; i <= N; i++) { const th = i / N * TAU, zz = z + Math.sin(th) * R * .8; if (zz - CAM.z < 60) { on = false; continue; } const p = PJ(x + Math.cos(th) * R, -1, zz); on ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); on = true; }
    ctx.strokeStyle = `rgba(255,224,170,${al})`; ctx.lineWidth = Math.max(1, (26 - k * 6) * PS(z)); ctx.stroke(); } }
function sceneAlmagreMN(t) { T_TP = t; SOL.on = 0; const S = MNALM, P = ALM_MN, [SX, SZ] = P.SILLA, [BX, BY, BZ] = P.BAR, [LX, LY, LZ] = P.LOLA, TS = finSonMN('soplo', S.sopla + .6), TD = finSonMN('despegan', S.sopla + 1.2);
  const escribe = t >= S.contestan + .15 && t < S.vuelven - .35, listo = t >= S.vuelven - .35, eU = seg(t, S.contestan + .3, S.vuelven - .5), soplo = seg(t, TS - .1, TS + .25) * (1 - seg(t, S.END - 1.4, S.END - .4));
  const cierra = t > S.nomirenE + .2 && t < TD + .5, mira = t >= TD + .5, cara = (e = {}) => ({ ...e, ...(cierra ? { blink: true, wide: false } : {}), ...(mira ? { wide: t < TD + 1.7, happy: true } : {}) });
  /* cuándo despega cada avión (la onda tarda en llegar) y dónde está entonces */
  const sale = (x, z, i) => TD + Math.hypot(x - BX, z - BZ) / 1700 + hsh(i, 9) * .45;
  const vuela = (q, i, put_) => { const a = t - sale(q.x, q.z, i); if (a > 3.6) return; let x = q.x, y = q.y, z = q.z, o = { rot: q.rot, col: q.col, posado: q.pos, alabeo: q.alabeo, cabeceo: q.cabeceo };
    if (q.llega !== undefined) { const b = S.plaza + q.llega - t; if (b > 0) { x += b * 300; y += 46 * b + 60 * b * b; o = { rot: PI, col: q.col, cabeceo: -.12, alabeo: Math.sin(t * 3 + i) * .25 }; } }
    if (a > 0) { const u = clamp(a / .5); x += a * 240 + a * a * 300; y += 50 * a + 250 * a * a; z += a * 50; o = { rot: lerp(Math.atan2(Math.sin(q.rot), Math.cos(q.rot)), 0, sm(u)), col: q.col, cabeceo: .32 * u, alabeo: Math.sin(t * 6 + i) * .3 }; }
    else if (t > TS && q.pos) y += Math.abs(Math.sin(t * 30 + i)) * 1.5 * seg(t, TS, TD);
    put_(z, () => finAvionMN(x, y, z, q.k, o)); };
  /* --- los planos --- */
  const wide = cEnc(0, 800, .64, -150, 110, -400, -260), duoTV = cEnc(-322, 630, 3.1, -62, 60, 210, -92), valC = cuTP('valeria', ...P.VAL, 1.0, { d: 320, dx: 16 }), horC = cuTP('hortensia', ...P.HOR, .92, { d: 320 }), titoC = cuTP('tito', ...P.TITO, 1.0, { d: 300 }),
    kiosko = cEnc(LX, LZ, 1.9, -(LY + 74), 30, LZ - 560, -(LY + 110)), lolaC = cuTP('lola', LX, LZ, .92, { y: LY, d: 340 }), prosC = cEnc(-90, 792, 1.9, -110, 20, 272, -130), grupo = cEnc(0, 700, 1.5, -70, 70, 120, -190),
    rosaC = cEnc(-790, 510, 3.4, -50, 60, 110, -84), barC = cEnc(BX, BZ, 3.4, -(BY + 46), 40, BZ - 440, -(BY + 80)), wideB = cEnc(140, 800, .7, -160, 100, -400, -250), cielo = { ...wideB, ty: wideB.ty + 300 };
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .92)], [S.lee, wide]])], [S.lee, t2 => camKeys(t2, [[S.lee, push(duoTV, .94)], [S.servimos, duoTV]])], [S.servimos - .12, valC], [S.semillas - .12, horC], [S.tenernombre - .12, titoC],
    [S.lola, t2 => camKeys(t2, [[S.lola, kiosko], [S.cartas, push(kiosko, 1.08)]])], [S.cartas - .1, lolaC], [S.contestar - .12, prosC], [S.contestan, t2 => camKeys(t2, [[S.contestan, grupo], [S.contestan + 1.9, push(grupo, 1.06)]])], [S.contestan + 1.9, t2 => camKeys(t2, [[S.contestan + 1.9, rosaC], [S.vuelven, push(rosaC, 1.06)]])],
    [S.vuelven - .12, titoC], [S.nomiren - .12, t2 => camKeys(t2, [[S.nomiren, barC], [S.sopla, push(barC, 1.07)]])], [S.sopla, t2 => camKeys(t2, [[S.sopla, push(wideB, 1.05)], [TD + .9, wideB], [S.END, cielo]])]]));
  fill('#000');
  plazaRR(t, { dia: 'siete', mesa: false, hour: 9 - S.A / 3600, items: put_ => {
    /* la onda del Barón, por el suelo (lo primero) */
    put_(1795, () => almOndaMN(BX, BZ, t - TS));
    /* la silla junto a la fuente con su placa; Doña Paz hace punto (y tiene un avión en el regazo) */
    { const pf = { talk: false, blink: cierra || blinkAt(t, 9), happy: true }; let G = { asiento: [SX, 50, SZ] };
      if (typeof finSillaRR === 'function') G = finSillaRR(t, put_, SX, SZ, { dir: 0 }, pf) || G; else if (typeof sillaRR === 'function') G = sillaRR(t, put_, SX, 0, SZ, { sentada: 1, quien: 'paz', quienF: pf, dir: 0 }) || G;
      const py = G.asiento[1]; if (typeof epiPuntoRR === 'function') put_(SZ - 31, () => epiPuntoRR(SX - 3, py + 27, SZ - 24, t, null));
      put_(P.PLACA[2], () => { if (typeof epiPlacaRR === 'function') epiPlacaRR(P.PLACA[0], P.PLACA[1], P.PLACA[2], 1.15); else if (typeof placaSillaRR === 'function') placaSillaRR(P.PLACA[0], 58, P.PLACA[2], 1, { pie: true }); }); }
    /* los aviones */
    FIN_MN.siembra.forEach((q, i) => vuela(q, i, put_));
    /* lo que lleva cada uno en cada momento: la hoja y el lápiz (contestan) o su avión ya contestado en alto (vuelven) */
    const lleva = (id, x, z, y0, lado, i, o = {}) => { const A = ALTO[id] ?? 70;
      if (escribe) put_(z - 1.5, () => { const hx = o.hx ?? x + lado * (A * .2 + 22), hy = o.hy ?? y0 + A * .44; finHojaMN(hx, hy, z - 3, 1.25, { rot: o.plano ? 0 : lado * .14, escrito: eU, plano: o.plano }); finLapizMN(hx - 3 + eU * 6, hy + (o.plano ? 2 : 4 - ((eU * 6) % 1) * 3), z - 3.2, t, i, 1.2); });
      else if (listo) { const q = { x: x + lado * 14, y: y0 + A + 12 + Math.sin(t * 3 + i) * 2, z: z - 2, rot: 0, col: i % 5, k: 1.5, pos: false, cabeceo: .2 }; vuela(q, 200 + i, put_); } };
    /* Teo y Valeria */
    { const [x, z] = P.TEO, lee = t >= S.lee + .5 && t < S.semillas, f = cara({ wide: win(t, S.desayunar - .2, S.desayunarE), happy: t > S.servimos });
      vecTP(put_, t, 'teo', f, x, z, { flip: false, after: () => { if (lee) finHojaMN(x + 40, 50 + sm(seg(t, S.lee + .5, S.lee + 1.1)) * 12, z - 3, 1.35, { rot: .1, escrito: .3 }); } }); lleva('teo', x, z, 0, 1, 1); }
    { const [x, z] = P.VAL; vecTP(put_, t, 'valeria', cara({ happy: t > S.desayunar }), x, z, { flip: true }); lleva('valeria', x, z, 0, -1, 2); }
    /* Hortensia (un avión entre las flores), Tito, Próspero en el pretil */
    { const [x, z] = P.HOR, lee = t >= S.servimos && t < S.contestan; vecTP(put_, t, 'hortensia', cara({ happy: t > S.semillas - .2 }), x, z, { flip: true, after: () => { if (t < TD) finAvionMN(x + 6, (ALTO.hortensia ?? 96) - 2, z - 1, 1.3, { posado: true, rot: 2.4, col: 3 }); if (lee) finHojaMN(x - 44, 52, z - 3, 1.35, { rot: -.1, escrito: .25 }); } }); lleva('hortensia', x, z, 0, -1, 3); }
    { const [x, z] = P.TITO, lee = t >= S.semillas && t < S.contestan; vecTP(put_, t, 'tito', cara({ wide: win(t, S.tenernombre - .2, S.tenernombreE + .3), happy: t > S.contestar }), x, z, { flip: false, after: () => { if (lee) finHojaMN(x + 34, 40, z - 3, 1.3, { rot: .12, escrito: .2 }); } }); lleva('tito', x, z, 0, 1, 4); }
    { const [x, z] = P.PROS, y = P.PY + (win(t, S.contestar, S.contestarE) ? Math.abs(Math.sin((t - S.contestar) * 7)) * 5 : 0); vecTP(put_, t, 'prospero', cara({ sash: true, happy: true }), x, z, { y, flip: false, shadow: false }); lleva('prospero', x, z, P.PY, 1, 5, { hx: x + 52, hy: P.PY + 3, plano: true }); }
    /* Rosa escribe encima del sombrero de Ramiro (que tenía un avión en el ala) */
    { const [rx, rz] = P.RAM, [ox, oz] = P.ROSA, ry = ALTO.ramiro ?? 46; vecTP(put_, t, 'ramiro', ramTP(t, cierra ? { blink: true } : {}), rx, rz, { flip: true, after: () => { if (t < S.contestan) finAvionMN(rx + 2, ry - 3, rz - 1, 1.2, { posado: true, rot: .6, col: 2 }); } });
      vecTP(put_, t, 'rosa', cara({ happy: true }), ox, oz, { flip: false });
      if (escribe) put_(rz - 2, () => { finHojaMN(rx, ry + 1, rz - 2, 1.3, { plano: true, escrito: eU }); finLapizMN(rx - 6 + eU * 8, ry + 3, rz - 2.2, t, 7, 1.2); }); else if (listo) { vuela({ x: ox + 30, y: 96 + 10, z: oz - 2, rot: 0, col: 2, k: 1.5, pos: false, cabeceo: .2 }, 207, put_); vuela({ x: rx, y: ry + 12, z: rz - 2, rot: 0, col: 0, k: 1.3, pos: false, cabeceo: .2 }, 208, put_); } }
    /* Lola, en el quiosco, con su radio */
    vecTP(put_, t, 'lola', cara({ phones: true, happy: true, sing: hablaTP('lola', t) }), LX, LZ, { y: LY, flip: false, shadow: false, after: () => { if (typeof radioTP === 'function') radioTP(t, LX + 54, LY, LZ - 2, 1.3, 1); if (win(t, S.lola + .4, S.contestan)) finHojaMN(LX - 40, LY + 44, LZ - 3, 1.3, { rot: -.1, escrito: .3 }); } }); lleva('lola', LX, LZ, LY, -1, 6);
    /* el pueblo */
    P.GENTE.forEach(([id, x, z], i) => { vecTP(put_, t, id, cara({ happy: t > S.contestar }), x, z, { flip: x > 0, noMark: true }); lleva(id, x, z, 0, x > 0 ? -1 : 1, 10 + i); });
    /* el Barón, de espaldas a todos, flotando sobre su chorro */
    put_(BZ, () => almBaronMN(t, BX, BY, BZ, soplo));
  }, fx: () => { if (soplo > .02 && typeof lineasVientoCB === 'function') lineasVientoCB(t, soplo * .8, 1, '255,236,210'); } });
  /* los tres mil, de vuelta a Rejilla */
  if (t > TD && typeof bandadaPantMN === 'function') bandadaPantMN(t, TD, { n: 1500, de: [-.25, .3, .95, 1.0], hacia: [1.25, -.62], dur: 2.6, prof: .46, seed: 31 });
  if (t > TS && t < TS + .9) ono('¡FFFFUUU!', t, TS, BX + 40, BY + 120, BZ - 20, '#fff0d0', .9);
  postFx(t, { tone: [255, 244, 222], vig: .4 }); finFadesMN(t, S, .9, .7); }

/* =====================================================================
   ALBA · la terraza, domingo 10 de enero, 10:30
   ===================================================================== */
const DES_MN = { Y: 30, SEAT: 46, TOP: 74, M: [1010, 1200], M2: [1420, 1200], OFF: 96, OTRAS: [[600, 1200, 0], [1800, 1205, 1], [690, 1352, 2], [1700, 1352, 3]], PIZ: [474, 1106], VAL0: [1690, 1128], VAL1: [1292, 1126] };
/* la tarima de la terraza se pinta entera en BRU.TER.z0: lo que va encima entra en la lista justo por delante, ordenado por su z */
const desZtMN = z => 1079 - (1420 - z) * .002;
/* una vez, en la carga: la carta (el avión de la 48 desplegado, con la respuesta de Valeria) y la pizarra de Molienda */
function desPaintMN() { if (FIN_MN.carta) return; if (typeof BRX !== 'undefined' && !BRX.deck && typeof brumaPaint === 'function') brumaPaint();
  { const w = 800, h = 1130, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(4107); g.fillStyle = 'rgb(250,247,238)'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,250' : '170,160,140'},${.04 + r() * .07})`; g.fillRect(r() * w, r() * h, 1 + r() * 5, 1); }
    /* lo impreso por la otra cara, que se transparenta */
    g.fillStyle = 'rgba(150,152,166,.12)'; g.fillRect(70, 70, 660, 46); for (let i = 0; i < 16; i++) g.fillRect(70, 170 + i * 56, 660 - (i % 3) * 90, 5);
    /* los pliegues del avión que fue */
    const pl = (x0, y0, x1, y1) => { g.strokeStyle = 'rgba(120,112,100,.3)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x0 + 2.2, y0); g.lineTo(x1 + 2.2, y1); g.stroke(); };
    pl(w / 2, 0, w / 2, h); pl(0, 400, w / 2, 0); pl(w, 400, w / 2, 0); pl(200, h, w / 2, 0); pl(600, h, w / 2, 0);
    /* lo que escribió la 48, a boli */
    g.save(); g.translate(96, 250); g.rotate(-.025); g.fillStyle = 'rgba(38,52,120,.92)'; g.font = '700 84px "Caveat", cursive'; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillText('Desayunar despacio.', 0, 0); g.restore();
    /* la respuesta, con otra letra y otra tinta (la de Valeria, color café) */
    g.fillStyle = 'rgba(112,64,38,.94)'; g.font = 'italic 50px "Playfair Display", serif'; ['Aquí se desayuna despacio', 'los domingos.', 'Pregunta por Valeria.'].forEach((s, i) => { g.save(); g.translate(120 + i * 6, 430 + i * 74 + (i === 2 ? 22 : 0)); g.rotate(.012); g.fillText(s, 0, 0); g.restore(); });
    g.save(); g.translate(120, 880); g.rotate(-.01); g.font = 'italic 54px "Playfair Display", serif'; g.fillText('P. D.: ¿Cómo te llamas?', 0, 0); g.restore();
    /* el cerco de una taza y el sello de la casa */
    g.strokeStyle = 'rgba(134,84,48,.3)'; g.lineWidth = 9; g.beginPath(); g.arc(610, 716, 62, .4, TAU - .5); g.stroke(); g.strokeStyle = 'rgba(134,84,48,.14)'; g.lineWidth = 3; g.beginPath(); g.arc(612, 718, 70, 1, 4.6); g.stroke();
    if (typeof marcaLogo === 'function') { g.save(); g.globalAlpha = .5; marcaLogo(g, 'molienda', 590, 960, 110, { layout: 'emblema', mono: [112, 64, 38], monoBg: [250, 247, 238] }); g.restore(); }
    FIN_MN.carta = c; }
  { const w = 300, h = 420, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(4108); g.fillStyle = 'rgb(126,88,54)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,230,190,.25)'; g.fillRect(0, 0, w, 4); g.fillStyle = 'rgb(44,52,50)'; g.fillRect(14, 14, w - 28, h - 28);
    for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(240,240,230,${.02 + r() * .05})`; g.fillRect(14 + r() * (w - 28), 14 + r() * (h - 28), 2 + r() * 26, 1.2); }
    if (typeof marcaLogo === 'function') marcaLogo(g, 'molienda', w / 2 - 38, 30, 76, { layout: 'emblema', mono: [244, 240, 226], monoBg: [44, 52, 50] });
    g.fillStyle = 'rgba(244,240,226,.95)'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '700 48px "Playfair Display", serif'; g.fillText('Molienda', w / 2, 158); g.font = '700 19px "Josefin Sans", sans-serif'; g.fillText('E N   L A   T E R R A Z A', w / 2, 188);
    g.font = '700 58px "Caveat", cursive'; g.fillText('Desayunos', w / 2, 264); g.fillStyle = 'rgba(252,216,112,.96)'; g.font = '700 66px "Caveat", cursive'; g.fillText('despacio', w / 2, 326); g.fillRect(64, 338, 172, 3);
    g.fillStyle = 'rgba(244,240,226,.8)'; g.font = '700 30px "Caveat", cursive'; g.fillText('(los domingos)', w / 2, 380); FIN_MN.pizarra = c; } }
LOAD_MO.push(['Poniendo las mesas de la terraza…', () => desPaintMN()]);
/* la pizarra de caballete, de pie en la tarima */
function desPizarraMN(x, z) { const c = FIN_MN.pizarra; if (!c || z - CAM.z < 30) return; const y = DES_MN.Y, p = PJ(x, -(y + 96), z), s = PS(z), b = PJ(x, -y, z);
  ctx.fillStyle = 'rgba(30,24,34,.3)'; ctx.beginPath(); ctx.ellipse(b[0] + 6 * s, b[1], 36 * s, 6 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(96,66,40)'; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.beginPath(); for (const dx of [-27, 27]) { ctx.moveTo(p[0] + dx * s, p[1] + 80 * s); ctx.lineTo(p[0] + dx * 1.1 * s, b[1]); } ctx.stroke();
  ctx.imageSmoothingEnabled = true; ctx.drawImage(c, p[0] - 31 * s, p[1], 62 * s, 86.8 * s); }
/* una mesa redonda de desayuno (mantel crema con la lista verde de Molienda) sobre la tarima */
function desMesaMN(x, z) { if (z - 50 - CAM.z < 30) return; const y = -DES_MN.Y, h = DES_MN.TOP, s = PS(z), b = PJ(x, y, z), a = PJ(x, y - h, z - 46), c2 = PJ(x, y - h, z + 46), cy = (a[1] + c2[1]) / 2, ry = Math.max(3 * s, Math.abs(a[1] - c2[1]) / 2), cx = a[0], rx = 46 * s;
  if (typeof sombraContacto === 'function') sombraContacto(x - 34, x + 34, z - 20, z + 20, { y, r: 22, a: .4, round: true, n: 2 });
  bruVara([x, y - h + 6, z], [x, y, z], 3, [46, 44, 48]); ctx.fillStyle = 'rgb(46,44,48)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 20 * s, 5.5 * s, 0, 0, TAU); ctx.fill();
  const q = PJ(x, y - h + 20, z)[1]; ctx.fillStyle = 'rgb(226,220,204)'; ctx.beginPath(); ctx.moveTo(cx - rx, cy); ctx.lineTo(cx + rx, cy); ctx.lineTo(cx + rx * .95, q); ctx.quadraticCurveTo(cx, q + ry * .9, cx - rx * .95, q); ctx.closePath(); ctx.fill();
  { const g = ctx.createLinearGradient(cx - rx, 0, cx + rx, 0); g.addColorStop(0, 'rgba(110,100,110,.32)'); g.addColorStop(.35, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(100,90,100,.38)'); ctx.fillStyle = g; ctx.fill(); }
  ctx.strokeStyle = 'rgb(62,120,84)'; ctx.lineWidth = Math.max(.6 / U, 1.8 * s); ctx.beginPath(); ctx.moveTo(cx - rx * .95, q - 4 * s); ctx.quadraticCurveTo(cx, q + ry * .9 - 4 * s, cx + rx * .95, q - 4 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(250,247,238)'; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(160,150,130,.5)'; ctx.lineWidth = Math.max(.5 / U, .8 * s); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, PI); ctx.stroke(); }
/* una silla de forja: lado −1 / 1 (el respaldo, por fuera) o 0 (el respaldo detrás); coj = cojines encima (para Ramiro) */
function desSillaMN(x, z, lado = 0, coj = 0) { if (z - 20 - CAM.z < 30) return; const y = -DES_MN.Y, c = [58, 60, 66], d = [44, 46, 52];
  for (const [ox, oz] of [[-14, 14], [14, 14], [-14, -10], [14, -10]]) bruVara([x + ox, y - 42, z + oz], [x + ox * 1.12, y, z + oz], 1.4, d);
  if (lado) { const bx = x + lado * 17; bruVara([bx, y - 44, z + 14], [bx, y - 100, z + 16], 1.6, c); bruVara([bx, y - 44, z - 10], [bx, y - 100, z - 10], 1.6, c); bruVara([bx, y - 100, z + 16], [bx, y - 100, z - 10], 1.8, c); bruVara([bx, y - 74, z + 15], [bx, y - 74, z - 10], 1.2, c); }
  else { for (const ox of [-15, 15]) bruVara([x + ox, y - 44, z + 17], [x + ox, y - 100, z + 19], 1.6, c); bruVara([x - 15, y - 100, z + 19], [x + 15, y - 100, z + 19], 1.8, c); bruVara([x - 15, y - 74, z + 18], [x + 15, y - 74, z + 18], 1.2, c); }
  box3({ x0: x - 18, x1: x + 18, y0: y - 46, y1: y - 41, z0: z - 14, z1: z + 18 }, { front: c, top: [86, 88, 96], left: d, right: d });
  for (let i = 0; i < coj; i++) { const cc = [[214, 96, 84], [96, 150, 190]][i % 2], y1 = y - 46 - i * 7; box3({ x0: x - 16, x1: x + 16, y0: y1 - 7, y1, z0: z - 12, z1: z + 14 }, { front: cc, top: cc.map(v => Math.min(255, v + 26)), left: cc.map(v => v * .8), right: cc.map(v => v * .8) }); } }
/* una taza de café con su plato (o.sinPlato, o.soloPlato), el asa a un lado (o.asa) y su vaho (o.humo) */
function desTazaMN(x, y, z, t, o = {}) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1), asa = o.asa ?? 1;
  if (!o.sinPlato) { ctx.fillStyle = 'rgba(90,80,90,.25)'; ctx.beginPath(); ctx.ellipse(p[0] + .8 * s, p[1] + .8 * s, 8.5 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(254,252,246)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 8.5 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(150,140,130,.5)'; ctx.lineWidth = Math.max(.4 / U, .4 * s); ctx.stroke(); }
  if (o.soloPlato) return;
  ctx.fillStyle = 'rgb(246,243,236)'; ctx.beginPath(); ctx.moveTo(p[0] - 5 * s, p[1] - 8 * s); ctx.lineTo(p[0] + 5 * s, p[1] - 8 * s); ctx.lineTo(p[0] + 3.6 * s, p[1] - .6 * s); ctx.lineTo(p[0] - 3.6 * s, p[1] - .6 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(180,174,180,.8)'; ctx.fillRect(p[0] + 2 * s, p[1] - 7.6 * s, 1.5 * s, 6.6 * s);
  ctx.fillStyle = 'rgb(96,56,34)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 8 * s, 5 * s, 1.5 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(250,248,242)'; ctx.lineWidth = Math.max(.6 / U, 1 * s); ctx.stroke();
  ctx.beginPath(); ctx.arc(p[0] + asa * 5.4 * s, p[1] - 4.6 * s, 2.2 * s, -PI / 2, PI / 2, asa < 0); ctx.stroke();
  if (o.humo !== 0) for (let i = 0; i < 2; i++) { const u = (t * .45 + i * .5 + x * .013) % 1; ctx.fillStyle = `rgba(255,255,255,${.34 * Math.sin(u * PI) * (o.humo ?? 1)})`; ctx.beginPath(); ctx.arc(p[0] + Math.sin(u * 5 + i * 2) * 2.4 * s, p[1] - (10 + u * 16) * s, (1.6 + u * 2.6) * s, 0, TAU); ctx.fill(); } }
/* un plato con dos tostadas (tipo par) o con un cruasán (impar) */
function desPlatoMN(x, y, z, tipo = 0) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgba(90,80,90,.22)'; ctx.beginPath(); ctx.ellipse(p[0] + s, p[1] + s, 12 * s, 3.6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(254,252,246)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 12 * s, 3.6 * s, 0, 0, TAU); ctx.fill();
  if (tipo % 2 === 0) for (const dx of [-4, 3]) { ctx.fillStyle = 'rgb(176,112,52)'; ctx.fillRect(p[0] + (dx - 4) * s, p[1] - 4.4 * s, 8.4 * s, 4 * s); ctx.fillStyle = 'rgb(236,190,110)'; ctx.fillRect(p[0] + (dx - 3.4) * s, p[1] - 4 * s, 7.2 * s, 2.6 * s); }
  else { ctx.lineCap = 'round'; ctx.strokeStyle = 'rgb(206,140,56)'; ctx.lineWidth = 4.4 * s; ctx.beginPath(); ctx.arc(p[0], p[1] + 1 * s, 6.5 * s, PI * 1.12, PI * 1.88); ctx.stroke(); ctx.strokeStyle = 'rgb(244,200,120)'; ctx.lineWidth = 1.4 * s; ctx.beginPath(); ctx.arc(p[0], p[1] + .4 * s, 6.5 * s, PI * 1.2, PI * 1.8); ctx.stroke(); ctx.lineCap = 'butt'; } }
/* el lazo de papel de Alba (amarillo y rosa, los colores del alba), suelto */
function desLazoMN(x, y, z, k = 1, rot = 0) { if (z - CAM.z < 20 || k <= .02) return; const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  ctx.fillStyle = 'rgb(252,216,112)'; ctx.beginPath(); ctx.moveTo(-1 * s, 0); ctx.lineTo(-11 * s, -5 * s); ctx.lineTo(-11 * s, 5 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(247,152,176)'; ctx.beginPath(); ctx.moveTo(1 * s, 0); ctx.lineTo(11 * s, -5 * s); ctx.lineTo(11 * s, 5 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(252,248,234)'; ctx.fillRect(-2.2 * s, -2.4 * s, 4.4 * s, 4.8 * s); ctx.restore(); }
/* cuánto lleva levantada la taza el becario i (0 en la mesa, 1 en la boca): al principio todos a la vez, como sellando (la taza vuelve
   al plato en T1 y en T1 + 1,5: ahí suena); después cada uno a su aire, cada vez más despacio */
function desSorboMN(t, i, T1) { const forma = ph => ph < .35 ? 0 : ph < .55 ? sm((ph - .35) / .2) : ph < .8 ? 1 : 1 - sm((ph - .8) / .2);
  if (t < T1 + 1.6) return forma((((t - T1) / 1.5) % 1 + 1) % 1);
  const ph = (t - T1 - 1.6 - hsh(i, 6) * 2.6) / (4.2 + hsh(i, 5) * 3.6); if (ph < 0) return 0; const f = ph % 1; return f < .1 ? sm(f / .1) : f < .3 ? 1 : f < .42 ? 1 - sm((f - .3) / .12) : 0; }
/* EL INSERTO (pantalla): la carta en las manos de la 48. al = alfa; v = qué altura de la hoja (0…1) queda en el centro de la pantalla */
function desCartaPantMN(al, v) { const c = FIN_MN.carta; if (!c || al <= .01) return; const hS = H * 1.48, wS = hS * c.width / c.height, x0 = W / 2 - wS / 2, y0 = H / 2 - v * hS, k = H / 1000; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = al;
  ctx.fillStyle = 'rgba(40,30,24,.74)'; ctx.fillRect(0, 0, W, H); ctx.translate(W / 2, H / 2); ctx.rotate(-.025); ctx.translate(-W / 2, -H / 2);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(x0 + 12 * k, y0 + 16 * k, wS, hS); ctx.imageSmoothingEnabled = true; ctx.drawImage(c, x0, y0, wS, hS);
  for (const sg of [-1, 1]) { const tx = W / 2 + sg * (wS / 2 + 14 * k), ty = Math.min(H * .84, y0 + hS - 150 * k); ctx.fillStyle = 'rgb(168,130,86)'; ctx.beginPath(); ctx.roundRect(tx - 64 * k, ty + 7 * k, 128 * k, 220 * k, 30 * k); ctx.fill(); ctx.fillStyle = 'rgb(234,204,156)'; ctx.beginPath(); ctx.roundRect(tx - 64 * k - sg * 4 * k, ty, 128 * k, 220 * k, 30 * k); ctx.fill(); }
  ctx.restore(); T0(); }
function sceneDesayunoMN(t) { T_TP = t; SOL.on = 0; const S = MNDES, D = DES_MN, Y = D.Y, SY = Y + D.SEAT, TOPY = Y + D.TOP, [MX, MZ] = D.M, [NX, NZ] = D.M2, AX = MX - D.OFF, LX = MX + D.OFF, FX = MX, FZ = MZ + 62, RX = NX - D.OFF, QX = NX + D.OFF, QY = SY + 14, T1 = S.terraza + 1.2, zt = desZtMN;
  /* el avión de la 48: en la mesa; desplegado en sus manos; otra vez en la mesa; y, al final, hecho lazo */
  const abre = sm(seg(t, S.avion + .5, S.avion + 1.5)), enMano = t >= S.avion + .5 && t < S.sola - .2, TL = S.hora + 2.3, lazo = t >= TL, dobla = seg(t, S.albaE + .3, TL - .8), vueloL = seg(t, TL - .8, TL);
  const sorb = sm(seg(t, S.sorbo + .15, S.sorbo + .75)) * (1 - sm(seg(t, S.sorbo + 1.5, S.sorbo + 1.9)));
  const INS = [[S.lee + .05, S.lee + 2.5, .33], [S.posdata + .05, S.posdata + 1.75, .745]];
  const VR = route(t, [[S.A, D.VAL0[0], D.VAL0[1]], [S.terraza + 1.6, D.VAL0[0], D.VAL0[1]], [S.avion - .2, D.VAL1[0], D.VAL1[1]]]);
  /* --- los planos --- */
  const wide = cEnc(1160, 1250, 1.1, -100, 160, 560, -170), bec = cEnc(585, 1200, 3.1, -(SY + 22), 30, 975, -(SY + 62)), mesa = cEnc(MX, 1215, 3.2, -(SY + 20), 40, 785, -(SY + 56)),
    c48 = cuTP('b48', AX, MZ, 1.0, { y: SY, d: 300 }), c48b = cuTP('b48', AX, MZ, 1.22, { y: SY, d: 290 }), m48 = cuTP('b48', AX + 14, MZ, .78, { y: SY, d: 320 }), cLina = cuTP('lina', LX, MZ, 1.0, { y: SY, d: 300, dx: 14 }), cFer = cuTP('fermin', FX, FZ, .95, { y: SY, d: 330 }),
    duoFL = cEnc(1110, 1225, 5.2, -(SY + 28), 40, 845, -(SY + 62)), cRosa = cuTP('rosa', RX, NZ, .95, { y: SY, d: 320, dx: 85 }), cRam = cuTP('ramiro', QX, NZ, 1.0, { y: QY, d: 300 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.terraza + 1.9, wide]])], [S.terraza + 1.9, t2 => camKeys(t2, [[S.terraza + 1.9, bec], [S.avion, push(bec, 1.05)]])], [S.avion, t2 => camKeys(t2, [[S.avion, mesa], [S.lee, push(mesa, 1.06)]])],
    [S.lee, c48], [S.sola - .12, cLina], [S.linea - .1, mesa], [S.piensa, t2 => camKeys(t2, [[S.piensa, c48], [S.alba, c48b]])], [S.albaE + .25, t2 => camKeys(t2, [[S.albaE + .25, m48], [S.encantada, push(m48, 1.06)]])], [S.encantada - .1, cLina], [S.corriendo - .1, cFer],
    [S.conmigo - .1, t2 => camKeys(t2, [[S.conmigo, duoFL], [S.sorbo, push(duoFL, 1.05)]])], [S.sorbo, t2 => camKeys(t2, [[S.sorbo, c48b], [S.vuelven, push(c48b, 1.07)]])], [S.vuelven - .12, cRosa], [S.quiera - .12, cRam], [S.quieraE + .15, t2 => camKeys(t2, [[S.quieraE + .15, push(wide, 1.12)], [S.END, wide]])]]));
  fill('#000');
  const mesas0 = BRU.MESAS; BRU.MESAS = [];   /* las mesas de la cena, fuera mientras dura el cuadro (como plazaSinHorizonteTP con el horizonte) */
  try { drawBruma(t, { hour: 10.5, mist: .12, items: put_ => {
    const sienta = (id, f, x, z, y, o = {}) => vecTP(put_, t, id, f, x, z, { y, shadow: false, zs: zt(z) - .0004, ...o });
    const mesaYSillas = (x, z, off, lados, coj = 0) => { lados.forEach(l => put_(zt(z) + .0003, () => desSillaMN(x + l * off, z, l, l > 0 ? coj : 0))); put_(zt(z), () => desMesaMN(x, z)); };
    put_(zt(D.PIZ[1]), () => desPizarraMN(D.PIZ[0], D.PIZ[1]));
    /* los becarios, un poco tiesos, aprendiendo a desayunar */
    D.OTRAS.forEach(([x, z, k]) => { mesaYSillas(x, z, 80, [-1, 1]); put_(zt(z + 4) - .001, () => desPlatoMN(x, TOPY + 1, z + 6, k));
      for (const l of [-1, 1]) { const i = k * 2 + (l > 0 ? 1 : 0), id = i % 5 === 3 ? 'becarioA' : 'becario', bx = x + l * 80, u = desSorboMN(t, i, T1), tieso = t < T1 + 1.6;
        sienta(id, { talk: false, wide: tieso && u > .5, happy: !tieso && (u > .2 || t > S.alba) }, bx, z, SY, { flip: l > 0, noMark: true });
        const cx = lerp(x + l * 25, bx - l * 7, u), cy = lerp(TOPY + 1, SY + 18, u) + Math.sin(u * PI) * 3;
        put_(zt(z - 6) - .001, () => { desTazaMN(x + l * 25, TOPY + 1, z - 6, t, { soloPlato: true }); desTazaMN(cx, cy, z - 6 + u, t, { asa: l, sinPlato: true, humo: .8 }); }); } });
    /* la mesa de la 48, Lina y Fermín; la de al lado, Rosa y Ramiro (sobre dos cojines) */
    mesaYSillas(MX, MZ, D.OFF, [-1, 1]); put_(zt(FZ) + .0003, () => desSillaMN(FX, FZ, 0)); mesaYSillas(NX, NZ, D.OFF, [-1, 1], 2);
    { const f = { sinCorbata: true, lazo, happy: win(t, S.lee, S.leeE + .2) || t >= S.hora - .2, wide: win(t, S.posdata - .1, S.notengo - .15), sad: win(t, S.notengo - .15, S.solaE) || win(t, S.piensa + .8, S.piensa + 1.7), blush: win(t, S.encantada, S.corriendo), ...(sorb > .3 ? { blink: true } : {}) };
      sienta('b48', f, AX, MZ, SY, { flip: false, after: () => { const C = coronaTP(ELENCO.b48 ? 'b48' : 'teo', f, AX, SY, MZ, {}), c = C.cell; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
        /* piensa: tres puntitos que van saliendo */
        for (let i = 0; i < 3; i++) if (t > S.piensa + .45 + i * .7 && t < S.alba - .05) { const x = Math.round(C.x + (i - 1) * c * 3.2 + c * 5), y = Math.round(C.y - c * (4 + i * 1.6)); ctx.fillStyle = 'rgb(30,26,34)'; ctx.fillRect(x - c * .4, y - c * .4, c * 2.3, c * 2.3); ctx.fillStyle = 'rgb(255,255,255)'; ctx.fillRect(x, y, c * 1.5, c * 1.5); }
        /* el lazo recién puesto: cuatro destellos */
        if (t >= TL && t < TL + .6) { const a = (t - TL) / .6; ctx.fillStyle = `rgba(255,244,190,${1 - a})`; for (let i = 0; i < 4; i++) { const an = i * PI / 2 + .6, r0 = c * (5 + a * 9); ctx.fillRect(Math.round(C.x - c * 4 + Math.cos(an) * r0), Math.round(C.y + c * 2 + Math.sin(an) * r0), Math.ceil(c * 1.4), Math.ceil(c * 1.4)); } }
        ctx.restore(); T0(); } }); }
    sienta('lina', { happy: t > S.sola - .2, blush: win(t, S.conmigo - .1, S.sorbo + .6) }, LX, MZ, SY, { flip: true, after: () => { if (typeof nocParaguasRR === 'function') nocParaguasRR(LX + 7, SY - 14, MZ, false, .14); } });
    sienta('fermin', { happy: t > S.encantada, blush: win(t, S.conmigo + .5, S.sorbo + .8), wide: win(t, S.alba, S.albaE + .3) }, FX, FZ, SY, { flip: false });
    sienta('rosa', { happy: (t > S.alba + .5 && t < S.vuelven - .3) || t > S.quiera + .5 }, RX, NZ, SY, { flip: false });
    sienta('ramiro', ramTP(t, {}), QX, NZ, QY, { flip: true });
    /* lo que hay en las mesas */
    put_(zt(MZ + 6) - .001, () => { desPlatoMN(MX + 4, TOPY + 1, MZ + 10, 0); desTazaMN(MX + 8, TOPY + 1, MZ + 30, t, { asa: 1, humo: .7 }); });
    put_(zt(MZ - 8) - .001, () => { desTazaMN(MX + 44, TOPY + 1, MZ - 8, t, { asa: 1, humo: .8 }); desTazaMN(MX - 44, TOPY + 1, MZ - 8, t, { soloPlato: true });
      desTazaMN(lerp(MX - 44, AX + 2, sorb), lerp(TOPY + 1, SY + 23, sorb) + Math.sin(sorb * PI) * 3, MZ - 8 + sorb * 3, t, { asa: 1, sinPlato: true, humo: 1 - sorb, k: 1 + .2 * sorb }); });
    put_(zt(NZ - 8) - .001, () => { desPlatoMN(NX, TOPY + 1, NZ + 8, 1); desTazaMN(NX - 44, TOPY + 1, NZ - 8, t, { asa: -1, humo: .8 }); desTazaMN(NX + 46, TOPY + 1, NZ - 8, t, { asa: 1, humo: .6, k: .8 }); });
    /* el avión contestado */
    put_(zt(MZ - 18) - .002, () => { const hx = MX - 30, hz = MZ - 18;
      if (t < S.avion + .5) finAvionMN(lerp(hx, MX - 52, seg(t, S.avion, S.avion + .5)), TOPY + 3, hz, 1.3, { posado: true, rot: 2.6, col: 0 });
      else if (enMano) finHojaMN(lerp(MX - 52, AX + 30, abre), lerp(TOPY + 6, SY + 27, abre), MZ - 5, lerp(.5, 1.2, abre), { rot: -.07, escrito: .34 });
      else if (dobla < 1) finHojaMN(hx, TOPY + 2, hz, 1.2 * (1 - dobla * .8), { plano: true, escrito: .34 });
      if (dobla > 0 && !lazo) { const u = sm(vueloL); desLazoMN(lerp(hx, AX - 9, u), lerp(TOPY + 4, SY + 56, u) + Math.sin(u * PI) * 22, lerp(hz, MZ - 2, u), .5 + .7 * dobla, (1 - u) * 5); } });
    /* Valeria sirve: llega con la cafetera y se queda entre las dos mesas */
    { const f = { happy: true, ...(VR.moving ? andarTP(t) : {}) }; vecTP(put_, t, 'valeria', f, VR.x, VR.z, { y: Y, shadow: false, flip: VR.moving ? VR.dir < 0 : false, zs: zt(VR.z) - .0004, noMark: true, after: () => { const p = PJ(VR.x - 30, -(Y + 40), VR.z - 3), s = PS(VR.z);
      ctx.fillStyle = 'rgb(186,190,198)'; ctx.fillRect(p[0] - 5 * s, p[1] - 13 * s, 10 * s, 13 * s); ctx.fillStyle = 'rgb(228,232,238)'; ctx.fillRect(p[0] - 4 * s, p[1] - 12 * s, 2.4 * s, 11 * s); ctx.fillStyle = 'rgb(120,124,134)'; ctx.fillRect(p[0] - 6 * s, p[1] - 15 * s, 12 * s, 2.4 * s); ctx.fillRect(p[0] - 9 * s, p[1] - 11 * s, 4 * s, 2 * s); ctx.fillStyle = 'rgb(50,46,50)'; ctx.fillRect(p[0] + 5 * s, p[1] - 10 * s, 3 * s, 7 * s); } }); }
  }, fx: () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W * .1, -H * .15, 0, W * .1, -H * .15, H * 1.25); g.addColorStop(0, 'rgba(255,240,200,.34)'); g.addColorStop(.5, 'rgba(255,236,196,.1)'); g.addColorStop(1, 'rgba(255,236,196,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } }); }
  finally { BRU.MESAS = mesas0; }
  postFx(t, { tone: [255, 242, 220], vig: .36 });
  for (const [a, b, v] of INS) desCartaPantMN(pulsoTP(t, a, b, .2, .2), v + .012 * seg(t, a, b));
  finFadesMN(t, S, .9, .6); }

/* =====================================================================
   LUNES · el vestíbulo, lunes 11 de enero, 7:58
   La fila es la de MNV.COLA (la misma del prólogo y de «El reloj de fichar»), de trece: once que fichan (la persona j está a (j − pasos) × 78 cm
   del reloj; da un paso con cada ¡CLAC!) y, al final, en la fila de delante, los dos que hablan, que no avanzan: hoy nadie empuja, y entre
   ellos y los demás se va abriendo un hueco. Las cámaras, siempre por delante del arco del escáner (z < 520).
   ===================================================================== */
const LUN_MN = { PASO: 78, N: 11, DA: 1014, DB: 1092, SILBA: 10, SALE: [[-112, 868], [-66, 890], [300, 890], [350, 893]], VEL: 190, PIE: [152, 846], ADORNO: { 2: 'bufanda', 4: 'flor', 6: 'lazo', 8: 'bufanda', 9: 'flor' } };
/* el punto a s cm del principio de un camino y hacia dónde mira quien está en él (como colaMN: hacia el reloj) */
function lunPuntoMN(P, s) { for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (s <= d || i === P.length - 1) { const u = clamp(s / (d || 1)), dx = P[i - 1][0] - P[i][0]; return [lerp(P[i - 1][0], P[i][0], u), lerp(P[i - 1][1], P[i][1], u), Math.abs(dx) > 1 ? dx > 0 : P[i - 1][1] - P[i][1] < 0]; } s -= d; } return [P[0][0], P[0][1], false]; }
/* lo que hoy lleva puesto cada uno, pintado encima del sprite en sus mismas celdas: una bufanda de color, una flor, un lazo */
function lunAdornoMN(id, f, x, y, z, tipo, i = 0) { if (!tipo || z - CAM.z < 20) return; const C = coronaTP(id, f, x, y, z, {}), c = C.cell, w = C.w * c, x0 = Math.round(C.x - w / 2), R = (a, b, ww, hh, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(a), Math.round(b), Math.ceil(ww), Math.ceil(hh)); };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (tipo === 'bufanda') { const cols = [['rgb(232,96,84)', 'rgb(250,206,96)'], ['rgb(72,160,170)', 'rgb(240,236,220)'], ['rgb(150,110,214)', 'rgb(250,180,200)']][i % 3], yb = C.y + C.h * c * .52; for (let k = 0; k < C.w; k++) R(x0 + k * c, yb, c, c * 2, cols[(k >> 1) % 2]); for (let k = 0; k < 4; k++) R(x0 + w - c * 4, yb + c * (2 + k), c * 2, c, cols[k % 2]); }
  else if (tipo === 'flor') { const fx = C.x + w * .28, fy = C.y - c * 2, pc = ['rgb(250,120,150)', 'rgb(255,214,90)', 'rgb(244,244,255)'][i % 3]; R(fx, fy + c, c, c * 2, 'rgb(70,150,84)'); for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R(fx + dx * c, fy + dy * c, c, c, pc); R(fx, fy, c, c, 'rgb(255,236,120)'); }
  else if (tipo === 'lazo') { const lx = C.x - c, ly = C.y - c * .4; R(lx - c * 2, ly - c, c * 2, c * 2, 'rgb(96,170,230)'); R(lx + c, ly - c, c * 2, c * 2, 'rgb(96,170,230)'); R(lx, ly - c * .5, c, c, 'rgb(240,240,250)'); }
  ctx.restore(); T0(); }
/* las notas del que silba: tres corcheas que suben */
function lunNotasMN(x, y, z, t, a) { if (a <= .02 || z - CAM.z < 20) return; const s = PS(z); for (let i = 0; i < 3; i++) { const u = (t * .55 + i / 3) % 1, p = PJ(x + 24 + u * 34 + Math.sin(u * 7 + i) * 6, -(y + 8 + u * 52), z), al = a * Math.sin(u * PI);
    ctx.fillStyle = `rgba(${['236,120,150', '96,170,230', '250,200,90'][i]},${al})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 3.4 * s, 2.6 * s, -.4, 0, TAU); ctx.fill(); ctx.fillRect(p[0] + 2.2 * s, p[1] - 11 * s, 1.3 * s, 11 * s); ctx.fillRect(p[0] + 2.2 * s, p[1] - 11 * s, 5 * s, 1.8 * s); } }
/* la escoba: el palo desde la mano (hx, hy, z), inclinado ang (0 = vertical), L cm; el cepillo, por debajo de la mano */
function lunEscobaMN(hx, hy, z, ang, L) { if (z - CAM.z < 20) return; const sn = Math.sin(ang), cs = Math.cos(ang), a = PJ(hx - sn * 30, -(hy - cs * 30), z), b = PJ(hx + sn * L, -(hy + cs * L), z), s = PS(z); ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgb(84,58,34)'; ctx.lineWidth = Math.max(1.4 / U, 3.4 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = 'rgb(176,132,80)'; ctx.lineWidth = Math.max(1 / U, 2.2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.lineCap = 'butt';
  ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(ang); ctx.fillStyle = 'rgb(150,60,50)'; ctx.fillRect(-11 * s, -2 * s, 22 * s, 5 * s); ctx.fillStyle = 'rgb(226,190,96)'; ctx.fillRect(-10 * s, 3 * s, 20 * s, 12 * s); ctx.fillStyle = 'rgba(150,110,50,.7)'; for (let i = 0; i < 5; i++) ctx.fillRect((-8 + i * 4) * s, 4 * s, .9 * s, 11 * s); ctx.restore(); }
function sceneLunesMN(t) { T_TP = t; SOL.on = 0; const S = MNLUN, Q = LUN_MN, B = MNV.BOCINA, RJ = MNV.RELOJ, P = MNV.COLA, TM = finSonMN('megaOff', S.apaga + .5), A56 = ALTO.becario ?? 56;
  /* los ¡CLAC! sueltos (los de la partitura) y la cuenta de la fila */
  const C = [S.cola + 1.2, S.buenos + 1.9, S.buenos + 3.4, S.quiero + 1.1, S.nose + 1.2, S.votarlo + 1.0];
  let adv = 0, clac = 0, lift = 0; for (const c of C) { adv += sm(seg(t, c + .35, c + .7)); const u = (t - c + .16) / .42; if (u > 0 && u < 1) clac = u; const s = (t - c - .5) * Q.VEL; if (s > 0 && s < 480) lift = Math.max(lift, .38 * clamp(Math.min((s - 250) / 90, (480 - s) / 12))); }
  const fr = adv % 1, salto = fr > .001 && fr < .999 ? Math.sin(fr * PI) * 5 : 0, [ax, az] = lunPuntoMN(P, Q.DA), [bx, bz] = lunPuntoMN(P, Q.DB);
  const suena = t > S.buenos - .75 && t < TM ? .6 + .4 * Math.sin(t * 19) : 0, off = t >= TM, fin = t >= S.votarE - .6, silba = pulsoTP(t, TM + 1.3, S.piensan - .2, .3, .3);
  /* los dos de la escoba: llegan, uno se sube a hombros del otro, sube el palo y ¡CLIC! */
  const [EX, EZ] = Q.PIE, llega = route(t, [[S.A, 560, 700], [S.cola + .4, 560, 700], [S.buenos - .4, EX, EZ]]), sube = seg(t, S.buenos + .7, S.buenos + 1.3), alza = sm(seg(t, S.buenos + 1.7, TM - .3)), pincha = Math.sin(seg(t, TM - .1, TM + .14) * PI), baja = seg(t, S.quiero + .9, S.quiero + 1.5),
    arriba = sube * (1 - baja), mece = Math.sin(t * 2.6) * 3.5 * arriba * (1 - .7 * alza), x2 = lerp(llega.x + 74, EX, sm(arriba)) + mece, y2 = 52 * sm(arriba) + Math.sin(clamp(sube < 1 ? sube : 1 - baja) * PI) * 20 + (off ? Math.abs(Math.sin(seg(t, TM + .25, TM + .85) * PI * 2)) * 7 : 0),
    hx = x2 + 15, hy = y2 + 30, tgt = [B.x - 13, B.y - 4], Ln = Math.hypot(tgt[0] - (EX + 15), tgt[1] - 82), angT = Math.atan2(tgt[0] - hx, tgt[1] - hy), ang = lerp(.55, angT, alza) + Math.sin(t * 5) * .03 * arriba * (1 - alza), Lb = Ln * (.9 + .1 * alza) + pincha * 5 - (off ? 14 * seg(t, TM + .14, TM + .5) : 0);
  /* --- los planos --- */
  const wide = cEncXCB(-260, 600, 1.5, -60, 70, -260, -200, -330), boc = cEnc(B.x + 12, B.z, 5.2, -B.y + 4, -20, 480, -262), apaga = cEnc(240, 870, 2.0, -168, -126, 440, -160), duo = cEnc((ax + bx) / 2, az, 4.2, -34, 60, az - 250, -46),
    cuA = cEnc(ax - 10, az, 6.6, -30, 40, az - 250, -40), cuB = cEnc(bx + 8, bz, 6.6, -30, 40, bz - 250, -40), alto = cEncXCB(-260, 600, 1.58, -60, 70, -260, -200, -330);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .95)], [S.buenos, wide]])], [S.buenos, t2 => camKeys(t2, [[S.buenos, boc], [S.buenos + 1.45, push(boc, 1.06)]])], [S.buenos + 1.45, t2 => camKeys(t2, [[S.buenos + 1.45, apaga], [TM, push(apaga, 1.07)]])],
    [TM + .8, duo], [S.nose - .15, cuB], [S.decide - .15, cuA], [S.piensan + .1, t2 => camKeys(t2, [[S.piensan + .1, alto], [S.votarlo, push(alto, 1.05)]])], [S.votarlo - .1, cuB], [S.votar - .12, cuA], [S.votarE - .6, alto]]));
  fill('#000');
  vestibuloMN(t, { cola: 0, reloj: { hour: 7.97 + (t - S.A) / 3600, encendido: 1, clac, lleno: .3 }, bocina: suena, bocinaOff: off, set: { lift, floor: '0' }, items: put_ => {
    const TF = S.votarE - .6, bote = i => fin ? Math.sin(seg(t, TF + (i % 5) * .05, TF + .3 + (i % 5) * .05) * PI) * 9 : 0, duda = (id, f, x, y, z, i) => { if (fin) signoTP(id, f, x, y, z, '?', clamp((t - TF - (i % 5) * .05) / .12), '255,240,120', { k: 1.8 }); };
    /* la fila: quien ya ha fichado se va al ascensor, pegado a la pared */
    for (let j = 0; j < Q.N; j++) { const id = hsh(j, 7) < .2 ? 'becarioA' : 'becario', f = { talk: false, happy: j % 3 !== 1, wide: fin };
      if (C[j] !== undefined && t > C[j] + .5) { const s = (t - C[j] - .5) * Q.VEL; if (s > 466) continue; const [x, z] = lunPuntoMN(Q.SALE, s); vecTP(put_, t + j * .37, id, { ...f, ...andarTP(t, .13) }, x, z, { noMark: true, a: 1 - clamp((s - 420) / 46), y: Math.abs(Math.sin(t * 24)) * 2, flip: false, after: () => lunAdornoMN(id, f, x, 0, z, Q.ADORNO[j], j) }); continue; }
      const d = Math.max(0, (j - adv) * Q.PASO), [x, z, fl] = lunPuntoMN(P, d), y = (d > 1 ? salto : 0) + bote(j);
      vecTP(put_, t + j * .37, id, f, x, z, { y, flip: fl, noMark: true, after: () => { lunAdornoMN(id, f, x, y, z, Q.ADORNO[j], j); if (j === Q.SILBA) lunNotasMN(x, A56, z, t, silba); duda(id, f, x, y, z, j); } }); }
    /* los dos que hablan, al final de la fila: el de la flor (contento) y la de la bufanda */
    { const f = { wide: win(t, S.decide - .1, S.piensan) || t >= S.votar - .1, happy: win(t, TM, S.decide - .1) }; vecTP(put_, t, 'becarioA', f, ax, az, { flip: true, after: () => lunAdornoMN('becarioA', f, ax, 0, az, 'bufanda', 1) }); }
    { const f = { happy: t > TM && !win(t, S.piensan, S.votarlo) }, y = win(t, S.nose, S.noseE) ? Math.abs(Math.sin((t - S.nose) * 9)) * 3 : 0; vecTP(put_, t, 'becario', f, bx, bz, { y, flip: !(t > TM + .8), after: () => { lunAdornoMN('becario', f, bx, y, bz, 'flor', 0); if (win(t, S.piensan + .3, S.votarlo - .1)) signoTP('becario', f, bx, y, bz, '...', 1); } }); }
    /* los de la escoba */
    { const f1 = { talk: false, happy: off, ...(llega.moving ? andarTP(t, .14) : {}) }, f2 = { talk: false, happy: off, wide: alza > .1 && !off, ...(llega.moving ? andarTP(t + .07, .14) : {}) }, x1 = llega.x + mece * .4, id2 = ELENCO.becarioA ? 'becarioA' : 'becario';
      vecTP(put_, t, 'becario', f1, x1, llega.z, { noMark: true, flip: llega.moving, after: () => { lunAdornoMN('becario', f1, x1, 0, llega.z, 'lazo', 0); duda('becario', f1, x1, 0, llega.z, 3); } });
      vecTP(put_, t, id2, f2, x2, llega.z - 1, { y: y2, noMark: true, shadow: arriba < .5, flip: llega.moving, after: () => { lunAdornoMN(id2, f2, x2, y2, llega.z - 1, 'bufanda', 2); lunEscobaMN(hx, hy, llega.z - 3, ang, Lb); } }); }
  } });
  for (const c of C) ono('¡CLAC!', t, c, RJ.x + 70, 150, RJ.z - 30, '#e8ecf4', .8);
  ono('¡CLIC!', t, TM, B.x + 52, B.y - 4, B.z - 20, '#fff2c8', .9);
  postFx(t, { tone: [236, 234, 238], vig: .5 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .7)); }

/* =====================================================================
   EL TEJADO · el sol de enero seca un charco gris. Cinco planos, uno por golpe de chapa. Sin adornos.
   ===================================================================== */
const TEJ_MN = { CH: [-60, 540] };
/* el Gran Escáner, oxidado: churretes y manchas de óxido sobre sus tres caras de delante; y la consola, muerta, con la pantalla rajada */
function tejOxidoMN() { const E = TJ.ESC;
  [[E.x - 220, E.x + 220, 360, 300, E.z - 70.5], [E.x - 130, E.x + 130, 120, 20, E.z - 60.5], [E.x - 20, E.x + 20, 300, 120, E.z - 20.5]].forEach(([x0, x1, yt, yb, z], k) => { if (z - CAM.z < 30) return; const s = PS(z), n = k === 2 ? 4 : 13;
    /* el borde de abajo de cada pieza, comido; y las manchas, cada una con su churrete que se va aclarando hacia abajo */
    { const a = PJ(x0, -(yb + 7), z), b = PJ(x1, -yb, z), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(120,66,36,0)'); g.addColorStop(1, 'rgba(120,66,36,.55)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
    for (let i = 0; i < n; i++) { const x = lerp(x0 + 8, x1 - 8, hsh(i, 80 + k)), top = lerp(yt - 3, yb + 8, hsh(i, 83 + k) * .7), len = Math.min(top - yb, (yt - yb) * (.25 + hsh(i, 86 + k) * .6)), w = 4 + hsh(i, 89 + k) * 9, p = PJ(x, -top, z), q = PJ(x, -(top - len), z), col = hsh(i, 91) < .5 ? '150,84,40' : '112,60,34', al = .3 + hsh(i, 93 + k) * .3;
      const g = ctx.createLinearGradient(0, p[1], 0, q[1]); g.addColorStop(0, `rgba(${col},${al})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(p[0] - w * .22 * s, p[1], w * .44 * s, q[1] - p[1]);
      ctx.fillStyle = `rgba(${col},${al + .1})`; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.ellipse(p[0] + (hsh(i * 3 + j, 96) - .5) * w * 1.4 * s, p[1] + (hsh(i * 3 + j, 97) - .5) * w * .5 * s, w * s * (.5 + hsh(i * 3 + j, 98) * .5), w * s * (.22 + hsh(i * 3 + j, 99) * .2), 0, 0, TAU); ctx.fill(); } } }); }
/* la consola, muerta: la pantalla en negro, rajada */
function tejConsolaMN() { const C = TJ.CON, z = C.z + 9.5; if (z - CAM.z < 30) return; const a = PJ(C.x - 67, -151, z), b = PJ(C.x + 67, -83, z), s = PS(z); ctx.fillStyle = 'rgb(14,15,20)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(150,160,180,.1)'; ctx.fillRect(a[0], a[1], b[0] - a[0], 5 * s);
  ctx.strokeStyle = 'rgba(200,206,220,.5)'; ctx.lineWidth = Math.max(.5 / U, .6 * s); ctx.beginPath(); ctx.moveTo(a[0] + 30 * s, a[1]); ctx.lineTo(a[0] + 52 * s, a[1] + 26 * s); ctx.lineTo(a[0] + 44 * s, a[1] + 40 * s); ctx.lineTo(a[0] + 70 * s, b[1]); ctx.moveTo(a[0] + 52 * s, a[1] + 26 * s); ctx.lineTo(a[0] + 84 * s, a[1] + 18 * s); ctx.stroke(); }
function sceneTejadoMN(t) { T_TP = t; SOL.on = 0; const S = MNTEJ, [CX, CZ] = TEJ_MN.CH, K = finSonMN('chapas', [0, 1, 2, 3, 4].map(k => S.charco - 1.8 + k * 1.8)), TC = finSonMN('cuec', S.cuec + .3), negro = S.cuecE + .12;
  if (t >= negro) { fill('#000'); return; }
  const seco = .85 * seg(t, S.tejado, K[3]), pico = sm(seg(t, K[3] + .15, K[4] + .55));
  const general = cEnc(-40, 800, .92, -170, 70, -520, -210), escaner = cEnc(200, 900, 1.75, -190, 10, 240, -150), charco1 = cEnc(CX, CZ, 2.5, -10, 90, CZ - 460, -170), charco2 = cEnc(CX + 8, CZ, 4.4, -12, 70, CZ - 340, -84), cerca = cEnc(CX + 8, CZ - 2, 7.4, -18, 40, CZ - 300, -52);
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(general, .96)], [K[0], general]])], [K[0], t2 => camKeys(t2, [[K[0], escaner], [K[1], push(escaner, 1.04)]])], [K[1], t2 => camKeys(t2, [[K[1], charco1], [K[2], push(charco1, 1.05)]])],
    [K[2], t2 => camKeys(t2, [[K[2], charco2], [K[4], push(charco2, 1.07)]])], [K[4], t2 => camKeys(t2, [[K[4], cerca], [negro, push(cerca, 1.05)]])]]));
  fill('#000');
  drawTejado(t, { dawn: 1, prog: 0, items: put_ => {
    put_(TJ.ESC.z - 72, () => tejOxidoMN()); put_(TJ.CON.z + 20, () => tejConsolaMN());
    put_(CZ + 100, () => { if (typeof charcoMN === 'function') charcoMN(t, CX, CZ, { seco, pico, f: { quack: win(t, TC, TC + .4), blink: blinkAt(t, 5) } });
      else { const p = PJ(CX, 0, CZ), s = PS(CZ), w = lerp(1, .4, seco); ctx.fillStyle = 'rgb(84,84,92)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 170 * s, 30 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(16,16,22)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 150 * s * w, 26 * s * w, 0, 0, TAU); ctx.fill();
        if (pico > 0) { ctx.fillStyle = 'rgb(120,120,128)'; ctx.beginPath(); ctx.moveTo(p[0] - 8 * s, p[1]); ctx.lineTo(p[0] + 22 * s, p[1] - 14 * s * pico); ctx.lineTo(p[0] + 8 * s, p[1]); ctx.closePath(); ctx.fill(); posMark('copia', CX, 0, CZ, 20); } } });
  } });
  postFx(t, { tone: [230, 222, 234], vig: .8 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .25)); }

/* =====================================================================
   EL CARTEL · «MAÑANA · ______». Mañana no viene escrito. RAMIRO LAGOS VOLVERÁ.
   ===================================================================== */
function sceneCartelMN(t) { T_TP = t; SOL.on = 0; const S = MNCAR, a = t - S.A, k = insK(), TCH = finSonMN('carChapa', S.A + 9.74); camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#08080d');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); { const g = ctx.createRadialGradient(W * .3, H * .5, 0, W * .3, H * .5, H * .95); g.addColorStop(0, `rgba(52,44,82,${.6 * clamp(a / 1.2)})`); g.addColorStop(1, 'rgba(52,44,82,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } ctx.restore(); T0();
  /* unos pocos aviones, muy lejos, de vuelta */
  for (let i = 0; i < 9; i++) { const u = ((a * (.012 + hsh(i, 3) * .014) + hsh(i, 4)) % 1), x = W * (u * 1.2 - .1), y = H * (.08 + hsh(i, 5) * .84) + Math.sin(a * .5 + i) * 10 * k; finAvionPantMN(x, y, (16 + hsh(i, 6) * 16) * k, -.12 + Math.sin(a * .6 + i) * .06, { col: i % 5, a: .15 * clamp(a / 1.5) }); }
  /* la tarjeta de fichar, con el hueco de mañana en blanco */
  const aT = clamp((a - .3) / .9), se = clamp((a - 1.5) / .2), tx = .26, ty = .515 + (1 - sm(aT)) * .03;
  if (typeof tarjetaPantMN === 'function') tarjetaPantMN(t, { blanco: true, sello: se, a: aT, x: tx, y: ty, w: 408, rot: -.07 });
  else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = aT; ctx.translate(W * tx, H * ty); ctx.rotate(-.07); ctx.fillStyle = 'rgb(244,232,200)'; ctx.fillRect(-165 * k, -338 * k, 330 * k, 676 * k); if (se > 0) { ctx.fillStyle = 'rgb(112,58,168)'; ctx.font = `${46 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('MAÑANA · ______', 0, 250 * k); } ctx.restore(); T0(); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; const cx = W * .665;
  /* la frase del episodio */
  { const u1 = clamp((a - 2.6) / .8), u2 = clamp((a - 3.5) / .9); ctx.fillStyle = 'rgb(255,236,190)'; ctx.font = `italic ${126 * k}px "Playfair Display", serif`; ctx.globalAlpha = u1; ctx.fillText('Mañana', cx, H * .36 + (1 - sm(u1)) * 10 * k);
    ctx.fillStyle = 'rgb(255,214,120)'; ctx.font = `700 ${92 * k}px "Playfair Display", serif`; ctx.globalAlpha = u2; ctx.fillText('no viene escrito.', cx, H * .49 + (1 - sm(u2)) * 10 * k); }
  { const u = clamp((a - 6.3) / .7); if (u > 0) { ctx.globalAlpha = u; ctx.fillStyle = 'rgb(236,236,244)'; ctx.font = `${78 * k}px "Bebas Neue", sans-serif`; ctx.fillText('RAMIRO LAGOS VOLVERÁ', cx, H * .72); ctx.fillStyle = 'rgb(160,164,186)'; ctx.font = `${29 * k}px "Bebas Neue", sans-serif`; ctx.fillText('EL MAÑANA NUNCA MUERE · ALMAGRE STUDIOS', cx, H * .775); } }
  /* con el último golpe de chapa, muy pequeño, abajo */
  if (t >= TCH) { const b = t - TCH; ctx.globalAlpha = clamp(b / .06) * .85; ctx.fillStyle = 'rgb(150,152,170)'; ctx.font = `700 ${21 * k}px "Space Mono", monospace`; ctx.fillText('...Cuec.', W / 2 + (b < .25 ? Math.sin(b * 90) * 2 * k * (1 - b / .25) : 0), H * .945); }
  ctx.restore(); T0();
  /* un avión de papel rosa cruza, con su estela de puntos */
  { const u = seg(a, 5.4, 9.6); if (u > 0 && u < 1) { const pos = v => [W * lerp(-.08, 1.1, v), H * (.2 - v * .07 + Math.sin(v * 7) * .035)], p = pos(u), q = pos(u + .01); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(248,216,222,.5)'; for (let i = 1; i < 16; i++) { const v = u - i * .022; if (v < 0) break; const r = pos(v); ctx.globalAlpha = .5 * (1 - i / 16); ctx.fillRect(r[0], r[1] + 8 * k, 5 * k, 2 * k); } ctx.restore(); T0();
      finAvionPantMN(p[0], p[1], 128 * k, Math.atan2(q[1] - p[1], q[0] - p[0]), { col: 2, alabeo: Math.sin(a * 2.2) * .3 }); } }
}
