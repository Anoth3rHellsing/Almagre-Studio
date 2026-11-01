/* =====================================================================
   ¡PROTESTO! · ACTO II · LA PRIMERA SESIÓN (lunes 9): se abre la sesión, la primera protesta de Teo, el investigador Botones,
   la becaria Lina y se suspende
   ===================================================================== */
/* el mazo de la jueza en un instante: 'arriba' justo antes, 'abajo' en el golpe */
const mazoEnPR = (t, m, pre = .45, post = .7) => win(t, m - pre, m) ? 'arriba' : win(t, m, m + post) ? 'abajo' : undefined;
function sceneSesionPR(t) { T_TP = t; SOL.on = 1; const S = QSE1;
  const gen = CAMS_PR.general(), jz = CAMS_PR.jueza(), sev = CAMS_PR.severino(), fis = CAMS_PR.fiscal(), gal = CAMS_PR.galeria(), def = CAMS_PR.defensa();
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, push(gen, .92)], [S.abre, gen]])], [S.abre, jz], [S.A + 8.3, sev], [S.acusa, fis], [S.traicion, gen], [S.traicion + 2.4, def], [S.quien, fis], [S.pato - .8, gal], [S.pato + 1.4, jz], [S.pato + 2.8, sev]]));
  fill('#000');
  if (win(t, S.pato - .8, S.pato + 1.4)) drawGaleriaPR(t, { hour: 10, items: put_ => publicoGalPR(put_, t, { hortensia: { talk: hablaTP('hortensia', t) }, ramiro: { blink: true } }) });
  else drawSalaPR(t, { hour: 10, espaldas: true, items: put_ => {
    fielDibPR(put_, t, { mazo: mazoEnPR(t, S.abre), serio: win(t, S.traicion, S.pato), wide: win(t, S.pato + 1.4, S.pato + 2.8) });
    severinoDibPR(put_, t, { card: true }); caudalDibPR(put_, t);
    trizasDibPR(put_, t, { smug: win(t, S.quien, S.pato), señala: win(t, S.traicion, S.traicion + 2) });
    defensaDibPR(put_, t, { sad: win(t, S.traicion, S.END) }, { worry: win(t, S.traicion, S.END) });
  } });
  if (win(t, S.traicion, S.traicion + 2.4)) fielInsertoPR(t, pulsoTP(t, S.traicion, S.traicion + 2.4, .3, .3));
  postFx(t, { tone: [255, 244, 228], vig: .5 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .8));
}
/* ---------- la primera protesta: Teo se levanta, el bocadillo pequeño se desinfla ---------- */
function sceneProtestaTeoPR(t) { T_TP = t; SOL.on = 1; const S = QPT1, sube = win(t, S.protesto - .2, S.denegada + .8) ? 14 : 0;
  const teo = CAMS_PR.teo(), jz = CAMS_PR.jueza(), def = CAMS_PR.defensa();
  camSet(planoTP(t, [[S.A, t2 => camKeys(t2, [[S.A, teo], [S.protesto + .3, push(teo, 1.12)]])], [S.protesto + 1.3, jz], [S.espina, teo], [S.denegada, jz], [S.denegada + 1.4, def]]));
  fill('#000');
  drawSalaPR(t, { hour: 10, items: put_ => {
    fielDibPR(put_, t, { mazo: mazoEnPR(t, S.denegada), serio: true }); severinoDibPR(put_, t, { card: true }); caudalDibPR(put_, t); trizasDibPR(put_, t, { smug: t > S.espina });
    defensaDibPR(put_, t, { wide: win(t, S.protesto, S.espina), sad: t > S.espina, blush: t > S.denegada }, { worry: t > S.protesto, ...(t > S.denegada + 1.4 ? { arms: 'point' } : {}) }, { teoY: sube });
  } });
  if (win(t, S.protesto - .1, S.protesto + 1.3)) lineasPR(t, .45 * pulsoTP(t, S.protesto, S.protesto + 1.3, .1, .3), '255,240,200');
  postFx(t, { tone: [255, 244, 228], vig: .5 });
}
/* ---------- el investigador: Botones, planta por planta ---------- */
/* las viñetas de lo que cuenta (arriba a la derecha): 1 la presa rota, 2 la lluvia, 3 la gota, 4 el Grifo, 5 medianoche, 6 la rueda */
function vinetaPR(t, n, a, mal = false) { if (a < .01) return; const k = insK(), w = 300 * k, h = 200 * k, x = W - w - 40 * k, y = 40 * k, g = ctx; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a;
  g.fillStyle = 'rgb(250,246,232)'; g.fillRect(x, y, w, h); g.lineWidth = 5 * k; g.strokeStyle = 'rgb(20,16,18)'; g.strokeRect(x, y, w, h); g.beginPath(); g.rect(x, y, w, h); g.clip(); const cx = x + w / 2, cy = y + h / 2;
  if (n === 1) { g.fillStyle = 'rgb(140,190,230)'; g.fillRect(x, y, w, h); g.fillStyle = 'rgb(150,150,156)'; g.fillRect(cx - 120 * k, cy - 50 * k, 240 * k, 120 * k); g.fillStyle = 'rgb(60,120,200)'; for (let i = 0; i < 6; i++) g.fillRect(cx - 60 * k + i * 22 * k, cy + 10 * k + Math.sin(t * 8 + i) * 4 * k, 12 * k, 80 * k); g.strokeStyle = 'rgb(40,40,46)'; g.lineWidth = 3 * k; g.beginPath(); g.moveTo(cx - 20 * k, cy - 50 * k); g.lineTo(cx, cy - 10 * k); g.lineTo(cx - 14 * k, cy + 20 * k); g.stroke(); }
  if (n === 2) { g.fillStyle = 'rgb(90,100,120)'; g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(200,220,255,.8)'; g.lineWidth = 2 * k; for (let i = 0; i < 40; i++) { const xx = x + hsh(i, 1) * w, yy = y + ((hsh(i, 2) * h + t * 300 * k) % h); g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx - 6 * k, yy + 18 * k); g.stroke(); } }
  if (n === -1) { g.fillStyle = 'rgb(40,36,40)'; g.fillRect(x, y, w, h); g.fillStyle = 'rgb(255,200,80)'; g.font = `${90 * k}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('-1', cx, cy); }
  if (n === 3) { g.fillStyle = 'rgb(236,226,196)'; g.fillRect(x, y, w, h); for (let i = 0; i < 4; i++) { papelPR(g, x + 60 * k + i * 60 * k, cy, 70 * k, 100 * k, (i - 1.5) * .1); gotaSelloPR(g, 0, -20 * k, k * .8); g.restore(); } }
  if (n === 4) { g.fillStyle = 'rgb(60,56,70)'; g.fillRect(x, y, w, h); g.restore(); spriteEnPantallaPR('grifo', { drip: true }, cx, y + h - 6 * k, Math.max(1, Math.round(1.6 * k))); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); }
  if (n === 5) { g.fillStyle = 'rgb(24,26,44)'; g.fillRect(x, y, w, h); g.fillStyle = 'rgb(246,240,224)'; g.beginPath(); g.arc(cx, cy, 60 * k, 0, TAU); g.fill(); g.strokeStyle = 'rgb(30,26,30)'; g.lineWidth = 6 * k; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, cy - 46 * k); g.moveTo(cx, cy); g.lineTo(cx + 2 * k, cy - 30 * k); g.stroke(); }
  if (n === 6) { g.fillStyle = 'rgb(140,170,200)'; g.fillRect(x, y, w, h); g.save(); g.translate(cx, cy); g.rotate(t * 1.5); g.strokeStyle = 'rgb(60,60,66)'; g.lineWidth = 10 * k; g.beginPath(); g.arc(0, 0, 70 * k, 0, TAU); g.stroke(); for (let i = 0; i < 4; i++) { g.rotate(PI / 4); g.beginPath(); g.moveTo(-70 * k, 0); g.lineTo(70 * k, 0); g.stroke(); } g.restore(); }
  if (mal) { g.strokeStyle = 'rgb(200,30,30)'; g.lineWidth = 10 * k; g.beginPath(); g.moveTo(x + 20 * k, y + 20 * k); g.lineTo(x + w - 20 * k, y + h - 20 * k); g.moveTo(x + w - 20 * k, y + 20 * k); g.lineTo(x + 20 * k, y + h - 20 * k); g.stroke(); }
  g.restore(); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.fillStyle = 'rgb(255,214,60)'; g.strokeStyle = 'rgb(20,16,18)'; g.lineWidth = 6 * k; g.font = `${44 * k}px "Bebas Neue", sans-serif`; g.textAlign = 'left'; g.textBaseline = 'top';
  const lab = 'PLANTA ' + n; g.strokeText(lab, x + 10 * k, y + h + 6 * k); g.fillText(lab, x + 10 * k, y + h + 6 * k); g.restore(); T0(); }
function sceneBotonesPR(t) { T_TP = t; SOL.on = 1; const S = QBOT, sube = seg(t, S.A + .6, S.sube), bX = lerp(-300, SP.TESTIGO.x, sube), bZ = lerp(700, SP.TESTIGO.z, sube), baja = seg(t, S.baja, S.caja - .2),
    tri = seg(t, S.turno + .4, S.pulsa), trX = lerp(SP.TRI.x, 150, tri), trZ = lerp(SP.TRI.z, 900, tri), vuelve = seg(t, S.sinmas + .6, S.sinmas + 2);
  const val = CAMS_PR.valeria(), bot = CAMS_PR.testigo('botones', .72), botCU = CAMS_PR.testigo('botones', .95), gen = CAMS_PR.general(), jz = CAMS_PR.jueza(), fis = CAMS_PR.fiscal(), def = CAMS_PR.defensa(),
    dos = cEnc(70, 920, 1.6, -100, 50, 420, -140), cau = cEnc(560, 1060, 1.7, -100, 50, 560, -140);
  camSet(planoTP(t, [[S.A, val], [S.A + 2, t2 => camKeys(t2, [[S.A + 2, gen], [S.sube, gen]])], [S.sube, bot], [S.p1, botCU], [S.p2 + 1.6, val], [S.pm1, botCU], [S.p3, bot], [S.p6, botCU], [S.hilo + .6, jz], [S.hilo + 1.9, botCU],
    [S.turno, fis], [S.pulsa, dos], [S.todo, botCU], [S.silencio, def], [S.silencio + 1.6, val], [S.silencio + 3, botCU], [S.sinmas, fis], [S.baja, cau]]));
  fill('#000');
  const disp = t < S.p1 ? 'PB' : t < S.p2 ? '1' : t < S.pm1 ? '2' : t < S.p3 ? '-1' : t < S.p4 ? '3' : t < S.p5 ? '4' : t < S.p6 ? '5' : '6', ji = win(t, S.ji, S.silencio);
  drawSalaPR(t, { hour: 11, items: put_ => {
    fielDibPR(put_, t, { serio: win(t, S.hilo, S.turno), wide: win(t, S.todo, S.silencio + 1) }); severinoDibPR(put_, t, { card: true }); caudalDibPR(put_, t, { happy: t > S.caja });
    if (t < S.baja) testigoBotPR(put_, t, sube < 1 ? { x: bX, z: bZ } : null, { disp, happy: !win(t, S.todo, S.sinmas) && !win(t, S.hilo, S.turno), laugh: ji, lit: ji ? 'all' : win(t, S.p6, S.hilo + 1.8) ? [12] : [], wide: win(t, S.pm1, S.p3) || win(t, S.silencio + 2.8, S.sinmas), arms: win(t, S.p6, S.p6 + 1.5) ? 'point' : undefined, ...(sube > 0 && sube < 1 ? andarTP(t) : {}) });
    else { const cx = lerp(SP.TESTIGO.x, 520, baja), cz = lerp(SP.TESTIGO.z, 1080, baja); vecTP(put_, t, 'botones', { happy: true, disp: 'PB', ...(baja > 0 && baja < 1 ? andarTP(t) : {}) }, cx, cz, { flip: true, after: () => { if (t < S.caja + 1.2) cajaBotonesPR(cx + 26, 40, cz - 2, 1); } });
      if (t > S.caja + 1.2) put_(SP.CAUDAL.z - 4, () => cajaBotonesPR(SP.CAUDAL.x - 20, 30, SP.CAUDAL.z - 4, 1)); }
    trizasDibPR(put_, t, { smug: t > S.sinmas || win(t, S.turno, S.pulsa), señala: win(t, S.pulsa, S.todo), talk: hablaTP('trizas', t), ...(tri > 0 && tri < 1 || vuelve > 0 && vuelve < 1 ? andarTP(t) : {}) }, { x: lerp(trX, SP.TRI.x, vuelve), z: lerp(trZ, SP.TRI.z, vuelve) });
    defensaDibPR(put_, t, { wide: win(t, S.todo, S.sinmas), sad: t > S.sinmas }, { worry: t > S.todo, wide: win(t, S.todo, S.silencio + 1.6) });
  } });
  /* las viñetas de Botones */ const V = [[S.p1, 1, S.p2], [S.p2, 2, S.pm1], [S.pm1, -1, S.p3], [S.p3, 3, S.p4], [S.p4, 4, S.p5], [S.p5, 5, S.p6], [S.p6, 6, S.hilo]];
  for (const [a, n, b] of V) if (win(t, a, b)) vinetaPR(t, n, pulsoTP(t, a, b, .15, .15), n === 1 && t > S.p2 + 1.5);
  if (win(t, S.todo, S.silencio + .6)) fielInsertoPR(t, pulsoTP(t, S.todo, S.silencio + .6, .2, .3));
  if (win(t, S.etiqueta, S.END)) etiquetaInsertoPR(t, pulsoTP(t, S.etiqueta, S.END, .1, .2));
  postFx(t, { tone: [255, 244, 228], vig: .5 });
}
/* Botones caminando al estrado (at) o en él */
function testigoBotPR(put_, t, at, f) { if (at) { vecTP(put_, t, 'botones', f, at.x, at.z, {}); return; } testigoDibPR(put_, t, 'botones', f); }
/* ---------- la becaria: Lina en el estrado ---------- */
function sceneLinaPR(t) { T_TP = t; SOL.on = 1; const S = QLIN, tri = seg(t, S.A + .4, S.becaria - .2), trX = lerp(SP.TRI.x, 160, tri), trZ = lerp(SP.TRI.z, 900, tri), vuelve = seg(t, S.oido + 1, S.ramiro);
  const fis = CAMS_PR.fiscal(), lina = CAMS_PR.testigo('lina', .95), dos = cEnc(80, 920, 1.7, -90, 50, 470, -140), val = CAMS_PR.valeria(), jz = CAMS_PR.jueza(), fisCU = cuTP('trizas', 160, 900, 1.0, { d: 250, cy: 30 }), ram = CAMS_PR.ramiroGal(1.1);
  camSet(planoTP(t, [[S.A, dos], [S.becaria, fisCU], [S.fiesta, lina], [S.traiciono, t2 => camKeys(t2, [[S.traiciono, fisCU], [S.traiciono + 2, push(fisCU, 1.12)]])], [S.valeria, val], [S.valeria + 3, jz], [S.oido - 1.6, fisCU],
    [S.ramiro, t2 => camKeys(t2, [[S.ramiro, ram], [S.END, push(ram, 1.2)]])]]));
  fill('#000');
  if (t >= S.ramiro) drawGaleriaPR(t, { hour: 12, items: put_ => publicoGalPR(put_, t, { ramiro: { blink: false } }, { fuera: ['lina'] }) });
  else drawSalaPR(t, { hour: 12, items: put_ => {
    fielDibPR(put_, t, { serio: t > S.valeria }); severinoDibPR(put_, t, { card: true }); caudalDibPR(put_, t);
    testigoDibPR(put_, t, 'lina', { happy: win(t, S.fiesta, S.traiciono), sad: win(t, S.traiciono, S.END), wide: win(t, S.traiciono, S.traiciono + 1.4) });
    trizasDibPR(put_, t, { smug: win(t, S.oido, S.END) || win(t, S.becaria, S.fiesta), señala: win(t, S.traiciono, S.traiciono + 2.4), talk: hablaTP('trizas', t), ...(tri > 0 && tri < 1 || vuelve > 0 && vuelve < 1 ? andarTP(t) : {}) }, { x: lerp(trX, SP.TRI.x, vuelve), z: lerp(trZ, SP.TRI.z, vuelve) });
    defensaDibPR(put_, t, { worry: true }, { arms: win(t, S.valeria, S.valeria + 2) ? 'point' : undefined }, { valY: win(t, S.valeria - .2, S.valeria + 2.4) ? 10 : 0 });
  } });
  if (win(t, S.ramiro, S.END)) lineasPR(t, .25 * seg(t, S.ramiro + .5, S.END), '20,16,18', { r0: .4 });
  postFx(t, { tone: [255, 244, 228], vig: .5 });
}
/* ---------- se suspende ---------- */
function sceneSuspendePR(t) { T_TP = t; SOL.on = 1; const S = QSUS, jz = CAMS_PR.juezaCU(), gen = CAMS_PR.general();
  camSet(planoTP(t, [[S.A, jz], [S.mazo + .5, t2 => camKeys(t2, [[S.mazo + .5, gen], [S.END, push(gen, .95)]])]])); fill('#000');
  drawSalaPR(t, { hour: 12.5, espaldas: true, items: put_ => { fielDibPR(put_, t, { mazo: mazoEnPR(t, S.mazo), serio: true }); severinoDibPR(put_, t, { card: true }); caudalDibPR(put_, t); trizasDibPR(put_, t, { smug: true }); defensaDibPR(put_, t, { sad: true }, { worry: true }); } });
  postFx(t, { tone: [255, 244, 228], vig: .5 }); if (t > S.END - 1.2) fadeTo('#000', seg(t, S.END - 1.2, S.END));
}
