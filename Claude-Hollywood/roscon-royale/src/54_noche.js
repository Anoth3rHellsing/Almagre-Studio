/* =====================================================================
   ROSCÓN ROYALE · LA NOCHE DEL 6 DE ENERO (TER): A.L.M.A., EL HOTEL MEDIALUNA Y LA TORRE (agente F)
   sceneAlmaRR  (RRALM): es legal. «Una patada y a su caja». «No». «Antes no era la ley». Beige abre su propio cajón: la foto de 1962.
   scenePazRR   (RRPAZ): el vestíbulo del hotel y los dos recuerdos en sepia de Doña Paz (1962: el rey de un día; el cajón que se cierra).
   sceneTorreRR (RRTOR): Lina se lleva a la silla, Ramiro se cuelga del minutero, las doce... y nada. El badajo, en la be. La caída a la fuente.
   Lo de otros módulos (rey, pazNina, sillaRR, drawEsferaRR, agujaPuntaRR, fotoRR, dedalRR, coronaPapelRR, cajoneraRR, badajoRR) se llama
   con guarda y tiene aquí un sustituto sencillo. Prefijos: noc (común), alm, paz, tor. Todo es función de t.
   ===================================================================== */
const NOC_RR = {};
const nocFadesRR = (t, S, fi = .8, fo = .6) => { fadeTo('#000', 1 - seg(t, S.A, S.A + fi)); if (fo > 0 && t > S.END - fo) fadeTo('#000', seg(t, S.END - fo, S.END)); };
const nocCorteRR = (t, c, d = .25) => t > c - d && t < c + d ? 1 - Math.abs(t - c) / d : 0;
const nocSepRR = (c, sep) => { if (!sep) return c; const L = (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255; return [lerp(52, 250, L), lerp(34, 230, L), lerp(22, 192, L)]; };
/* el Rey mientras no exista su sprite: una figurita de 15 cm dibujada a mano (px, py: los pies; s: unidades por cm) */
function nocReyDibRR(px, py, s, f = {}, sep = 0, a = 1) { const C = c => cssc(nocSepRR(c, sep), a), q = (x, y) => [px + x * s, py - y * s];
  ctx.fillStyle = C([66, 150, 86]); ctx.beginPath(); ctx.ellipse(px, py - 1 * s, 4.4 * s, 1.5 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = C([118, 60, 156]); ctx.beginPath(); ctx.moveTo(...q(-3.8, 1.4)); ctx.lineTo(...q(3.8, 1.4)); ctx.lineTo(...q(2.2, 9)); ctx.lineTo(...q(-2.2, 9)); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C([38, 50, 110]); ctx.fillRect(px - 1.2 * s, py - 8.6 * s, 2.4 * s, 7 * s);
  ctx.fillStyle = C([252, 250, 244]); ctx.beginPath(); ctx.arc(px, py - 10.6 * s, 2.5 * s, 0, TAU); ctx.fill();
  if (!f.sinCorona) { ctx.fillStyle = C([238, 192, 70]); ctx.beginPath(); ctx.moveTo(...q(-2.4, 12.4)); ctx.lineTo(...q(-2.4, 14.8)); ctx.lineTo(...q(-1.2, 13.5)); ctx.lineTo(...q(0, 15)); ctx.lineTo(...q(1.2, 13.5)); ctx.lineTo(...q(2.4, 14.8)); ctx.lineTo(...q(2.4, 12.4)); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = C([36, 28, 38]); if (f.blink) { ctx.fillRect(px - 1.5 * s, py - 10.9 * s, 1 * s, .3 * s); ctx.fillRect(px + .5 * s, py - 10.9 * s, 1 * s, .3 * s); } else for (const dx of [-1, 1]) { ctx.beginPath(); ctx.arc(px + dx * s, py - 11 * s, (f.wide ? .55 : .4) * s, 0, TAU); ctx.fill(); }
  ctx.fillRect(px - .8 * s, py - 9.6 * s, 1.6 * s, (f.talk ? .7 : .25) * s);
  ctx.strokeStyle = C([238, 192, 70]); ctx.lineWidth = Math.max(1, .5 * s); ctx.beginPath(); ctx.moveTo(...q(3.2, 3)); ctx.lineTo(...q(f.cetro ? 3.8 : 4.4, f.cetro ? 15.5 : 11)); ctx.stroke(); }
/* el Rey en la lista de profundidad (con su marca para el diálogo); f: su cara */
function nocReyRR(put_, t, f, x, y, z, o = {}) {
  if (ELENCO.rey) { actor(put_, 'rey', { blink: blinkAt(t, 9), talk: hablaTP('rey', t), ...f }, x, y, z, { shadow: o.shadow ?? false, flip: o.flip, k: o.k, after: o.after, zs: o.zs }); return; }
  put_(o.zs ?? z - .3, () => { if (z - CAM.z > 10) { const p = PJ(x, -y, z); nocReyDibRR(p[0], p[1], PS(z) * (o.k ?? 1), { talk: hablaTP('rey', t), ...f }); } posMark('rey', x, y, z, 15); if (o.after) o.after(); }); }
/* la cuarta silla (o, mientras no exista, la silla quieta del Club) */
function nocSillaRR(put_, t, x, y, z, o = {}) { if (typeof sillaRR === 'function') return sillaRR(t, put_, x, y, z, { noche: true, cojines: 3, sombra: true, ...o });
  put_(z - 24, () => { const cy = CAM.y; CAM.y = cy + y; try { sillaClubCB(x, z, 0, {}); } finally { CAM.y = cy; } }); return null; }
/* el paraguas rosa de Lina, cerrado, en la mano */
function nocParaguasRR(x, y, z, flip, rot = 0) { const p = PJ(x + (flip ? -16 : 16), -(y + 20), z - 2), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = 'rgb(232,110,150)'; ctx.fillRect(-2 * s, -30 * s, 4 * s, 34 * s); ctx.fillStyle = 'rgb(180,70,110)'; ctx.fillRect(-2 * s, -30 * s, 4 * s, 3 * s); ctx.restore(); }

/* =====================================================================
   1 · A.L.M.A. DE NOCHE: ES LEGAL
   ===================================================================== */
const ALM_RR = { clv: { x: 600, z: 900 }, ench: { x: 700, y: 150 }, ramiro: [-160, 430], tetera: [-20, 440], lina: [120, 450], rosa: [-220, 660], rosaV: [-390, 700], beige: [-520, 720], baron: [280, 860] };
/* la nave de noche, con la luz de la luna por las ventanas, las bombillas encendidas y Doña Clavija enchufada en su rincón */
function almNaveRR(t, o, items) { const C = ALM_RR.clv, E = ALM_RR.ench, ez = AL.ZB - 2; NOCHE_AZUL_TP = 1;
  try { drawAlma(t, { mode: 'noche', board: 1, hour: o.hour ?? 21, lamps: o.lamps ?? [.9, 1, .6, .45, .8], cellOpen: 1, rain: 0, tables: true, items: put_ => {
    if (typeof jaulaCosasPR === 'function') jaulaCosasPR(put_, t, { radio: .2 });
    vecTP(put_, t, 'clavija', { talk: hablaTP('clavija', t), ...(o.clavija || {}) }, C.x, C.z, { flip: true });
    if (typeof enchufePQ === 'function') { put_(AL.ZB - 3, () => enchufePQ(E.x, E.y, ez, 'A.L.M.A.', 'rgb(96,246,128)', 1)); put_(C.z + 1, () => cordonPQ([C.x - 10, -110, C.z + 30], [E.x, -E.y, ez], 60, 'rgb(200,50,60)')); }
    if (items) items(put_); } }); } finally { NOCHE_AZUL_TP = 0; } }
/* el cajón de abajo de Beige, que es un archivador: sale hacia cámara (a 0…1) con sus carpetas. Devuelve dónde queda su boca (px) */
function almCajonRR(x, z, a) { const C = coronaTP('beige', {}, x, 0, z), c = C.cell, hw = 10.5 * c, y0 = C.y + 21 * c, y1 = C.y + 30 * c, d = a * 8 * c, g = a * 1.5 * c;
  if (a > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = 'rgb(26,22,26)'; ctx.fillRect(C.x - hw + c, y0, 2 * hw - 2 * c, y1 - y0);
    ctx.fillStyle = 'rgb(142,130,106)'; ctx.beginPath(); ctx.moveTo(C.x - hw + c, y0 + c); ctx.lineTo(C.x + hw - c, y0 + c); ctx.lineTo(C.x + hw + g, y0 + d + c); ctx.lineTo(C.x - hw - g, y0 + d + c); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(48,42,44)'; ctx.beginPath(); ctx.moveTo(C.x - hw + 2.5 * c, y0 + 1.5 * c); ctx.lineTo(C.x + hw - 2.5 * c, y0 + 1.5 * c); ctx.lineTo(C.x + hw + g - 1.5 * c, y0 + d + c); ctx.lineTo(C.x - hw - g + 1.5 * c, y0 + d + c); ctx.closePath(); ctx.fill();
    /* las carpetas colgantes, con su pestaña */
    for (let i = 0; i < 5; i++) { const u = (i + .6) / 5.4, yy = y0 + 1.5 * c + u * (d - .5 * c), w = hw - 3 * c + u * g; if (yy > y0 + d + .2 * c) break; ctx.fillStyle = i % 2 ? 'rgb(206,186,140)' : 'rgb(226,208,162)'; ctx.fillRect(C.x - w, yy, 2 * w, Math.max(1, c * .9)); ctx.fillStyle = 'rgb(246,240,222)'; ctx.fillRect(C.x - w + (1 + i * 3.2) * c, yy - c * .8, 3 * c, c * .9); }
    /* el frente del cajón, con su tirador y su etiqueta */
    ctx.fillStyle = 'rgb(20,18,24)'; ctx.fillRect(C.x - hw - g, y0 + d, 2 * (hw + g), y1 - y0 + c);
    ctx.fillStyle = 'rgb(214,200,170)'; ctx.fillRect(C.x - hw - g + c, y0 + d + c, 2 * (hw + g) - 2 * c, y1 - y0 - c);
    ctx.fillStyle = 'rgb(172,158,128)'; ctx.fillRect(C.x + hw + g - 4 * c, y0 + d + c, 3 * c, y1 - y0 - c); ctx.fillRect(C.x - hw - g + c, y1 + d - c, 2 * (hw + g) - 2 * c, c);
    ctx.fillStyle = 'rgb(20,18,24)'; ctx.fillRect(C.x - 4 * c, y0 + d + 4.5 * c, 8 * c, 2.6 * c); ctx.fillStyle = 'rgb(150,152,160)'; ctx.fillRect(C.x - 3 * c, y0 + d + 5 * c, 6 * c, c); ctx.fillStyle = 'rgb(96,98,108)'; ctx.fillRect(C.x - 3 * c, y0 + d + 6 * c, 6 * c, c * .7);
    ctx.fillStyle = 'rgb(246,240,222)'; ctx.fillRect(C.x - 7.5 * c, y0 + d + 2 * c, 5 * c, 2 * c); ctx.fillStyle = 'rgb(60,56,70)'; ctx.fillRect(C.x - 6.8 * c, y0 + d + 2.7 * c, 3.4 * c, c * .6);
    ctx.restore(); T0(); }
  return { x: C.x, y: y0 + d * .45, c, cx: C.x, top: C.y }; }
/* la foto pequeña, en la regla de Beige (px) */
function almFotoManoRR(px, py, w, rot = 0, a = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(px, py); ctx.rotate(rot); const h = w * .76;
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-w / 2 + w * .05, -h / 2 + w * .06, w, h); ctx.fillStyle = 'rgb(244,238,222)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(176,140,96)'; ctx.fillRect(-w * .43, -h * .4, w * .86, h * .8);
  ctx.fillStyle = 'rgb(214,180,130)'; ctx.fillRect(-w * .43, -h * .4, w * .86, h * .34); ctx.fillStyle = 'rgb(112,82,58)'; ctx.beginPath(); ctx.arc(-w * .06, h * .1, w * .15, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(240,214,150)'; ctx.fillRect(-w * .15, -h * .2, w * .18, h * .1); ctx.restore(); T0(); }
/* la foto de 1962 en grande, por si fotoRR todavía no existe: sepia con borde blanco; por detrás, a lápiz, «Artabán» */
function almFotoProvRR(cx, cy, w, o = {}) { const rv = clamp(o.reverso ?? 0), sx = Math.abs(Math.cos(rv * PI)), back = rv > .5, h = w * .74; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.translate(cx, cy); ctx.rotate(o.rot ?? 0); ctx.scale(Math.max(.02, sx), 1);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + w * .02, -h / 2 + w * .03, w, h); ctx.fillStyle = back ? 'rgb(236,226,202)' : 'rgb(246,240,226)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  if (!back) { const g = ctx.createLinearGradient(0, -h * .44, 0, h * .44); g.addColorStop(0, 'rgb(226,198,150)'); g.addColorStop(.55, 'rgb(190,154,106)'); g.addColorStop(1, 'rgb(128,96,64)'); ctx.fillStyle = g; ctx.fillRect(-w * .46, -h * .44, w * .92, h * .88);
    ctx.fillStyle = 'rgba(110,80,54,.6)'; ctx.fillRect(-w * .2, -h * .44, w * .4, h * .5); ctx.beginPath(); ctx.moveTo(-w * .22, -h * .3); ctx.lineTo(0, -h * .44); ctx.lineTo(w * .22, -h * .3); ctx.fill();
    ctx.fillStyle = 'rgb(150,112,86)'; ctx.beginPath(); ctx.arc(-w * .04, h * .1, w * .17, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(96,66,48,.7)'; ctx.lineWidth = w * .008; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-w * .04 - w * .1 + i * w * .05, h * .1 + w * .3, w * .36, -1.9, -1.2); ctx.stroke(); }
    ctx.fillStyle = 'rgb(240,216,150)'; ctx.beginPath(); ctx.moveTo(-w * .14, -h * .1); ctx.lineTo(-w * .14, -h * .22); ctx.lineTo(-w * .09, -h * .15); ctx.lineTo(-w * .04, -h * .24); ctx.lineTo(w * .01, -h * .15); ctx.lineTo(w * .06, -h * .22); ctx.lineTo(w * .06, -h * .1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(60,40,30)'; ctx.fillRect(-w * .1, h * .06, w * .03, w * .012); ctx.fillRect(-w * .01, h * .06, w * .03, w * .012); ctx.beginPath(); ctx.arc(-w * .04, h * .13, w * .04, .2, PI - .2); ctx.fill();
    nocReyDibRR(w * .2, h * .3, w * .011, {}, 1); }
  else { ctx.fillStyle = 'rgb(90,84,96)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${w * .15}px "Caveat", cursive`; ctx.save(); ctx.rotate(-.05); ctx.fillText('Artabán', 0, -h * .06); ctx.font = `600 ${w * .06}px "Caveat", cursive`; ctx.fillText('6 de enero de 1962', w * .04, h * .16); ctx.restore(); }
  ctx.restore(); T0(); }
/* el inserto: la foto sobre fondo oscuro (a: entrada 0…1; rev: 0 la cara, 1 el reverso) */
function almInsertoRR(t, a, rev) { if (a < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a * .9; ctx.fillStyle = 'rgb(12,13,24)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  /* la foto entera por encima de la caja de diálogo: su ancho sale de su proporción (la de fotoRR es vertical) */
  if (typeof fotoRR === 'function' && typeof RRX !== 'undefined' && !RRX.foto && typeof fotoPaintRR === 'function') fotoPaintRR();
  const prop = typeof fotoRR === 'function' && typeof RRX !== 'undefined' && RRX.foto ? RRX.foto.height / RRX.foto.width : .74, w = Math.min(H * .86, H * .66 / prop), cx = W / 2, cy = H * (.385 + (1 - a) * .06), rot = -.035 + Math.sin(t * .7) * .008;
  if (typeof fotoRR === 'function') fotoRR(cx, cy, w, { rot, reverso: rev, a }); else almFotoProvRR(cx, cy, w, { rot, reverso: rev, a }); }
function sceneAlmaRR(t) { T_TP = t; SOL.on = 1; const S = RRALM, M = ALM_RR, E0 = S.expediente,
    abre = sm(seg(t, E0 + .25, E0 + 1.0)), saca = sm(seg(t, E0 + 1.15, E0 + 2.2)), ins = pulsoTP(t, S.nina + 1.5, S.artabanE + .2, .35, .3), rev = sm(seg(t, S.artaban + .7, S.artaban + 1.9)),
    va = sm(seg(t, S.nina + 1.6, S.artaban)), rox = lerp(M.rosa[0], M.rosaV[0], va), roz = lerp(M.rosa[1], M.rosaV[1], va), sale = sm(seg(t, S.hotelE + .15, S.END + .5)), serio = t >= S.ley - .1 && t < S.golpe,
    rx = lerp(M.ramiro[0], -70, sale), rz = lerp(M.ramiro[1], 250, sale), ly = hop(seg(t, S.patada + 1.55, S.patada + 1.95), 16), patada = t > S.patada + 1.55 && t < S.patada + 2.0;
  const wide = cEnc(-60, 860, .9, -140, 70, 120, -160), tres = cEnc(-20, 440, 2.6, -36, 70, 150, -70), ram = cuTP('ramiro', ...M.ramiro, 1.0, { d: 230 }), ramL = cuTP('ramiro', ...M.ramiro, 1.3, { d: 210 }), lin = cuTP('lina', ...M.lina, 1.0, { d: 240, dx: 60 }),
    ros = cuTP('rosa', ...M.rosa, .9, { d: 300 }), tet = cuTP('tetera', ...M.tetera, .85, { d: 260 }), bar = cuTP('secamanos', ...M.baron, 1.0, { d: 300 }), clv = cuTP('clavija', M.clv.x, M.clv.z, .85, { d: 330 }), bei = cuTP('beige', ...M.beige, 1.1, { d: 330, dx: 50 }),
    beiM = cEnc(M.beige[0] + 26, M.beige[1], 2.3, -64, 30, M.beige[1] - 330, -84), rosV = cuTP('rosa', ...M.rosaV, .9, { d: 300 });
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .93)], [S.patada, wide]])], [S.patada, tres], [S.no, ram], [S.antes, ros], [S.ley, ramL], [S.golpe, tet], [S.quede, bar], [S.guarda, clv], [S.dedonde, lin], [S['1962'], bei],
    [E0, t2 => camKeys(t2, [[E0, beiM], [S.nina + 1.5, push(beiM, 1.06)]])], [S.letra, rosV], [S.hotel, t2 => camKeys(t2, [[S.hotel, rosV], [S.hotelE, push(rosV, 1.1)]])], [S.hotelE + .15, wide]]));
  fill('#000');
  almNaveRR(t, { clavija: { wide: t > S.letra } }, put_ => {
    const rf = ramTP(t, { ...(serio ? { blink: false } : {}), ...(sale > 0 && sale < 1 ? waddle(t) : {}) });
    vecTP(put_, t, 'ramiro', rf, rx, rz, { flip: sale > 0, after: () => placaTP(rx + (sale > 0 ? -4 : 4), 20, rz - 1, 1) });
    vecTP(put_, t, 'tetera', { wide: t > S.letra && t < S.hotel }, ...M.tetera, { flip: true });
    const lf = { angry: t > S.patada && t < S.no, wide: (t > S.no && t < S.antes) || (t > S.letra && t < S.hotel), sad: t > S.ley && t < S.golpe, ...(patada ? { legR: 1 } : {}) };
    vecTP(put_, t, 'lina', lf, ...M.lina, { flip: true, y: ly, after: () => nocParaguasRR(M.lina[0], ly, M.lina[1], true, patada ? 1.2 : 0) });
    vecTP(put_, t, 'rosa', { sad: t > S.antes && t < S.golpe, wide: t > S.letra - .4 && t < S.letraE + .2, ...(va > 0 && va < 1 ? andarTP(t) : {}) }, rox, roz, { flip: va > 0 });
    vecTP(put_, t, 'secamanos', {}, ...M.baron, { flip: false });
    /* Beige: abre su cajón de abajo, rebusca con la regla y saca la foto */
    const bf = { point: t > E0 + 1.1 && t < S.hotelE + .3, wide: t > S.artaban + 1.9 && t < S.letraE };
    vecTP(put_, t, 'beige', bf, ...M.beige, { flip: false, after: () => { const B = almCajonRR(M.beige[0], M.beige[1], abre);
      if (saca > 0 && t < S.END) { const c = B.c, fx = lerp(B.x + 2 * c, B.cx + 15.5 * c, saca), fy = lerp(B.y, B.top + 11.5 * c, saca) - Math.sin(saca * PI) * 5 * c; almFotoManoRR(fx, fy, lerp(5, 8.5, saca) * c, lerp(.5, -.1, saca) + Math.sin(t * 2.2) * .03); } } });
  });
  postFx(t, { tone: [214, 218, 255], vig: .6 });
  almInsertoRR(t, ins, rev); if (ins > .3) POS.beige = 0;   /* con la foto en pantalla, la caja de diálogo va abajo */
  nocFadesRR(t, S, .8, .7); }

/* =====================================================================
   2 · EL HOTEL MEDIALUNA: DOÑA PAZ Y LOS DOS RECUERDOS EN SEPIA
   ===================================================================== */
const PAZ_RR = { ramiro: [-90, 480], rosa: [-215, 500], lina: [30, 470], TH: 26, nina: [-120, 604], rey: [0, 600], munecas: [100, 150, 200], gato: [300, 620], sopa: [396, 596], comoda: { x0: 240, x1: 420, z0: 840, z1: 900, h: 96 } };
LOAD_MO.push(['Revelando una foto de 1962…', () => pazPaintRR()]);
/* lo que se pinta una vez: el grano de la película, el papel pintado y la tarima de la habitación de 1962 (todo ya en sepia) */
function pazPaintRR() { const X = NOC_RR; if (X.grano) return;
  { const c = mk(256, 256), g = c.getContext('2d'), im = g.createImageData(256, 256), d = im.data, r = mulberry32(6262); for (let i = 0; i < d.length; i += 4) { const v = r(), k = v < .5 ? 26 : 255; d[i] = k; d[i + 1] = k * .94; d[i + 2] = k * .82; d[i + 3] = Math.pow(Math.abs(v - .5) * 2, 2) * 64; } g.putImageData(im, 0, 0); X.grano = c; }
  { const T = tex(1400, 320, 1.3), g = T.g, r = mulberry32(1962); g.fillStyle = 'rgb(202,172,128)'; g.fillRect(0, 0, 1400, 320);
    for (let x = 0; x < 1400; x += 40) { g.fillStyle = 'rgba(160,124,84,.35)'; g.fillRect(x, 0, 14, 230); g.fillStyle = 'rgba(236,212,170,.3)'; g.fillRect(x + 20, 0, 3, 230); }
    for (let y = 22; y < 230; y += 44) for (let x = 27 + ((y / 44) % 2) * 20; x < 1400; x += 40) { g.fillStyle = 'rgba(132,96,62,.5)'; g.beginPath(); g.arc(x, y, 3.4, 0, TAU); g.fill(); g.fillStyle = 'rgba(240,220,180,.5)'; g.beginPath(); g.arc(x, y, 1.4, 0, TAU); g.fill(); }
    /* el arrimadero de madera y su moldura */
    g.fillStyle = 'rgb(128,94,62)'; g.fillRect(0, 230, 1400, 90); g.fillStyle = 'rgb(160,122,82)'; g.fillRect(0, 226, 1400, 7); g.fillStyle = 'rgba(70,46,30,.5)'; g.fillRect(0, 233, 1400, 3); for (let x = 0; x < 1400; x += 70) { g.fillStyle = 'rgba(80,54,34,.45)'; g.fillRect(x, 236, 2, 84); g.fillStyle = 'rgba(190,150,104,.25)'; g.fillRect(x + 8, 246, 52, 62); }
    g.fillStyle = 'rgb(96,68,44)'; g.fillRect(0, 308, 1400, 12);
    /* la ventana (la tarde del 6), con sus visillos */
    { const x = 150, y = 40, w = 190, h = 170, sk = g.createLinearGradient(0, y, 0, y + h); sk.addColorStop(0, 'rgb(255,246,222)'); sk.addColorStop(1, 'rgb(246,222,176)'); g.fillStyle = 'rgb(110,78,50)'; g.fillRect(x - 10, y - 10, w + 20, h + 22); g.fillStyle = sk; g.fillRect(x, y, w, h);
      g.fillStyle = 'rgba(170,134,92,.55)'; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + h * .72); g.lineTo(x + w * .3, y + h * .55); g.lineTo(x + w * .5, y + h * .7); g.lineTo(x + w * .74, y + h * .5); g.lineTo(x + w, y + h * .66); g.lineTo(x + w, y + h); g.fill();
      g.fillStyle = 'rgb(110,78,50)'; g.fillRect(x + w / 2 - 3, y, 6, h); g.fillRect(x, y + h * .45, w, 5); g.fillStyle = 'rgba(250,240,220,.75)'; g.beginPath(); g.moveTo(x - 6, y - 6); g.lineTo(x + 46, y - 6); g.quadraticCurveTo(x + 40, y + h * .6, x - 6, y + h + 4); g.fill(); g.beginPath(); g.moveTo(x + w + 6, y - 6); g.lineTo(x + w - 46, y - 6); g.quadraticCurveTo(x + w - 40, y + h * .6, x + w + 6, y + h + 4); g.fill(); }
    /* un retrato ovalado y una mancha de humedad */
    g.fillStyle = 'rgb(104,74,48)'; g.beginPath(); g.ellipse(1010, 110, 44, 56, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(214,188,146)'; g.beginPath(); g.ellipse(1010, 110, 36, 48, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(140,106,74)'; g.beginPath(); g.arc(1010, 118, 24, 0, TAU); g.fill(); g.beginPath(); g.arc(1010, 90, 8, 0, TAU); g.fill(); g.strokeStyle = 'rgb(104,74,48)'; g.lineWidth = 2; g.beginPath(); g.moveTo(998, 80); g.lineTo(1020, 96); g.moveTo(1022, 80); g.lineTo(1000, 96); g.stroke(); g.strokeStyle = 'rgba(100,70,46,.6)'; g.lineWidth = 1.2; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(1010 - 18 + k * 9, 118 + 26, 30, -1.9, -1.25); g.stroke(); } g.fillStyle = 'rgb(236,214,176)'; g.fillRect(1001, 112, 4, 3); g.fillRect(1015, 112, 4, 3); g.fillStyle = 'rgb(96,66,44)'; g.beginPath(); g.ellipse(1010, 150, 30, 12, 0, PI, 0); g.fill();
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${r() < .5 ? '90,60,36' : '250,232,196'},${r() * .1})`; g.fillRect(r() * 1400, r() * 320, 2 + r() * 10, 1 + r() * 3); }
    X.pared = T; }
  { const T = tex(1400, 760, 1), g = T.g, r = mulberry32(1887); g.fillStyle = 'rgb(150,112,74)'; g.fillRect(0, 0, 1400, 760);
    for (let y = 0; y < 760; y += 38) { const k = r(); g.fillStyle = `rgb(${138 + k * 30 | 0},${100 + k * 26 | 0},${64 + k * 20 | 0})`; g.fillRect(0, y, 1400, 37); g.fillStyle = 'rgba(70,46,28,.55)'; g.fillRect(0, y + 36, 1400, 2); let x = r() * 300; while (x < 1400) { g.fillStyle = 'rgba(70,46,28,.5)'; g.fillRect(x, y, 2, 37); x += 220 + r() * 260; }
      for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(90,60,38,${.08 + r() * .1})`; g.fillRect(r() * 1400, y + 4 + r() * 28, 60 + r() * 200, 1.4); } }
    X.suelo = T; } }
/* el marco de foto vieja y la viñeta (por tamaño de pantalla) */
function pazMarcoPaintRR() { const c = mk(W, H), g = c.getContext('2d'), b = H * .034, rr = H * .03;
  const v = g.createRadialGradient(W / 2, H * .47, H * .3, W / 2, H / 2, Math.hypot(W, H) * .56); v.addColorStop(0, 'rgba(60,36,16,0)'); v.addColorStop(.7, 'rgba(52,30,14,.42)'); v.addColorStop(1, 'rgba(34,18,8,.9)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgb(232,220,194)'; g.beginPath(); g.rect(0, 0, W, H); g.roundRect(b, b, W - 2 * b, H - 2 * b, rr); g.fill('evenodd');
  g.strokeStyle = 'rgba(60,36,18,.55)'; g.lineWidth = Math.max(1, H / 300); g.beginPath(); g.roundRect(b, b, W - 2 * b, H - 2 * b, rr); g.stroke(); g.strokeStyle = 'rgba(120,96,70,.35)'; g.beginPath(); g.roundRect(b * .3, b * .3, W - b * .6, H - b * .6, rr * .4); g.stroke();
  c.key = W + 'x' + H; return c; }
/* el tratamiento de recuerdo, encima de todo: parpadeo de la luz, grano, rayas y motas de la película, viñeta y borde de foto */
function pazViejoRR(t, a = 1) { const X = NOC_RR, k = Math.floor(t * 12); if (!X.grano) pazPaintRR(); if (!X.marco || X.marco.key !== W + 'x' + H) X.marco = pazMarcoPaintRR();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = `rgba(255,232,190,${(.02 + .05 * hsh(k, 1)) * a})`; ctx.fillRect(0, 0, W, H);
  { const sc = Math.max(1, Math.round(H / 560)), ox = Math.floor(hsh(k, 5) * 256), oy = Math.floor(hsh(k, 6) * 256); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = .85 * a; ctx.scale(sc, sc); ctx.translate(-ox, -oy); ctx.fillStyle = ctx.createPattern(X.grano, 'repeat'); ctx.fillRect(ox, oy, W / sc + 1, H / sc + 1); ctx.restore(); }
  for (let i = 0; i < 2; i++) if (hsh(k, 10 + i) < .3) { ctx.fillStyle = `rgba(255,244,220,${.16 * a})`; ctx.fillRect(Math.round(hsh(k, 20 + i) * W), 0, Math.max(1, Math.round(H / 700)), H); }
  for (let i = 0; i < 4; i++) if (hsh(k, 30 + i) < .45) { ctx.fillStyle = `rgba(40,24,12,${.5 * a})`; ctx.beginPath(); ctx.arc(hsh(k, 40 + i) * W, hsh(k, 50 + i) * H, (1 + hsh(k, 60 + i) * 2.4) * H / 720, 0, TAU); ctx.fill(); }
  ctx.globalAlpha = a; ctx.drawImage(X.marco, 0, 0); ctx.restore(); T0(); }
/* un cuadro del elenco pasado a sepia (una vez por cuadro distinto): keep = cuánto color conserva, luz = cuánto se ve */
const SEP_RR = new Map();
function pazSepiaRR(id, f, keep = .28, luz = 1) { const key = id + '|' + JSON.stringify(f) + '|' + keep + '|' + luz; let s = SEP_RR.get(key); if (s) return s; const c = elencoCanvas(id, f); s = mk(c.width, c.height); const g = s.getContext('2d'); g.drawImage(c, 0, 0);
  const im = g.getImageData(0, 0, c.width, c.height), d = im.data; for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const L = (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255; d[i] = lerp(lerp(52, 250, L), d[i], keep) * luz; d[i + 1] = lerp(lerp(34, 230, L), d[i + 1], keep) * luz; d[i + 2] = lerp(lerp(22, 192, L), d[i + 2], keep) * luz; }
  g.putImageData(im, 0, 0); s.foot = c.foot; SEP_RR.set(key, s); return s; }
/* la niña (pazNina o, mientras no exista, Doña Paz en pequeño con una corona de papel) y el Rey, en sepia, en el mundo */
const pazNinaIdRR = () => ELENCO.pazNina ? ['pazNina', 1] : ['paz', .45];
function pazNinaRR(f, x, y, z, o = {}) { if (z - CAM.z < 15) return; const [id, k] = pazNinaIdRR(), ff = id === 'pazNina' ? f : { happy: f.happy, blink: f.blink, sad: f.sad, wide: f.wide, legL: f.legL, legR: f.legR }, c = pazSepiaRR(id, ff, o.keep ?? .3), cell = pxCell(id, z, k), [fx, fy] = pxFoot(x, y, z);
  if (o.sombra !== false) { const p = PJ(x, 0, z), s = PS(z); ctx.fillStyle = 'rgba(60,36,20,.3)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 15 * s, 3.4 * s, 0, 0, TAU); ctx.fill(); }
  pxBlit(c, fx, fy, cell, { flip: o.flip, rot: o.rot });
  if (id !== 'pazNina' && f.corona) { const p = PJ(x, -(y + 39), z), s = PS(z); ctx.fillStyle = 'rgb(232,200,120)'; ctx.beginPath(); ctx.moveTo(p[0] - 9 * s, p[1] + 5 * s); ctx.lineTo(p[0] - 9 * s, p[1] - 3 * s); ctx.lineTo(p[0] - 4.5 * s, p[1] + 1 * s); ctx.lineTo(p[0], p[1] - 4 * s); ctx.lineTo(p[0] + 4.5 * s, p[1] + 1 * s); ctx.lineTo(p[0] + 9 * s, p[1] - 3 * s); ctx.lineTo(p[0] + 9 * s, p[1] + 5 * s); ctx.closePath(); ctx.fill(); } }
function pazReyRR(f, x, y, z, o = {}) { if (z - CAM.z < 8) return; if (!ELENCO.rey) { const p = PJ(x, -y, z); nocReyDibRR(p[0], p[1], PS(z), f, 1); return; } const c = pazSepiaRR('rey', f, o.keep ?? .34), cell = pxCell('rey', z), [fx, fy] = pxFoot(x, y, z); pxBlit(c, fx, fy, cell, { flip: o.flip, rot: o.rot }); }
/* el dedal boca abajo (trono) */
function pazDedalRR(x, y, z, k) { if (typeof dedalRR === 'function') { dedalRR(x, y, z, k, { trono: true }); return 2.5 * k; } const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(196,186,170)'; ctx.beginPath(); ctx.moveTo(p[0] - 1.1 * s, p[1]); ctx.lineTo(p[0] + 1.1 * s, p[1]); ctx.lineTo(p[0] + .85 * s, p[1] - 2.5 * s); ctx.lineTo(p[0] - .85 * s, p[1] - 2.5 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,250,236,.7)'; ctx.fillRect(p[0] - .7 * s, p[1] - 2.3 * s, .35 * s, 2 * s); ctx.fillStyle = 'rgb(150,138,122)'; ctx.fillRect(p[0] - 1.2 * s, p[1] - .4 * s, 2.4 * s, .4 * s); return 2.5 * k; }
/* las muñecas de trapo (i: cuál; rev: 0…1 la reverencia hacia el Rey, que está a su izquierda) */
function pazMunecaRR(x, z, i, rev) { if (z - CAM.z < 15) return; const p = PJ(x, 0, z), s = PS(z), tono = [[150, 110, 80], [176, 136, 96], [128, 96, 72]][i % 3], pelo = [[90, 60, 40], [200, 168, 110], [70, 48, 36]][i % 3];
  ctx.fillStyle = 'rgba(60,36,20,.28)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 13 * s, 3 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(226,204,166)'; ctx.fillRect(p[0] - 15 * s, p[1] - 4 * s, 14 * s, 3.6 * s); ctx.fillStyle = 'rgb(70,48,34)'; ctx.fillRect(p[0] - 17 * s, p[1] - 5 * s, 3.4 * s, 5 * s);
  ctx.save(); ctx.translate(p[0], p[1] - 3 * s); ctx.rotate(-rev * .75);
  ctx.fillStyle = cssc(tono); ctx.beginPath(); ctx.moveTo(-9 * s, 0); ctx.lineTo(9 * s, 0); ctx.lineTo(4 * s, -19 * s); ctx.lineTo(-4 * s, -19 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(246,230,196,.6)'; ctx.fillRect(-8 * s, -3 * s, 16 * s, 1.6 * s); for (let k = 0; k < 3; k++) ctx.fillRect(-.8 * s, (-7 - k * 4) * s, 1.6 * s, 1.6 * s);
  ctx.strokeStyle = 'rgb(226,204,166)'; ctx.lineWidth = 3 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-4 * s, -16 * s); ctx.lineTo(-11 * s, (-9 + rev * 4) * s); ctx.moveTo(4 * s, -16 * s); ctx.lineTo(9 * s, -8 * s); ctx.stroke(); ctx.lineCap = 'butt';
  ctx.fillStyle = cssc(pelo); ctx.beginPath(); ctx.arc(0, -25.5 * s, 8.2 * s, 0, TAU); ctx.fill(); if (i % 3 === 1) for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 9 * s, -21 * s, 2.6 * s, 6 * s, sx * .3, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(236,214,176)'; ctx.beginPath(); ctx.arc(-.6 * s, -24.5 * s, 6.6 * s, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(60,40,28)'; ctx.beginPath(); ctx.arc(-3.4 * s, -25.4 * s, 1 * s, 0, TAU); ctx.arc(1.4 * s, -25.4 * s, 1 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(120,70,50)'; ctx.lineWidth = Math.max(.6, .8 * s); ctx.beginPath(); ctx.arc(-1 * s, -23 * s, 2 * s, .3, PI - .3); ctx.stroke();
  if (i % 3 === 2) { ctx.fillStyle = 'rgb(236,220,190)'; ctx.beginPath(); ctx.ellipse(0, -31 * s, 8.6 * s, 3 * s, 0, PI, 0); ctx.fill(); }
  ctx.restore(); }
/* el gato (desdén: 0 mira al Rey · 1 vuelve la cabeza y cierra los ojos) */
function pazGatoRR(x, z, t, desden) { if (z - CAM.z < 15) return; const p = PJ(x, 0, z), s = PS(z), hx = p[0] - 4 * s + desden * 7 * s, hy = p[1] - 35 * s, col = 'rgb(168,124,78)', osc = 'rgb(118,82,50)';
  ctx.fillStyle = 'rgba(60,36,20,.3)'; ctx.beginPath(); ctx.ellipse(p[0] + 2 * s, p[1], 19 * s, 4 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = osc; ctx.lineWidth = 4.6 * s; ctx.lineCap = 'round'; const sw = Math.sin(t * (2 + desden * 5)) * (4 + desden * 7); ctx.beginPath(); ctx.moveTo(p[0] + 12 * s, p[1] - 4 * s); ctx.quadraticCurveTo(p[0] + 30 * s, p[1] - 2 * s, p[0] + (27 + sw * .5) * s, p[1] - (18 + sw) * s); ctx.stroke(); ctx.lineCap = 'butt';
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(p[0] + 2 * s, p[1] - 15 * s, 13 * s, 15.5 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(226,196,150)'; ctx.beginPath(); ctx.ellipse(p[0] - 3 * s, p[1] - 12 * s, 6 * s, 10 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = osc; for (let k = 0; k < 3; k++) ctx.fillRect(p[0] + (5 + k * 3) * s, p[1] - (25 - k * 5) * s, 7 * s, 2 * s); ctx.fillStyle = col; ctx.fillRect(p[0] - 8 * s, p[1] - 5 * s, 5 * s, 5 * s); ctx.fillRect(p[0] - 1 * s, p[1] - 5 * s, 5 * s, 5 * s);
  ctx.beginPath(); ctx.arc(hx, hy, 9.4 * s, 0, TAU); ctx.fill(); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(hx + sx * 8.6 * s, hy - 3 * s); ctx.lineTo(hx + sx * 7 * s, hy - 14 * s); ctx.lineTo(hx + sx * 1.6 * s, hy - 8 * s); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = osc; ctx.fillRect(hx - 1 * s, hy - 9 * s, 2 * s, 4 * s); ctx.fillRect(hx - 5 * s, hy - 8.4 * s, 1.6 * s, 3 * s); ctx.fillRect(hx + 3.4 * s, hy - 8.4 * s, 1.6 * s, 3 * s);
  const ex = (1 - desden * 2) * 1.4 * s; ctx.strokeStyle = 'rgb(46,30,20)'; ctx.lineWidth = Math.max(.7, 1.1 * s); ctx.fillStyle = 'rgb(46,30,20)';
  for (const sx of [-1, 1]) { if (desden > .5) { ctx.beginPath(); ctx.arc(hx + sx * 3.8 * s - ex, hy - .6 * s, 1.8 * s, .2, PI - .2); ctx.stroke(); } else { ctx.beginPath(); ctx.ellipse(hx + sx * 3.8 * s - ex, hy - 1 * s, 1.1 * s, 2 * s, 0, 0, TAU); ctx.fill(); } }
  ctx.fillStyle = 'rgb(120,70,56)'; ctx.fillRect(hx - ex - 1 * s, hy + 2 * s, 2 * s, 1.4 * s);
  ctx.strokeStyle = 'rgba(246,236,214,.8)'; ctx.lineWidth = Math.max(.5, .5 * s); for (const sx of [-1, 1]) for (const dy of [-1, 1.4]) { ctx.beginPath(); ctx.moveTo(hx - ex + sx * 2 * s, hy + 3 * s); ctx.lineTo(hx - ex + sx * 12 * s, hy + (3 + dy) * s); ctx.stroke(); } }
/* la sopa en su bandeja (firme: 0…1, el humo se pone derecho y la cuchara, de pie) */
function pazSopaRR(x, z, t, firme) { if (z - CAM.z < 15) return; const p = PJ(x, 0, z), s = PS(z);
  ctx.fillStyle = 'rgba(60,36,20,.3)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 27 * s, 5 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(126,92,60)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 2 * s, 25 * s, 4.6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(170,130,88)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 3 * s, 23 * s, 3.8 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(232,218,190)'; ctx.beginPath(); ctx.moveTo(p[0] - 14 * s, p[1] - 15 * s); ctx.lineTo(p[0] + 14 * s, p[1] - 15 * s); ctx.quadraticCurveTo(p[0] + 12 * s, p[1] - 3 * s, p[0] + 5 * s, p[1] - 3 * s); ctx.lineTo(p[0] - 5 * s, p[1] - 3 * s); ctx.quadraticCurveTo(p[0] - 12 * s, p[1] - 3 * s, p[0] - 14 * s, p[1] - 15 * s); ctx.fill();
  ctx.fillStyle = 'rgb(246,236,212)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 15 * s, 14 * s, 3.2 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(196,150,92)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 15 * s, 11.6 * s, 2.3 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(160,110,70,.5)'; ctx.fillRect(p[0] - 12 * s, p[1] - 10 * s, 24 * s, 1.4 * s);
  ctx.save(); ctx.translate(p[0] + 6 * s, p[1] - 15 * s); ctx.rotate(lerp(.75, 0, firme)); ctx.fillStyle = 'rgb(206,196,178)'; ctx.fillRect(-1 * s, -19 * s, 2 * s, 19 * s); ctx.beginPath(); ctx.ellipse(0, -20 * s, 2.6 * s, 3.6 * s, 0, 0, TAU); ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgba(250,240,220,.5)'; ctx.lineWidth = Math.max(.8, 2 * s); ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const u0 = (t * .5 + i / 3) % 1; ctx.globalAlpha = Math.sin(u0 * PI) * .8; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const u = k / 8, yy = p[1] - (18 + u0 * 10 + u * 22) * s, xx = p[0] + (i - 1) * 6 * s + Math.sin(u * 5 + t * 2 + i * 2) * 4 * s * (1 - firme) * u; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } ctx.globalAlpha = 1; ctx.lineCap = 'butt'; }
/* la cómoda de la habitación: el cajón de abajo sale ab (0…1) hacia cámara. Se dibuja en tres capas (cuerpo, hueco del cajón, frente) */
function pazComodaRR(ab, capa) { const C = PAZ_RR.comoda, zf = C.z0 - ab * 46, w = [128, 92, 58], wd = [96, 66, 40], wl = [164, 124, 82];
  const tirad = (y, z) => { for (const x of [C.x0 + 40, C.x1 - 40]) { const p = PJ(x, y, z - 1), s = PS(z); ctx.fillStyle = 'rgb(206,176,110)'; ctx.beginPath(); ctx.arc(p[0], p[1], 3.4 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(60,36,20,.5)'; ctx.beginPath(); ctx.arc(p[0], p[1] + 1.2 * s, 3.4 * s, .2, PI - .2); ctx.fill(); } };
  const cara = (y0, y1, z, col) => { const P = poly3([[C.x0 + 4, y0, z], [C.x1 - 4, y0, z], [C.x1 - 4, y1, z], [C.x0 + 4, y1, z]]); if (P) { ctx.fillStyle = cssc(col); ctx.fill(P); ctx.strokeStyle = 'rgba(60,38,22,.7)'; ctx.lineWidth = Math.max(.8, 1.2 * PS(z)); ctx.stroke(P); } };
  if (capa === 0) { box3({ x0: C.x0, x1: C.x1, y0: -C.h, y1: 0, z0: C.z0, z1: C.z1 }, { front: wd, top: wl, left: wd, right: wd }); cara(-C.h + 4, -66, C.z0 - .5, w); tirad(-80, C.z0); cara(-62, -34, C.z0 - .5, w); tirad(-48, C.z0);
    /* encima: un tapete, un despertador y una caja de música */
    const p = PJ(C.x0 + 50, -C.h, C.z0 + 26), s = PS(C.z0 + 26); ctx.fillStyle = 'rgb(206,186,150)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 11 * s, 10 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(246,236,212)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 11 * s, 7.6 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(60,40,28)'; ctx.lineWidth = Math.max(.7, 1 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1] - 11 * s); ctx.lineTo(p[0], p[1] - 16.5 * s); ctx.moveTo(p[0], p[1] - 11 * s); ctx.lineTo(p[0] + 3.4 * s, p[1] - 9 * s); ctx.stroke();
    const q = PJ(C.x1 - 50, -C.h, C.z0 + 26); ctx.fillStyle = 'rgb(110,78,50)'; ctx.fillRect(q[0] - 14 * s, q[1] - 12 * s, 28 * s, 12 * s); ctx.fillStyle = 'rgb(170,132,88)'; ctx.fillRect(q[0] - 14 * s, q[1] - 14 * s, 28 * s, 3 * s);
    if (ab <= .01) { cara(-30, -3, C.z0 - .5, w); tirad(-16, C.z0); } else { const P = poly3([[C.x0 + 4, -30, C.z0], [C.x1 - 4, -30, C.z0], [C.x1 - 4, -3, C.z0], [C.x0 + 4, -3, C.z0]]); if (P) { ctx.fillStyle = 'rgb(40,26,16)'; ctx.fill(P); } } }
  else if (capa === 1 && ab > .01) { /* el fondo y los costados del cajón abierto */ const F = poly3([[C.x0 + 8, -5, C.z0], [C.x1 - 8, -5, C.z0], [C.x1 - 8, -5, zf], [C.x0 + 8, -5, zf]]); if (F) { ctx.fillStyle = 'rgb(84,58,36)'; ctx.fill(F); }
    for (const x of [C.x0 + 6, C.x1 - 6]) { const P = poly3([[x, -27, C.z0], [x, -27, zf], [x, -4, zf], [x, -4, C.z0]]); if (P) { ctx.fillStyle = 'rgb(112,80,50)'; ctx.fill(P); } }
    const B = poly3([[C.x0 + 8, -27, C.z0 - 1], [C.x1 - 8, -27, C.z0 - 1], [C.x1 - 8, -5, C.z0 - 1], [C.x0 + 8, -5, C.z0 - 1]]); if (B) { ctx.fillStyle = 'rgb(52,34,22)'; ctx.fill(B); } }
  else if (capa === 2 && ab > .01) { cara(-30, -3, zf, w); tirad(-16, zf); const T = poly3([[C.x0 + 4, -30, zf], [C.x1 - 4, -30, zf], [C.x1 - 4, -30, zf + 3], [C.x0 + 4, -30, zf + 3]]); if (T) { ctx.fillStyle = cssc(wl); ctx.fill(T); } } }
/* la habitación de 1962 (en sepia): tarima, papel pintado, la ventana y su luz, la alfombra, el almanaque. o.dia: el número del almanaque;
   o.tarde 0…1: la luz se va; o.comoda: cuánto sale el cajón (o null); items(): lo que se ordena con put */
function pazSalaRR(t, o, items) { const X = NOC_RR; if (!X.pared) pazPaintRR(); T0();
  hplane(X.suelo, -700, 700, 140, 900, 0); vplane(X.pared, [-700, 900], [700, 900], -320, 0);
  { const P = poly3([[-700, 0, 900], [700, 0, 900], [700, 0, 850], [-700, 0, 850]]); if (P) { ctx.fillStyle = 'rgba(50,30,16,.3)'; ctx.fill(P); } }
  /* la alfombra redonda de trapo, con sus anillos */
  for (const [k, col] of [[1, 'rgb(132,88,58)'], [.86, 'rgb(190,150,104)'], [.7, 'rgb(150,104,70)'], [.42, 'rgb(204,170,124)']]) { ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 28; i++) { const a = i / 28 * TAU, q = PJ(170 + Math.cos(a) * 470 * k, -.3, 600 + Math.sin(a) * 150 * k); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.closePath(); ctx.fill(); }
  /* el sol de la tarde que entra por la ventana y se va apagando */
  { const P = poly3([[-560, -.5, 880], [-360, -.5, 880], [-150, -.5, 520], [-420, -.5, 520]]); if (P) { ctx.fillStyle = `rgba(255,236,190,${.26 * (1 - (o.tarde ?? 0))})`; ctx.fill(P); } }
  /* el almanaque de taco, en la pared */
  { const P = poly3([[-190, -236, 899], [-130, -236, 899], [-130, -150, 899], [-190, -150, 899]]); if (P && 899 - CAM.z > 30) { ctx.fillStyle = 'rgb(240,228,200)'; ctx.fill(P); const a = PJ(-160, -226, 899), s = PS(899); ctx.fillStyle = 'rgb(120,60,44)'; ctx.fillRect(a[0] - 30 * s, a[1] - 10 * s, 60 * s, 20 * s); ctx.fillStyle = 'rgb(246,236,212)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${12 * s}px "Space Mono", monospace`; ctx.fillText('ENERO', a[0], a[1] + .5 * s);
      ctx.fillStyle = 'rgb(70,46,32)'; ctx.font = `700 ${50 * s}px "Playfair Display", serif`; ctx.fillText(String(o.dia ?? 6), a[0], a[1] + 44 * s); } }
  if (o.comoda != null) { const C = PAZ_RR.comoda; put(C.z1, () => pazComodaRR(o.comoda, 0)); put(C.z0 - .2, () => pazComodaRR(o.comoda, 1)); put(C.z0 - o.comoda * 46 - .6, () => pazComodaRR(o.comoda, 2)); }
  if (items) items(); flush();
  if ((o.tarde ?? 0) > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(70,40,24,${.3 * o.tarde})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } }
/* PRIMER RECUERDO · 1962: la niña, la corona de papel, la figurita en su trono de dedal; rey todo un día: las muñecas, el gato y la sopa */
function pazRecuerdo1RR(t, S) { const Q = PAZ_RR, k = Math.floor(t * 12), TH = Q.TH, a0 = S.flash + .15,
    pone = sm(seg(t, a0 + .9, a0 + 1.7)), junto = sm(seg(t, S.mejor - .3, S.mejor + .5)), atras = sm(seg(t, a0 + 1.9, a0 + 2.7)), nx = lerp(lerp(-64, Q.nina[0], atras), -64, junto), ninaAnda = (atras > 0 && atras < 1) || (junto > 0 && junto < 1), manda = [S.sopa + 1.9, S.sopa + 3.6, S.sopa + 4.5], mandando = manda.some(m => t > m && t < m + .7),
    rev = i => sm(seg(t, manda[0] + .25 + i * .22, manda[0] + .7 + i * .22)) * (1 - .35 * sm(seg(t, manda[0] + 1.6, manda[0] + 2.2))), desden = sm(seg(t, manda[1] + .35, manda[1] + .8)), firme = sm(seg(t, manda[2] + .3, manda[2] + .75));
  const dos = cEnc(-60, 600, 6.4, 0, 215, 250, -40), reyC = cuTP('rey', Q.rey[0], Q.rey[1], .78, { y: TH + 7, d: 200, sy: 30 }), pan = x => cEnc(x, 600, 5.2, 0, 205, 220, -40), cerca = cEnc(-32, 600, 8.6, 0, 226, 400, -38);
  const cam = planoTP(t, [[S.A, t2 => camKeys(t2, [[a0, dos], [S.tarde, push(dos, 1.07)]])], [S.tarde, t2 => camKeys(t2, [[S.tarde, reyC], [S.sopa, push(reyC, 1.1)]])],
    [S.sopa, t2 => camKeys(t2, [[S.sopa, pan(84)], [manda[1] - .3, pan(92)], [manda[1] + .6, pan(296)], [S.sopaE + .5, pan(306)]])],
    [S.mejor, t2 => camKeys(t2, [[S.mejor, cerca], [S.despues, push(cerca, 1.1)]])]]);
  camSet({ ...cam, tx: (hsh(k, 3) - .5) * 2.4, ty: cam.ty + (hsh(k, 4) - .5) * 2.4 }); fill('rgb(60,40,26)');
  const dH = 6.5, ry = TH + dH, R0 = [-64 + 22, 36, Q.nina[1] - 4], rp = pone < 1 ? [lerp(R0[0], Q.rey[0], pone), lerp(R0[1], ry, pone) + Math.sin(pone * PI) * 16, lerp(R0[2], Q.rey[1], pone)] : [Q.rey[0], ry + (mandando ? Math.abs(Math.sin(t * 14)) * 1.2 : 0), Q.rey[1]];
  pazSalaRR(t, { dia: 6, tarde: seg(t, S.mejor - .5, S.despues) }, () => {
    /* el banquito y, encima, el trono: un dedal boca abajo */
    put(Q.rey[1] + 34, () => { for (const [dx, dz] of [[-30, -24], [30, -24], [-30, 24], [30, 24]]) box3({ x0: dx - 3, x1: dx + 3, y0: -TH + 4, y1: 0, z0: Q.rey[1] + dz - 3, z1: Q.rey[1] + dz + 3 }, { front: [104, 72, 44], left: [90, 62, 38], right: [90, 62, 38] });
      { const P = poly3([[-40, -.3, Q.rey[1] + 40], [40, -.3, Q.rey[1] + 40], [40, -.3, Q.rey[1] - 30], [-40, -.3, Q.rey[1] - 30]]); if (P) { ctx.fillStyle = 'rgba(60,36,20,.25)'; ctx.fill(P); } }
      box3({ x0: -36, x1: 36, y0: -TH, y1: -TH + 5, z0: Q.rey[1] - 30, z1: Q.rey[1] + 30 }, { front: [136, 98, 62], top: [182, 144, 98], left: [112, 80, 50], right: [112, 80, 50] }); });
    put(Q.rey[1] + .2, () => pazDedalRR(Q.rey[0], TH, Q.rey[1], 2.6));
    put(rp[2] - .1, () => pazReyRR({ happy: true, blink: blinkAt(t, 9), cetro: mandando || (t > S.tarde + 2.2 && t < S.tarde + 3.6) }, rp[0], rp[1], rp[2]));
    /* la niña, con su corona de papel */
    const nf = { corona: true, happy: true, blink: blinkAt(t, 4), talk: false, ...(ninaAnda ? andarTP(t, .16) : {}) }, ny = hop(seg(t, a0 + 1.75, a0 + 2.1), 5) + hop(seg(t, S.cuento + 1.0, S.cuento + 1.3), 4) + (t > manda[0] && t < S.sopaE ? Math.abs(Math.sin(t * 6)) * 1.5 : 0);
    put(Q.nina[1] - .3, () => { pazNinaRR(nf, nx, ny, Q.nina[1], {});
      if (pone < 1) { /* el bracito de lana que lo lleva */ const a = PJ(nx + 12, -(ny + 20), Q.nina[1] - 2), b = PJ(rp[0] - 3, -(rp[1] + 4), rp[2] - 1), s = PS(Q.nina[1]); ctx.strokeStyle = 'rgb(190,146,124)'; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.lineCap = 'butt'; } });
    Q.munecas.forEach((x, i) => put(600 - .2 - i * .01, () => pazMunecaRR(x, 600, i, rev(i))));
    put(Q.gato[1], () => pazGatoRR(Q.gato[0], Q.gato[1], t, desden)); put(Q.sopa[1], () => pazSopaRR(Q.sopa[0], Q.sopa[1], t, firme));
  });
  pazViejoRR(t, 1); }
/* el cajón por dentro (pantalla): la boca por donde entra la luz (abre 0…1), la niña que se asoma, el haz con su polvo y el Rey abajo, mirando arriba.
   luz 0…1: lo que queda de luz; cara 0…1: cuánto se le ve aún la cara; f: su cara */
function pazDentroRR(t, o) { const abre = clamp(o.abre), luz = clamp(o.luz), bx0 = W * .13, bx1 = W * .87, yb = H * .41, bh = lerp(H * .011, H * .33, abre), yt = yb - bh, tiem = (o.golpe ?? 0) * (hsh(Math.floor(t * 40), 2) - .5) * H * .02;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(12,8,5)'; ctx.fillRect(0, 0, W, H); ctx.translate(0, tiem);
  if (luz > .004) { /* por la boca: el techo, el papel pintado y la niña */ ctx.save(); ctx.beginPath(); ctx.rect(bx0, yt, bx1 - bx0, bh); ctx.clip(); const g = ctx.createLinearGradient(0, yb - H * .33, 0, yb); g.addColorStop(0, cssc([250, 232, 190], luz)); g.addColorStop(1, cssc([206, 172, 124], luz)); ctx.fillStyle = g; ctx.fillRect(bx0, yt, bx1 - bx0, bh);
    if (abre > .05) { ctx.fillStyle = `rgba(160,124,84,${.3 * luz})`; for (let x = bx0; x < bx1; x += W * .045) ctx.fillRect(x, yt, W * .016, bh);
      const [id, kk] = pazNinaIdRR(), nf = id === 'pazNina' ? { happy: abre > .3, wide: false, blink: blinkAt(t, 4) } : { happy: abre > .3 }, c = pazSepiaRR(id, nf, .3), cell = Math.max(2, Math.round(H * .44 / c.height)), hh = c.height * cell;
      /* se va agachando para seguir mirando por la rendija hasta el final */ const ojos = hh * .54, cy = Math.max(yb - H * .33 + H * .02 + ojos, (yt + yb) / 2), fy = cy + (hh - ojos), fx = W * .5 + Math.sin(t * 1.3) * W * .004;
      pxBlit(c, fx, fy, cell, {}); ctx.setTransform(1, 0, 0, 1, 0, tiem); }
    ctx.restore(); }
  /* los cantos: el travesaño de la cómoda arriba y el borde del frente del cajón abajo */
  ctx.fillStyle = cssc(mixc([12, 8, 5], [150, 108, 66], luz * .8)); ctx.fillRect(bx0 - W * .02, yt - H * .012, bx1 - bx0 + W * .04, H * .012); ctx.fillStyle = cssc(mixc([12, 8, 5], [196, 150, 96], luz * .9)); ctx.fillRect(bx0 - W * .02, yb, bx1 - bx0 + W * .04, H * .014);
  /* el haz que entra, y el polvo que flota en él */
  if (luz > .01) { const k = luz * (.3 + .7 * Math.sqrt(abre)), g = ctx.createLinearGradient(0, yb, 0, H * .98); g.addColorStop(0, `rgba(255,226,170,${.42 * k})`); g.addColorStop(.5, `rgba(255,220,160,${.13 * k})`); g.addColorStop(1, 'rgba(255,220,160,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(bx0, yb + H * .014); ctx.lineTo(bx1, yb + H * .014); ctx.lineTo(W * 1.04, H); ctx.lineTo(-W * .04, H); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 44; i++) { const u = (hsh(i, 1) + t * (.012 + hsh(i, 2) * .02)) % 1, x = W * (.14 + hsh(i, 3) * .72) + Math.sin(t * .5 + i) * W * .01, y = lerp(yb + H * .03, H * .74, u), tw = .5 + .5 * Math.sin(t * (1 + hsh(i, 4) * 2) + i * 3); ctx.fillStyle = `rgba(255,236,196,${Math.min(1, 1.3 * k * tw * Math.sin(u * PI))})`; const r = Math.max(1.5, H / 400 * (1 + hsh(i, 5))); ctx.fillRect(x, y, r, r); }
    /* el charco de luz en el fondo del cajón, donde está él */ const pg = ctx.createRadialGradient(W / 2, H * .7, 0, W / 2, H * .7, H * .3); pg.addColorStop(0, `rgba(255,220,160,${.3 * k})`); pg.addColorStop(1, 'rgba(255,220,160,0)'); ctx.fillStyle = pg; ctx.save(); ctx.translate(W / 2, H * .7); ctx.scale(1.5, .36); ctx.translate(-W / 2, -H * .7); ctx.fillRect(W / 2 - H * .3, H * .4, H * .6, H * .6); ctx.restore(); }
  /* las paredes y el suelo del cajón, apenas */
  { const k = luz * (.25 + .5 * abre); ctx.strokeStyle = `rgba(150,108,66,${.5 * k})`; ctx.lineWidth = Math.max(1, H / 360); ctx.beginPath(); ctx.moveTo(bx0, yb + H * .014); ctx.lineTo(W * .02, H * .72); ctx.lineTo(W * .98, H * .72); ctx.lineTo(bx1, yb + H * .014); ctx.stroke(); ctx.fillStyle = `rgba(110,76,46,${.35 * k})`; ctx.beginPath(); ctx.moveTo(W * .02, H * .72); ctx.lineTo(W * .98, H * .72); ctx.lineTo(W * 1.1, H); ctx.lineTo(-W * .1, H); ctx.closePath(); ctx.fill(); }
  /* lo que duerme con él en el cajón: la corona de papel, un carrete, una canica */
  { const k = luz * (.18 + .5 * abre), col = (c) => cssc(mixc([20, 13, 8], c, k)), u = H / 100, bx = W * .7, by = H * .715;
    ctx.fillStyle = col([232, 200, 120]); ctx.beginPath(); ctx.moveTo(bx - 9 * u, by); ctx.lineTo(bx - 9 * u, by - 9 * u); ctx.lineTo(bx - 4.5 * u, by - 5 * u); ctx.lineTo(bx, by - 10 * u); ctx.lineTo(bx + 4.5 * u, by - 5 * u); ctx.lineTo(bx + 9 * u, by - 9 * u); ctx.lineTo(bx + 9 * u, by); ctx.closePath(); ctx.fill();
    ctx.fillStyle = col([170, 130, 90]); ctx.fillRect(W * .25 - 4 * u, by - 7 * u, 8 * u, 7 * u); ctx.fillStyle = col([214, 190, 150]); ctx.fillRect(W * .25 - 5 * u, by - 8 * u, 10 * u, 1.6 * u); ctx.fillRect(W * .25 - 5 * u, by - 1.6 * u, 10 * u, 1.6 * u);
    ctx.fillStyle = col([190, 170, 140]); ctx.beginPath(); ctx.arc(W * .35, by - 1.6 * u, 1.6 * u, 0, TAU); ctx.fill(); }
  /* el Rey: su silueta y, encima, lo que la luz todavía enseña (la cara es lo último que se pierde) */
  { const fy = H * .72, hh = H * .255, k = luz * (.55 + .45 * Math.sqrt(abre)), cara = clamp(o.cara ?? k);
    if (ELENCO.rey) { const f = o.f || {}, c0 = pazSepiaRR('rey', f, .1, .1), c1 = pazSepiaRR('rey', f, .34, 1), cell = Math.max(2, Math.round(hh / c1.height)); pxBlit(c0, W / 2, fy, cell, {}); if (k > .01) pxBlit(c1, W / 2, fy, cell, { a: .92 * k });
      if (cara > k + .01) { const h2 = c1.height * cell; ctx.save(); ctx.beginPath(); ctx.rect(0, fy - h2 - tiem, W, h2 * .5); ctx.clip(); pxBlit(c1, W / 2, fy, cell, { a: .8 * (cara - k) }); ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, tiem); } }
    else { nocReyDibRR(W / 2, fy, hh / 15.5, o.f || {}, 1, 1); ctx.fillStyle = `rgba(12,8,5,${1 - Math.max(k, cara * .6)})`; ctx.fillRect(W * .4, fy - hh * 1.05, W * .2, hh * 1.1); }
    ctx.fillStyle = `rgba(0,0,0,${.4 * (1 - k)})`; ctx.beginPath(); ctx.ellipse(W / 2, fy, hh * .34, hh * .05, 0, 0, TAU); ctx.fill(); }
  ctx.restore(); T0(); }
/* SEGUNDO RECUERDO · día siete: la mano pequeña lo guarda en el cajón; el cajón se cierra; la rendija de luz se apaga */
function pazRecuerdo2RR(t, S) { const Q = PAZ_RR, C = Q.comoda, c0 = S.cajon, k = Math.floor(t * 12), dentro = c0 + 1.95;
  if (t < dentro) { const u = sm(seg(t, c0 + .5, c0 + 1.45)), N = [212, 800], R0 = [N[0] + 22, 32, 800], R1 = [C.x0 + 34, 6, C.z0 - 22], rp = [lerp(R0[0], R1[0], u), lerp(R0[1], R1[1], u) + Math.sin(u * PI) * 24, lerp(R0[2], R1[2], u)];
    const cam = camKeys(t, [[c0, cEnc(296, 810, 5.5, 0, 218, 440, -62)], [dentro, push(cEnc(292, 810, 5.5, 0, 218, 440, -62), 1.06)]]); camSet({ ...cam, tx: (hsh(k, 3) - .5) * 2.4, ty: cam.ty + (hsh(k, 4) - .5) * 2.4 }); fill('rgb(60,40,26)');
    pazSalaRR(t, { dia: 7, tarde: 0, comoda: 1 }, () => {
      put(rp[2], () => pazReyRR({ wide: u > .45, sad: u > .8 }, rp[0], rp[1], rp[2]));
      put(N[1] - .3, () => { const ny = hop(seg(t, c0 + 1.5, c0 + 1.8), 4); pazNinaRR({ happy: true, blink: blinkAt(t, 4) }, N[0], ny, N[1], { flip: false });
        if (u < .55) { const a = PJ(N[0] + 12, -(ny + 20), N[1] - 2), b = PJ(rp[0] - 3, -(rp[1] + 5), rp[2] - 1), s = PS(N[1]); ctx.strokeStyle = 'rgb(190,146,124)'; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.lineCap = 'butt'; } });
      /* la cartera del colegio, esperando en el suelo */
      put(760, () => { const p = PJ(120, 0, 760), s = PS(760); ctx.fillStyle = 'rgba(60,36,20,.3)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 17 * s, 3 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(112,76,46)'; ctx.fillRect(p[0] - 14 * s, p[1] - 20 * s, 28 * s, 20 * s); ctx.fillStyle = 'rgb(142,100,62)'; ctx.fillRect(p[0] - 14 * s, p[1] - 20 * s, 28 * s, 9 * s); ctx.fillStyle = 'rgb(206,176,110)'; ctx.fillRect(p[0] - 2 * s, p[1] - 13 * s, 4 * s, 4 * s); ctx.strokeStyle = 'rgb(90,60,36)'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.arc(p[0], p[1] - 20 * s, 6 * s, PI, 0); ctx.stroke(); });
    }); }
  else { const cierra = seg(t, c0 + 2.2, c0 + 2.82), abre = 1 - cierra * cierra, golpe = t > c0 + 2.82 ? clamp(1 - (t - c0 - 2.82) / .3) : 0,
      luz = t < S.olvido ? 1 : lerp(1, .5, sm(seg(t, S.olvido, S.olvido + 2.0))) * (1 - sm(seg(t, S.olvido + 2.0, S.olvido + 3.1))), cara = t < S.olvido ? 1 : 1 - sm(seg(t, S.olvido + 2.9, S.olvido + 3.8));
    pazDentroRR(t, { abre, luz, golpe, cara: Math.max(luz * (.55 + .45 * Math.sqrt(abre)), cara * .5), f: { wide: t < S.guarde + .6, sad: t >= S.guarde + .6 && t < S.olvido + 3.2, blink: t >= S.olvido + 3.2 || blinkAt(t, 9) } }); }
  pazViejoRR(t, 1); }
function scenePazRR(t) { T_TP = t; SOL.on = 0; const S = RRPAZ, P = PAZ_RR, HP = HL.PAZ, m1 = t >= S.flash + .15 && t < S.despues - .2, m2 = t >= S.cajon + .15 && t < S.sesenta - .25;
  if (m1) pazRecuerdo1RR(t, S); else if (m2) pazRecuerdo2RR(t, S);
  else { const baja = t > S.llevenme + 1.5, R = baja ? route(t, [[S.llevenme + 1.5, HP.x, HP.z], [S.llevenme + 1.85, 190, 672], [S.llevenme + 2.55, 345, 672], [S.llevenme + 3.3, 345, 540], [S.END + .5, 230, 520]]) : null, py = baja ? (t < S.llevenme + 1.85 ? lerp(HP.y, 0, seg(t, S.llevenme + 1.5, S.llevenme + 1.85)) + hop(seg(t, S.llevenme + 1.5, S.llevenme + 1.85), 14) : 0) : HP.y,
      px = R ? R.x : HP.x, pz = R ? R.z : HP.z, teje = t < S.nombre - .5;
    const wide = fr(-20, 560, 1.15, -100, 0), paz = cuTP('paz', HP.x, HP.z, .9, { y: HP.y, d: 300, sy: -20 }), pazC = cuTP('paz', HP.x, HP.z, 1.15, { y: HP.y, d: 280, sy: 0 }), ram = cuTP('ramiro', ...P.ramiro, 1.4, { d: 230 }), ros = cuTP('rosa', ...P.rosa, .9, { d: 300, dx: 45 }), lin = cuTP('lina', ...P.lina, 1.0, { d: 240 }), sale = fr(70, 600, 1.35, -90, 0);
    camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(wide, .94)], [S.nombre, wide]])], [S.nombre, paz], [S.siete, t2 => camKeys(t2, [[S.siete, pazC], [S.flash + .15, push(pazC, 1.08)]])], [S.despues - .2, lin], [S.colegio, t2 => camKeys(t2, [[S.colegio, pazC], [S.cajon + .15, push(pazC, 1.1)]])],
      [S.sesenta - .25, ram], [S.quiere, t2 => camKeys(t2, [[S.quiere, paz], [S.quiereE, push(paz, 1.08)]])], [S.acabar, ros], [S.llevenme, paz], [S.llevenme + 1.5, sale]]));
    fill('#2a1a1c');
    drawHotel(t, { outside: [40, 46, 90], full: false, radioOn: false, hour: 10, items: put_ => {
      const pf = { wide: t > S.nombre - .3 && t < S.siete, happy: t > S.siete && t < S.despues, sad: t > S.colegio - .3 && t < S.llevenme, tears: t > S.sesenta - .3 && t < S.acabarE, blink: blinkAt(t, 5), talk: hablaTP('paz', t), ...(R && R.moving ? walk(t, .16) : {}) };
      put_(pz, () => { if (baja) pxShadow('paz', px, pz, py); pxDraw('paz', pf, px, py, pz, { flip: !baja || (R && R.dir < 0) }); posMark('paz', px, py, pz, 87);
        if (!baja) { /* la labor: las agujas se paran cuando oye el nombre */ const s = PS(pz), p = PJ(px + 22, -py - 30, pz - 4), wob = teje ? Math.sin(t * 9) * 2 * s : 0; ctx.strokeStyle = 'rgb(214,170,100)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); ctx.moveTo(p[0] - 8 * s, p[1] + wob); ctx.lineTo(p[0] + 10 * s, p[1] - 6 * s - wob); ctx.moveTo(p[0] - 8 * s, p[1] - 6 * s - wob); ctx.lineTo(p[0] + 10 * s, p[1] + wob); ctx.stroke(); ctx.fillStyle = 'rgb(236,120,168)'; ctx.fillRect(p[0] - 6 * s, p[1] - 3 * s, 12 * s, 6 * s); } });
      /* la foto de 1962, encima del mostrador */
      put_(HL.CTR.z0 - 1.2, () => { const C = HL.CTR, Q = poly3([[52, C.top - .4, C.z0 + 34], [84, C.top - .4, C.z0 + 36], [86, C.top - .4, C.z0 + 12], [54, C.top - .4, C.z0 + 10]]); if (Q) { ctx.fillStyle = 'rgb(244,238,222)'; ctx.fill(Q); } const I = poly3([[56, C.top - .5, C.z0 + 31], [81, C.top - .5, C.z0 + 33], [83, C.top - .5, C.z0 + 15], [58, C.top - .5, C.z0 + 13]]); if (I) { ctx.fillStyle = 'rgb(176,140,96)'; ctx.fill(I); } });
      vecTP(put_, t, 'ramiro', ramTP(t, { ...(t > S.sesenta - .3 && t < S.quiere ? { blink: false } : {}) }), ...P.ramiro, { flip: false, after: () => placaTP(P.ramiro[0] + 4, 20, P.ramiro[1] - 1, 1) });
      vecTP(put_, t, 'rosa', { sad: t > S.colegio && t < S.acabar, happy: false }, ...P.rosa, { flip: false });
      vecTP(put_, t, 'lina', { sad: t > S.colegio && t < S.llevenme, wide: t > S.llevenme + 1.5 }, ...P.lina, { flip: !baja, after: () => nocParaguasRR(P.lina[0], 0, P.lina[1], !baja) });
    } });
    postFx(t, { tone: [255, 226, 206], vig: .58 }); }
  /* los fogonazos que abren y cierran cada recuerdo, y el negro del cajón antes de volver */
  fadeTo('rgb(255,240,212)', Math.max(nocCorteRR(t, S.flash + .15, .32), nocCorteRR(t, S.despues - .2, .32), nocCorteRR(t, S.cajon + .15, .32)));
  if (t > S.sesenta - .25 && t < S.sesenta + .2) fadeTo('#000', 1 - seg(t, S.sesenta - .25, S.sesenta + .2));
  nocFadesRR(t, S, .8, .6); }

/* =====================================================================
   3 · LA TORRE: LAS DOCE... Y NADA
   ===================================================================== */
const TOR_RR = { silla: [-165, 1500], lina: [-380, 600], sev: [-330, 600], pros: [-195, 640], teo: [-60, 590], conde: [380, 930], AGUA: 48, cae: [-20, 830], ram: -60, rey: 200, caj: 262, zc: 870 };
const torERR = () => typeof ESF_RR !== 'undefined' ? ESF_RR : { cx: 0, cy: 330, r: 150, z: 900, cornisa: { y: 150, z0: 840, z1: 900, x0: -320, x1: 320 } };
/* la punta del minutero para el minuto m: [x, altura, z] */
function torPuntaRR(m, r = 135) { if (typeof agujaPuntaRR === 'function') return agujaPuntaRR(m, r); const E = torERR(), a = m / 60 * TAU; return [E.cx + Math.sin(a) * r, E.cy + Math.cos(a) * r, E.z - 6]; }
/* los minutos desde las 17:00 que marca el reloj: 17:05 clavado; con Ramiro colgado, hasta las 23:59 (414 minutos en tres segundos largos); y el último, en `nada` */
function torMinRR(t, S) { const a = seg(t, S.empuja + .55, S.ultimo - .3), u = a * a * (3 - 2 * a); let M = 5 + 414 * u; if (t > S.nada - .2) { const b = seg(t, S.nada - .2, S.nada); M = 419 + b * b; } return M; }
const torVelRR = (t, S) => { const a = seg(t, S.empuja + .55, S.ultimo - .3); return a > 0 && a < 1 ? 414 * 6 * a * (1 - a) / (S.ultimo - .3 - S.empuja - .55) : 0; };
/* la esfera de la torre mientras no exista drawEsferaRR: el paño de piedra, la cornisa, el disco y las dos agujas, en la misma planta */
function torEsferaProvRR(t, o = {}) { const E = torERR(), K = E.cornisa, hh = o.h ?? 5.08, mm = o.m ?? 5; T0();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(8,10,28)'); g.addColorStop(1, 'rgb(44,48,90)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 110; i++) { ctx.fillStyle = `rgba(230,236,255,${.25 + .5 * hsh(i, 4) * (.7 + .3 * Math.sin(t * (1 + hsh(i, 5) * 2) + i))})`; ctx.fillRect(hsh(i, 1) * W, hsh(i, 2) * H, 2, 2); } ctx.restore(); T0();
  { const p = PJ(-900, -900, 4000), s = PS(4000); ctx.fillStyle = 'rgb(236,238,226)'; ctx.beginPath(); ctx.arc(p[0], p[1], 150 * s, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 22; i++) { const x = -3600 + i * 340, top = 500 + hsh(i, 9) * 500, P = poly3([[x, top, 3200], [x + 300, top, 3200], [x + 300, 2600, 3200], [x, 2600, 3200]]); if (P) { ctx.fillStyle = i % 2 ? 'rgb(20,22,42)' : 'rgb(26,28,52)'; ctx.fill(P); } if (hsh(i, 3) < .6) { const q = PJ(x + 100 + hsh(i, 6) * 100, top + 90, 3199), s = PS(3200); ctx.fillStyle = 'rgba(255,206,130,.85)'; ctx.fillRect(q[0], q[1], 26 * s, 36 * s); } }
  { const P = poly3([[K.x0, -1000, E.z], [K.x1, -1000, E.z], [K.x1, 700, E.z], [K.x0, 700, E.z]]); if (P) { ctx.fillStyle = 'rgb(104,100,128)'; ctx.fill(P); } ctx.strokeStyle = 'rgba(40,40,64,.35)'; ctx.lineWidth = Math.max(.6, PS(E.z)); for (let y = -960; y < 700; y += 42) { const a = PJ(K.x0, y, E.z), b = PJ(K.x1, y, E.z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
  { const c = PJ(E.cx, -E.cy, E.z - 1), s = PS(E.z - 1); ctx.fillStyle = 'rgb(44,44,58)'; ctx.beginPath(); ctx.arc(c[0], c[1], (E.r + 10) * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(214,212,204)'; ctx.beginPath(); ctx.arc(c[0], c[1], E.r * s, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgb(44,44,58)'; ctx.lineWidth = 6 * s; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; ctx.beginPath(); ctx.moveTo(c[0] + Math.sin(a) * (E.r - 26) * s, c[1] - Math.cos(a) * (E.r - 26) * s); ctx.lineTo(c[0] + Math.sin(a) * (E.r - 8) * s, c[1] - Math.cos(a) * (E.r - 8) * s); ctx.stroke(); } }
  put(E.z - 3, () => { const c = PJ(E.cx, -E.cy, E.z - 3), s = PS(E.z - 3); ctx.strokeStyle = 'rgb(28,28,38)'; ctx.lineCap = 'round'; const ah = hh / 12 * TAU, am = mm / 60 * TAU; ctx.lineWidth = 16 * s; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.sin(ah) * 90 * s, c[1] - Math.cos(ah) * 90 * s); ctx.stroke();
    ctx.lineWidth = 12 * s; ctx.beginPath(); ctx.moveTo(c[0] - Math.sin(am) * 34 * s, c[1] + Math.cos(am) * 34 * s); ctx.lineTo(c[0] + Math.sin(am) * 135 * s, c[1] - Math.cos(am) * 135 * s); ctx.stroke(); ctx.lineCap = 'butt'; ctx.fillStyle = 'rgb(28,28,38)'; ctx.beginPath(); ctx.arc(c[0], c[1], 12 * s, 0, TAU); ctx.fill(); });
  put(K.z1 + .5, () => box3({ x0: K.x0 - 14, x1: K.x1 + 14, y0: -K.y, y1: -K.y + 22, z0: K.z0, z1: K.z1 }, { front: [128, 124, 150], top: [150, 146, 172], bottom: [70, 68, 92], left: [110, 106, 130], right: [110, 106, 130] }));
  if (o.items) o.items(put, t); flush(); if (o.fx) o.fx(t); }
/* Ramiro colgado de un punto (P = [x, altura, z]): el sprite pivota en la copa del sombrero; dos alitas suben hasta el agarre */
function torColgadoRR(f, P, rot = 0, o = {}) { if (P[2] - CAM.z < 15) return; const c = elencoCanvas('ramiro', f), cell = pxCell('ramiro', P[2]), [hx, hy] = pxFoot(P[0], P[1], P[2]), cx = (c.foot ?? c.width / 2) + .5, top = cajaTP(c).top;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(hx), Math.round(hy)); ctx.rotate(rot); if (o.flip) ctx.scale(-1, 1);
  if (o.alas !== false) { ctx.strokeStyle = 'rgb(196,164,112)'; ctx.lineWidth = Math.max(2, cell * 1.6); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-cell * 1.5, 0); ctx.lineTo(-cell * 4, cell * 9); ctx.moveTo(cell * 1.5, 0); ctx.lineTo(cell * 3, cell * 9); ctx.stroke(); }
  ctx.drawImage(c, -cx * cell, -(top - 2) * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); }
/* la cajonera del Rey mientras no exista cajoneraRR (en y 0: quien la llama sube la cámara) */
function torCajProvRR(x, z, ab) { box3({ x0: x - 22, x1: x + 22, y0: -132, y1: 0, z0: z - 30, z1: z + 30 }, { front: [150, 154, 160], top: [176, 180, 186], left: [120, 124, 130], right: [120, 124, 130] });
  for (let i = 0; i < 4; i++) { const y0 = -130 + i * 32, zf = z - 30 - (i === 0 ? ab * 34 : 0) - .5; if (i === 0 && ab > .02) box3({ x0: x - 20, x1: x + 20, y0, y1: y0 + 30, z0: zf, z1: z - 30 }, { top: [60, 62, 70], left: [130, 134, 140], right: [130, 134, 140] });
    const P = poly3([[x - 20, y0, zf], [x + 20, y0, zf], [x + 20, y0 + 30, zf], [x - 20, y0 + 30, zf]]); if (P) { ctx.fillStyle = 'rgb(164,168,174)'; ctx.fill(P); ctx.strokeStyle = 'rgb(90,94,100)'; ctx.lineWidth = Math.max(.6, PS(zf)); ctx.stroke(P); }
    const p = PJ(x, y0 + 12, zf - .5), s = PS(zf); ctx.fillStyle = 'rgb(244,240,226)'; ctx.fillRect(p[0] - 7 * s, p[1] - 5 * s, 14 * s, 9 * s); if (i === 0) { ctx.fillStyle = 'rgb(40,40,50)'; ctx.font = `700 ${8 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('B', p[0], p[1]); } ctx.fillStyle = 'rgb(90,94,100)'; ctx.fillRect(p[0] - 8 * s, p[1] + 8 * s, 16 * s, 3 * s); } }
/* el badajo mientras no exista badajoRR: una maza de hierro de 60 cm con su anilla */
function torBadajoRR(x, y, z, k = 1, rot = 0) { if (typeof badajoRR === 'function') return badajoRR(x, y, z, k, rot); const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.strokeStyle = 'rgb(52,50,60)'; ctx.lineWidth = 5 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -46 * s); ctx.stroke(); ctx.fillStyle = 'rgb(52,50,60)'; ctx.beginPath(); ctx.ellipse(0, -2 * s, 9 * s, 11 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(90,88,100)'; ctx.lineWidth = 2.4 * s; ctx.beginPath(); ctx.arc(0, -52 * s, 6 * s, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgba(200,206,230,.5)'; ctx.fillRect(-5 * s, -8 * s, 2.4 * s, 9 * s); ctx.restore(); }
/* el ¡SPLASH! en la fuente: la columna, la corona de gotas y los anillos (0,9 s desde t0) */
function torSplashRR(t, t0, x, y, z) { const a = t - t0; if (a < 0 || a > .9 || z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z), u = a / .9; ctx.save();
  ctx.fillStyle = `rgba(236,248,255,${.85 * (1 - u)})`; const hc = Math.sin(Math.min(1, u * 1.6) * PI) * 130; ctx.beginPath(); ctx.ellipse(p[0], p[1] - hc * .5 * s, (16 + u * 26) * s, Math.max(1, hc * .55 * s), 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 18; i++) { const an = i / 18 * TAU + hsh(i, 3), v = 160 + hsh(i, 4) * 170, dx = Math.cos(an) * v * a * .7, dy = v * a * 1.6 - 520 * a * a, q = PJ(x + dx, -(y + Math.max(0, dy)), z + Math.sin(an) * 40 * a); ctx.fillStyle = `rgba(226,244,255,${.9 * (1 - u)})`; ctx.beginPath(); ctx.arc(q[0], q[1], (3 + hsh(i, 5) * 5) * s, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = `rgba(236,248,255,${.8 * (1 - u)})`; ctx.lineWidth = Math.max(1, 3 * s); for (let i = 0; i < 2; i++) { const r = (20 + (u + i * .2) * 150) * s; ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * .32, 0, 0, TAU); ctx.stroke(); } ctx.restore(); }
/* ABAJO: la plaza de noche. La silla piafa en la puerta; Lina la provoca; la persecución; Severino; la coz; la caída y el ¡glup! */
function torAbajoRR(t, S) { const Q = TOR_RR, A = Q.AGUA, tS = S.glup - .35, tC = S.cae + .62;
  /* Ramiro trepa por la pilastra y, desde la cornisa, por la esquinera de la torre */
  const sb = seg(t, S.sube - .4, S.esfera), ry = 1480 * sb + (sb > 0 && sb < 1 ? Math.abs(Math.sin(t * 9)) * 5 : 0), rx = ry < 1300 ? 255 : lerp(255, 196, clamp((ry - 1300) / 40));
  /* la silla y Lina */
  const Rs = route(t, [[S.persigue + .1, Q.silla[0], Q.silla[1]], [S.persigue + .55, -400, 1160], [S.persigue + 1.0, -430, 680], [S.persigue + 1.4, -720, 420], [S.esfera, -2350, 390]]),
    Rl = route(t, [[S.persigue + .25, Q.lina[0], Q.lina[1]], [S.persigue + .7, -700, 410], [S.esfera, -2600, 380]]), vuelve = seg(t, S.cae - .5, tC - .12), caeU = seg(t, S.cae + 1.55, tS), enAgua = t >= tS;
  let sx = Rs.x, sz = Rs.z, so;
  if (t < S.persigue + .1) so = { dir: t > S.coja + 1.2 ? -1 : 0, pisoton: t < S.coja + 1.2 ? Math.max(0, Math.sin(t * 5.2)) : 0, encabrita: hop(seg(t, S.coja + 1.5, S.cojaE + .5), 1), paso: 0 };
  else if (t < S.cae - .5) so = { dir: -1, galope: 1, paso: (t - S.persigue) * 9 };
  else { sx = lerp(-1150, -150, eio(vuelve)); sz = 1640; so = { dir: 1, galope: vuelve < 1 ? 1 : 0, paso: (t - S.cae) * 9, coz: hop(seg(t, tC - .12, tC + .3), 1), pisoton: t > tC + .5 ? Math.max(0, Math.sin(t * 4)) * .6 : 0 }; }
  const temb = t > tC && t < tC + .7 ? 1 - (t - tC) / .7 : 0;
  /* los planos */
  const pta = cEnc(0, 1500, .8, -300, 0, 150, -300), torre = cEnc(0, 1800, .46, -1560, -120, 150, -300), trepa = t2 => { const s2 = seg(t2, S.sube - .4, S.esfera), y2 = 1480 * s2; return cEnc(255, 1796, 4.2, -(y2 + 30), 30, 1376, -(y2 + 40)); },
    lin = cuTP('lina', ...Q.lina, .78, { d: 320, dx: 70 }), corre = x => cEnc(x, 420, 1.9, -60, 110, -60, -100), cxC = lerp(-330, (Rl.x + Math.min(Rs.x, Rl.x + 760)) / 2, sm(seg(t, S.persigue + .3, S.persigue + 1.3))), grupo = cEnc(-205, 610, 2.3, -52, 50, 220, -92), sev = cuTP('severino', ...Q.sev, .9, { d: 300 }), coz = cEnc(-150, 1640, 1.5, -110, 80, 700, -200),
    sigue = t2 => { const u = seg(t2, S.cae + 1.55, tS), y = lerp(1560, A, u * u), z = lerp(1780, Q.cae[1], u); return cEnc(lerp(0, Q.cae[0], u), z, lerp(1.7, 2.1, u), -(y + 10), lerp(-140, 120, u), 100, -lerp(700, 170, u)); }, fuente = cEnc(-20, 850, 2.4, -62, 20, 652, -150), conde = cuTP('conde', ...Q.conde, .78, { d: 330 }), fin = cEnc(150, 900, 1.2, -84, 40, 240, -160);
  let cam = planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, pta], [S.sube, pta], [S.sube + 1.9, torre]])], [S.sube + 1.9, trepa], [S.coja, lin], [S.persigue, corre(cxC)],
    [S.nofe, grupo], [S.nofe + 1.9, sev], [S.cae, coz], [S.cae + 1.55, sigue], [tS, fuente], [S.hunde, conde], [S.hundeE + .15, t2 => camKeys(t2, [[S.hundeE + .15, fin], [S.END, push(fin, 1.05)]])]]);
  if (temb > 0) cam = shake(cam, t, temb * 2.2); if (t > tS && t < tS + .3) cam = shake(cam, t, 1 - (t - tS) / .3);
  camSet(cam); fill('#000');
  /* de noche el velo azul apaga a los personajes: los que importan se repasan después, a media luz (como bajo una farola) */
  const luces = [], vec = (put_, id, f, x, z, o = {}) => { const ff = { blink: blinkAt(t, x * .013 + z * .007), talk: hablaTP(id, t), ...f }; actor(put_, id, ff, x, o.y ?? 0, z, o); luces.push(() => pxDraw(id, ff, x, o.y ?? 0, z, { flip: o.flip, a: o.luz ?? .5 })); };
  plazaRR(t, { dia: 'noche', night: .78, silla: null, lit: .5, ...(t >= S.nada ? { parado: false, hour: 24 - t / 3600 } : {}), items: put_ => {
    nocSillaRR(put_, t, sx, 0, sz, so);
    /* el agua de la fuente lleva gas desde Nochevieja */
    put_(PZ.FU.z - 1.2, () => { if (typeof aguaConGasCB === 'function') aguaConGasCB(t, -170, 170, 830, 1170, A, enAgua ? 1 : .35, { n: 80, h: enAgua ? 34 : 18 }); });
    /* Lina, junto a la mesa del roscón */
    if (t < S.esfera) { const corre2 = t > S.persigue + .25, lf = { angry: t > S.coja && t < S.persigue, wide: corre2, ...(corre2 ? andarTP(t, .1) : {}) }; vec(put_, 'lina', lf, Rl.x, Rl.z, { flip: corre2, after: () => nocParaguasRR(Rl.x, 0, Rl.z, corre2, !corre2 && t > S.coja + .2 && t < S.cojaE ? -1.2 : 0) }); }
    /* Ramiro: trepando, cayendo o hundiéndose */
    if (t < S.esfera) { const rf = ramTP(t, sb > 0 ? waddle(t, .12) : {}); if (sb <= 0) vec(put_, 'ramiro', rf, rx, 1796, { flip: false }); else { const P = [rx + Math.sin(t * 9) * 3, ry + 54, 1796], rot = .3 + Math.sin(t * 9) * .1; put_(1795.7, () => { torColgadoRR(rf, P, rot, { alas: false, flip: true }); posMark('ramiro', rx, ry, 1796, 46); }); luces.push(() => torColgadoRR(rf, P, rot, { alas: false, flip: true, a: .5 })); } }
    else if (t >= S.cae + 1.55 && !enAgua) { const u = caeU, x = lerp(0, Q.cae[0], u), y = lerp(1560, A, u * u), z = lerp(1780, Q.cae[1], u); const rf = ramTP(t, { nohat: true, quack: true, blink: false }), rot = u * TAU * 2.4, cae = a => { const c = elencoCanvas('ramiro', rf), cell = pxCell('ramiro', z), [fx, fy] = pxFoot(x, y + 23, z); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = a; ctx.translate(Math.round(fx), Math.round(fy)); ctx.rotate(rot); ctx.drawImage(c, -c.width * cell / 2, -c.height * cell / 2, c.width * cell, c.height * cell); ctx.restore(); T0(); };
      put_(z - .3, () => { const p = PJ(x, -(y + 23), z), s = PS(z); ctx.strokeStyle = 'rgba(236,244,255,.5)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); for (let i = 0; i < 7; i++) { const dx = (hsh(i, 31) - .5) * 90 * s, l = (60 + hsh(i, 32) * 120) * s, oy = ((t * 6 + hsh(i, 33)) % 1) * 60 * s; ctx.moveTo(p[0] + dx, p[1] - 30 * s - oy); ctx.lineTo(p[0] + dx, p[1] - 30 * s - oy - l); } ctx.stroke(); cae(1); posMark('ramiro', x, y, z, 46); fedoraCB(x + 30 + u * 30, y + 100 + (1 - u) * 80, z, -u * 5, 1); }); luces.push(() => cae(.55)); }
    else if (enAgua) { const [x, z] = Q.cae, hund = sm(seg(t, S.glup, S.glup + 1.1)), y = t < tS + .3 ? lerp(-30, A - 8, sm(seg(t, tS + .05, tS + .3))) : lerp(A - 8 + Math.sin(t * 9) * 2, -46, hund), rf = ramTP(t, { nohat: true, quack: t < S.glup && Math.floor(t * 8) % 2 === 0, blink: false });
      if (hund < 1) luces.push(() => clipAguaCB('ramiro', rf, x, y, z, A, { flip: false, a: .5 }));
      put_(z - .3, () => { if (hund < 1) clipAguaCB('ramiro', rf, x, y, z, A, { flip: false }); posMark('ramiro', x, A, z, 46); if (t < S.glup) empapadoPQ('ramiro', rf, x, y, z, t); torSplashRR(t, tS, x, A, z); glupCB(t, S.glup, x, A, z); if (t > S.glup + 1.0) glupCB(t, S.glup + 1.0, x, A, z);
        /* el sombrero, que flota: llega un poco después y se queda */ const fu = seg(t, tS, tS + .7), fy = lerp(150, A + 3, fu * fu) + (fu >= 1 ? Math.sin(t * 2.2) * 1.2 : 0); fedoraCB(x + 44, fy, z - 4, fu < 1 ? -fu * 4 : Math.sin(t * 1.4) * .1, 1); }); }
    /* los de abajo, mirando arriba */
    if (t >= S.nofe - .5) { vec(put_, 'severino', { sad: true }, ...Q.sev, { flip: false }); vec(put_, 'prospero', { sad: true, wide: t > S.cae }, ...Q.pros, { flip: false }); vec(put_, 'teo', { sad: t < S.cae, wide: t > S.cae }, ...Q.teo, { flip: true }); }
    vec(put_, 'conde', { bares: 12, fizz: 1, ph: Math.floor(t * 5) % 4, wide: t > tS && t < S.hunde, talk: hablaTP('conde', t) }, ...Q.conde, { flip: true });
    /* la coz contra la torre */
    if (t > tC && t < tC + .3) put_(1600, () => chispaGolpe(t, tC, -78, 66, 1650));
    if (typeof sillaPolvoRR === 'function' && t > tC) put_(1630, () => sillaPolvoRR(t, tC, -110, 1640, 1.4));
  } });
  for (const f of luces) f();
  if (t > tC && t < tC + .9) onomaGO(t, tC, '¡CROC!', .62, .3, '255,230,150');
  if (t > tS) onomaGO(t, tS + .02, '¡SPLASH!', .5, .26, '150,220,255'); if (t > S.glup + .25) onomaGO(t, S.glup + .25, '¡GLUP!', .5, .3, '150,220,255');
  postFx(t, { tone: [206, 212, 255], vig: .6 }); }
/* ARRIBA: la esfera del reloj. Ramiro llega a la cornisa, se cuelga del minutero y lo lleva a las doce. Silencio. El Rey y su cajonera */
function torArribaRR(t, S) { const E = torERR(), Q = TOR_RR, CY = E.cornisa.y, zc = Q.zc, M = torMinRR(t, S), m = M % 60, h = (5 + M / 60) % 12, vel = torVelRR(t, S), tC = S.cae + .62, suelta = S.cae + .95, enMisa = t >= S.misa && t < S.misa + 2.4;
  const sale = sm(seg(t, S.esto - .5, S.esto - .1)), kx = lerp(Q.caj - 6, Q.rey, sale), kz = lerp(zc + 24, zc, sale), ab = sm(seg(t, S.badajo + .2, S.badajo + .85)), temb = t > tC && t < tC + .8 ? 1 - (t - tC) / .8 : 0;
  /* los planos */
  const general = cEnc(0, E.z, 1.85, -(E.cy - 10), 0, E.z - 700, -(E.cy - 40)), llega = cEnc(-50, zc, 1.9, -(CY + 120), 0, zc - 620, -(CY + 70)), ramC = cuTP('ramiro', Q.ram, zc, 1.0, { y: CY, d: 230 }), arribaC = cEnc(0, E.z, 2.3, -(E.cy + 76), 0, E.z - 560, -(E.cy + 60)),
    reyC = cuTP('rey', Q.rey, zc, .8, { y: CY, d: 170 }), archivo = cEnc(Q.caj - 30, zc, 3.7, -CY, 440, zc - 420, -(CY + 60)), generalM = cEnc(-80, E.z, 1.85, -CY, 212, E.z - 700, -(E.cy - 40)), cerca = cEnc(0, E.z, 2.0, -(E.cy - 10), 0, E.z - 700, -(E.cy - 40));
  let cam = planoTP(t, [[S.esfera, t2 => camKeys(t2, [[S.esfera, llega], [S.cuac, push(llega, 1.05)]])], [S.cuac, ramC], [S.empuja, general], [S.ultimo - .3, arribaC], [S.nada + .9, t2 => camKeys(t2, [[S.nada + .9, general], [S.esto, push(general, 1.06)]])],
    [S.esto, reyC], [S.badajo, archivo], [S.badajo + 2.1, push(reyC, 1.1)], [S.misa, generalM], [S.misa + 2.4, reyC], [S.baje, push(reyC, 1.12)], [S.cae, cerca]]);
  if (temb > 0) cam = shake(cam, t, temb * 2.6); if (t > S.nada && t < S.nada + .18) cam = shake(cam, t, .5);
  camSet(cam); fill('#0a0c1a');
  /* Ramiro: sube a la cornisa, anda hasta debajo de las agujas, salta al minutero, da vueltas con él, se queda colgado a las doce y, con la coz, se suelta */
  const sube = seg(t, S.esfera + .2, S.esfera + 1.2), anda = seg(t, S.esfera + 1.3, S.esfera + 2.5), salta = seg(t, S.empuja + .1, S.empuja + .55), P5 = torPuntaRR(5), tip = torPuntaRR(m);
  const items = (put_, tt) => {
    /* la cajonera del Rey, con la letra B: el cajón de arriba se abre y enseña el badajo */
    put_(zc - 31, () => { const cy = CAM.y; CAM.y = cy + CY; try { if (typeof cajoneraRR === 'function') cajoneraRR(Q.caj, zc, { letra: 'B', abierto: ab }); else torCajProvRR(Q.caj, zc, ab); } finally { CAM.y = cy; }
      if (ab > .03) { const yb = CY + 122, zf = zc - 30 - ab * 30, e = PJ(Q.caj, -yb, zf); ctx.save(); ctx.beginPath(); ctx.rect(-SW, -2000, SW * 2, e[1] + 2000); ctx.clip(); torBadajoRR(Q.caj + 2, yb - 16 + ab * 6, zf + 12, .9, .5); ctx.restore();
        if (t > S.badajo + .85 && t < S.badajo + 1.6) { const u = seg(t, S.badajo + .85, S.badajo + 1.6), q = PJ(Q.caj + 22, -(yb + 34), zf), s = PS(zf), r = Math.sin(u * PI) * 16 * s; ctx.fillStyle = `rgba(255,250,220,${Math.sin(u * PI)})`; ctx.fillRect(q[0] - r, q[1] - s, 2 * r, 2 * s); ctx.fillRect(q[0] - s, q[1] - r, 2 * s, 2 * r); } } });
    if (sale > 0) nocReyRR(put_, t, { happy: (t >= S.esto && t < S.baje) || t > tC, angry: t >= S.baje - .2 && t < tC, cetro: (t > S.esto + .5 && t < S.estoE) || (t > S.badajo + 2.1 && t < S.badajoE) || (t >= S.baje && t < S.cae + .4) }, kx, CY, kz, { flip: true });
    const rfB = ramTP(t, {});
    if (t < S.empuja + .1) { const x = lerp(-236, Q.ram, sm(anda)), y = CY - 62 * (1 - sm(sube)), rf = ramTP(t, anda > 0 && anda < 1 ? waddle(t) : {});
      if (sube < 1) put_(E.cornisa.z1 + 2, () => { pxDraw('ramiro', rf, x, y, zc + 20, {}); posMark('ramiro', x, y, zc, 46); }); else vecTP(put_, t, 'ramiro', rf, x, zc, { y, flip: false, shadow: false }); }
    else if (salta < 1) { const x = lerp(Q.ram, P5[0], salta), y = lerp(CY, P5[1] - 46, salta) + hop(salta, 40); vecTP(put_, t, 'ramiro', ramTP(t, { step: Math.floor(t * 14) % 2 }), x, zc - 4, { y, flip: false, shadow: false }); }
    else if (t < suelta) { /* colgado: a poca velocidad cuelga a plomo y se balancea; deprisa, la aguja lo lleva de bandera */ const k = clamp(vel / 110), am = m / 60 * TAU, dx = (1 - k) * 0 + k * Math.sin(am), dy = (1 - k) + k * -Math.cos(am) + .001,
        emp = t > S.ultimo - .3 && t < S.nada ? Math.sin((t - S.ultimo) * 7) * (.25 + .4 * seg(t, S.ultimo, S.nada)) : 0, rot = Math.atan2(-dx, dy) + emp + (k < .05 ? Math.sin(t * 2.3) * .05 : 0) + temb * Math.sin(t * 50) * .25;
      put_(tip[2] - 2, () => { torColgadoRR(ramTP(t, { blink: t > S.nada + .1 && t < S.nada + .3 }), tip, rot, {}); posMark('ramiro', tip[0], tip[1] - 50, tip[2], 46);
        if (t > S.nada + 1.2 && t < S.esto - .3) signoTP('ramiro', rfB, tip[0], tip[1] - 52, tip[2], '?', pulsoTP(t, S.nada + 1.2, S.esto - .3, .2, .2)); });
      /* la estela de la punta cuando va deprisa */
      if (vel > 50) put_(tip[2] - 1, () => { ctx.strokeStyle = `rgba(255,244,210,${clamp(vel / 260) * .5})`; ctx.lineWidth = Math.max(1, 5 * PS(tip[2])); ctx.lineCap = 'round'; ctx.beginPath(); const n = Math.min(26, vel / 9); for (let i = 0; i <= 10; i++) { const q = torPuntaRR(m - i / 10 * n), p = PJ(q[0], -q[1], q[2]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); ctx.lineCap = 'butt'; }); }
    else { /* se suelta: un instante en el aire, y abajo */ const a = t - suelta, T12 = torPuntaRR(0), y = T12[1] - 46 - (a < .25 ? -Math.sin(a / .25 * PI) * 8 : 3000 * (a - .25) * (a - .25)); vecTP(put_, t, 'ramiro', ramTP(t, { step: Math.floor(t * 16) % 2, quack: true, blink: false }), T12[0], zc - 6, { y, flip: false, shadow: false, after: () => { if (a < .28) signoTP('ramiro', rfB, T12[0], y, zc - 6, '!', 1); } }); }
  };
  const o = { h, m, vertigo: sm(seg(t, suelta - .1, suelta + .35)) * .8, items };
  if (typeof drawEsferaRR === 'function') drawEsferaRR(t, o); else torEsferaProvRR(t, o);
  if (enMisa) POS.rey = 0;   /* en el general, la caja abajo: arriba taparía a Ramiro colgado de las doce */
  /* tono casi neutro: la esfera va pintada cálida y la noche ya está horneada en el decorado */
  postFx(t, { tone: [240, 236, 246], vig: .6 }); }
function sceneTorreRR(t) { T_TP = t; SOL.on = 0; const S = RRTOR, arriba = (t >= S.esfera && t < S.nofe) || (t >= S.baje && t < S.cae) || (t >= S.cae + .98 && t < S.cae + 1.55);
  if (arriba) torArribaRR(t, S); else torAbajoRR(t, S);
  nocFadesRR(t, S, .8, .6); }
