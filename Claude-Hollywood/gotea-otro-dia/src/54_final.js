/* =====================================================================
   GOTEA OTRO DÍA · ACTO III: LA EDICIÓN ESPECIAL, LAS PATADAS, EL PADRE Y LOS HIJOS, EL EPÍLOGO, LA JUNTA Y EL CARTEL
   ===================================================================== */
const COMPONEN_GO = [['pipa', 140, 690], ['fermin', 300, 720], ['tetera', 470, 780], ['beige', -320, 640], ['teo', 600, 900], ['valeria', -520, 760], ['anselmo', 40, 980]];
function sceneEspecialGO(t) { T_TP = t; SOL.on = 0; const S = QESP;
  if (t < S.lola) { const press = win(t, S.tirada, S.tirada + 3.4) ? Math.max(0, Math.sin((t - S.tirada) * 2.6)) : 0;
    const wide = cEnc(0, 860, .9, -150, 40, 0, -170), cic = cuIM('cicero', -40, 700, .75, { d: 360 }), bei = cuIM('beige', -320, 640, .55, { d: 360 }), pre = cEnc(300, 880, .95, -200, 40, 300, -210);
    camSet(planoTP(t, [[S.A, wide], [S.g, cic], [S.beige, bei], [S.tirada, pre]])); fill('#000');
    drawImprentaMO(t, { luz: 'dia', lamp: .6, press, forma: clamp((t - S.componen) / 5), chib: 1, pliegos: Math.floor(clamp((t - S.tirada) / 3) * 12), items: put_ => {
      vecIM(put_, t, 'cicero', { happy: true, mano: t < S.tirada ? 'comp' : 'palanca' }, -40, 700, {});
      COMPONEN_GO.forEach(([id, x, z], i) => vecIM(put_, t, id, { happy: true, legL: Math.floor(t * 2 + i) % 2 }, x, z, { flip: x > 0 })); } });
    postFx(t, { tone: [255, 236, 214], vig: .45 });
    especialGO(t, pulsoTP(t, S.tirada + 2.2, S.lola, .3, .3), { sube: seg(t, S.tirada + 2.2, S.tirada + 3) }); }
  else if (t < S.lupas) { camSet(cuTP('lola', CB.SEAT.x, CB.SEAT.z, .95, { y: CB.SEAT.y, d: 230 })); fill('#120c14');
    cabinaPlazaMO(t, { onAir: true, listeners: 1204, desk: { music: false, spin: false, lines: () => false, noDeck: false }, items: put_ => { put_(CB.SEAT.z + 2, () => stool(CB.SEAT.x, CB.SEAT.z + 4, 46)); vecTP(put_, t, 'lola', { phones: true, happy: true, talk: hablaTP('lola', t) }, CB.SEAT.x, CB.SEAT.z, { y: CB.SEAT.y, shadow: false }); } });
    postFx(t, { tone: [255, 226, 240], vig: .5 }); }
  else { /* la plaza con lupas: todo el mundo mira la g */ camSet(cEnc(0, 780, 1.1, -100, 60, 100, -130)); fill('#000');
    plazaSinHorizonteTP(t, { ren: 1, hour: 11, items: put_ => { ['carmen', 'mateo', 'ines', 'nora', 'hortensia', 'lucia', 'ivan'].forEach((id, i) => { const x = -900 + i * 300, z = 700 + (i % 2) * 80, f = { wide: Math.floor(t + i) % 3 === 0, happy: Math.floor(t + i) % 3 !== 0 }; vecTP(put_, t, id, f, x, z, { flip: x > 0, after: () => { periodicoManosMO(id, f, x, z, { flip: x > 0 }); const C = coronaTP(id, f, x, 0, z, { flip: x > 0 }), c = C.cell; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgb(40,36,34)'; ctx.lineWidth = 1.5 * c; ctx.beginPath(); ctx.arc(C.x + 6 * c, C.y + C.h * c * .5, 4 * c, 0, TAU); ctx.stroke(); ctx.restore(); T0(); } }); }); } });
    postFx(t, { tone: [255, 238, 218], vig: .45 }); }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - .5) fadeTo('#000', seg(t, S.END - .5, S.END)); }
/* ---------- LAS PATADAS: Trizas y sus becarios, fuera de Almagre ---------- */
const PAT_GO = { tri: [300, 860], bec: [[480, 900], [620, 840], [140, 920]], ram: [-300, 820] };
function scenePatadasGO(t) { T_TP = t; SOL.on = 0; const S = QPAT, P = S.pelea, a = t - P;
  /* la coreografía: Ramiro corre y patea a los becarios uno a uno; el Barón sopla a uno; Témpano congela a Trizas; al final, todos vuelan por la carretera */
  const golpes = [P + .6, P + 1.5, P + 2.4, P + 3.6], vuela = i => t > golpes[i] ? clamp((t - golpes[i]) / 1.4) : 0, todos = seg(t, S.vuelan, S.vuelan + 2.2);
  /* el recorrido de Ramiro, de punto a punto: llega a cada víctima en 0,4 s, golpea y se queda quieto tras el último */
  const PTS = [PAT_GO.ram[0], PAT_GO.bec[2][0] - 90, PAT_GO.bec[0][0] - 90, PAT_GO.bec[1][0] - 90, PAT_GO.tri[0] - 90], seg_ = Math.min(3, Math.max(0, Math.floor(a / .9))), corre = t > P && a < 3.6 && (a - seg_ * .9) < .4,
    rx = t < P ? PAT_GO.ram[0] : a >= 3.6 ? PTS[4] : lerp(PTS[seg_], PTS[seg_ + 1], clamp((a - seg_ * .9) / .4)), rz = 870, kick = golpes.some(g => win(t, g - .12, g + .25));
  const wide = cEnc(150, 900, 1.0, -140, 50, 0, -160), tri = cuTP('trizas', PAT_GO.tri[0], PAT_GO.tri[1], .85, { d: 300 }), ram = cuTP('ramiro', PAT_GO.ram[0], 820, 1.1, { d: 220 }), lejos = cEnc(800, 1300, .5, -200, 40, -400, -220), sev = cuTP('severino', -560, 900, .9, { d: 280 });
  camSet(planoTP(t, [[S.A, wide], [S.requisa, tri], [S.ramiro, ram], [S.cuac + .8, wide], [S.tarifa, cuTP('tarifa', -700, 760, .7, { d: 330 })], [S.vuelan, lejos], [S.doyfe, sev]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 12, items: put_ => {
    vecTP(put_, t, 'ramiro', ramTP(t, { kick, wide: t > S.ramiro && t < P, ...(corre && !kick ? andarTP(t, .12) : {}) }), rx, rz, { flip: false, after: () => placaTP(rx + 4, 20, rz - 1, 1) });
    PAT_GO.bec.forEach(([x, z], i) => { const v = Math.max(vuela([1, 2, 0][i]), todos), X = x + v * 4200, Y = Math.sin(clamp(v * 2) * PI) * 500 + v * 200; if (v < 1) vecTP(put_, t, 'becario', { wide: v > 0 }, X, z, { flip: true, y: Y, rot: v * 9 }); });
    { const v = Math.max(vuela(3), todos), X = PAT_GO.tri[0] + v * 4200, Y = Math.sin(clamp(v * 2) * PI) * 600; if (v < 1) vecTP(put_, t, 'trizas', { smug: t < S.cuac, wide: t > S.cuac, suda: t > S.cuac, angry: t > P + 2.8 }, X, PAT_GO.tri[1], { flip: true, y: Y, rot: v * 8 }); }
    /* Témpano congela los pies de Trizas; el Barón sopla al becario del medio; Tarifa cobra la salida */
    vecTP(put_, t, 'tempano', { happy: true }, 760, 1060, { flip: true }); put_(1040, () => baronDraw(t, -100, 140, 1040, {}, { jet: win(t, P + 1.2, P + 2.4) ? 1 : .2, rot: win(t, P + 1.2, P + 2.4) ? .6 : 0 }));
    vecTP(put_, t, 'tarifa', { happy: true }, -700, 760, {});
    if (win(t, P + 2.6, P + 3.8)) put_(PAT_GO.tri[1] + 1, () => { const p = PJ(PAT_GO.tri[0], -10, PAT_GO.tri[1] + 1), s = PS(PAT_GO.tri[1]); ctx.fillStyle = 'rgba(200,230,250,.85)'; ctx.fillRect(p[0] - 40 * s, p[1] - 20 * s, 80 * s, 24 * s); });
    for (const [id, x, z] of [['cicero', -560, 1000], ['severino', -560, 900], ['lola', -820, 980], ['pipa', -400, 1060], ['prospero', 40, 1100], ['carmen', 900, 980], ['anselmo', 1040, 920]]) vecTP(put_, t, id, { happy: t > S.vuelan, wide: win(t, S.requisa, S.cuac), ...(id === 'prospero' ? { sash: true } : id === 'severino' ? { card: true } : {}) }, x, z, { flip: x > 0, y: t > S.vuelan ? Math.max(0, Math.sin(t * 9 + x)) * 14 : 0 });
  } });
  postFx(t, { tone: [255, 238, 218], vig: .45 });
  if (t > P) { onomaGO(t, golpes[0], '¡PAF!', .55, .4); onomaGO(t, golpes[1], '¡ZAS!', .62, .35, '255,170,90'); onomaGO(t, P + 1.3, '¡FUUU!', .4, .42, '255,200,140'); onomaGO(t, golpes[2], '¡PUM!', .6, .38); onomaGO(t, P + 2.7, '¡CRIC!', .48, .5, '170,220,255'); onomaGO(t, golpes[3], '¡KAPOW!', .55, .35, '255,90,80'); }
  if (t > S.vuelan) onomaGO(t, S.vuelan + .2, '¡FUERA DE ALMAGRE!', .5, .3, '255,236,150');
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); }
/* ---------- EL PADRE Y LOS HIJOS ---------- */
function scenePadreGO(t) { T_TP = t; SOL.on = 0; const S = QPAD, va = seg(t, S.coche, S.coche + 3.4), carX = lerp(600, 3600, va * va);
  const dos = cEnc(-40, 1060, 1.5, -100, 60, 500, -120), cic = cuTP('cicero', -200, 1060, 1.0, { d: 280 }), hij = cEnc(130, 1080, 1.9, -90, 60, 760, -110), por = cuTP('portada', 200, 1080, 1.0, { d: 280 }), lejos = cEnc(300, 1150, .9, -150, 40, 200, -160);
  camSet(planoTP(t, [[S.A, dos], [S.head, hij], [S.sois, cic], [S.parte, dos], [S.papa, por], [S.coche, lejos]]));
  fill('#000');
  plazaSinHorizonteTP(t, { ren: 1, hour: 12.5, items: put_ => {
    put_(1280, () => vehiculoGO(t, va > 0 ? GOX.cocheR : GOX.coche, carX, 1280, 450, { v: va > 0 ? 600 : 0 }));
    vecTP(put_, t, 'cicero', { sad: win(t, S.peso, S.parte), mano: win(t, S.parte, S.coche) ? 'moneda' : null }, -200, 1060, {});
    if (t < S.coche + .4) { vecTP(put_, t, 'titular', {}, 80, 1080, { flip: true }); vecTP(put_, t, 'portada', { blink: t > S.papa + .4 }, 200, 1080, { flip: true }); }
  } });
  postFx(t, { tone: [255, 232, 214], vig: .5 });
  monedasMO(t, pulsoTP(t, S.monedas, S.papa, .3, .3), 5, { rotulo: 'Vuestra parte' });
  if (t > S.END - .6) fadeTo('#000', seg(t, S.END - .6, S.END)); }
/* ---------- EPÍLOGO: la gotera tapada; Ramiro duerme ---------- */
function sceneEpilogoGO(t) { T_TP = t; SOL.on = 0; NOCHE_AZUL_TP = 1; const S = QEPI, manta = seg(t, S.manta + .8, S.manta + 2.4), lx = lerp(-500, 300, sm(seg(t, S.manta - 1.2, S.manta + .6)));
  const wide = cEnc(60, 900, .95, -140, 70, 160, -160), cat = cEnc(380, 1020, 2.0, -70, 60, 720, -100), ros = cuTP('rosa', -630, 1030, .9, { y: 30, d: 62, dx: -10 });
  camSet(planoTP(t, [[S.A, wide], [S.dormir, ros], [S.silencio, cat], [S.manta - 1.4, wide], [S.manta + 2.6, cat]]));
  fill('#000');
  try { almaGO(t, { mode: 'noche', lamps: .5, hour: 22, gotea: false }, put_ => {
    put_(ALMA_PR.CATRE.z + 30, () => catrePR(t, ALMA_PR.CATRE.x, ALMA_PR.CATRE.z, {}));
    vecTP(put_, t, 'ramiro', ramTP(t, { sleep: true }), ALMA_PR.CATRE.x - 10, ALMA_PR.CATRE.z, { y: 42, rot: -1.5, after: () => { if (manta > 0) put_(ALMA_PR.CATRE.z - 2, () => { ctx.globalAlpha = manta; mantaPR(ALMA_PR.CATRE.x, 46, ALMA_PR.CATRE.z - 2, 1.4); ctx.globalAlpha = 1; }); } });
    if (t < S.silencio) vecTP(put_, t, 'tetera', { happy: true }, 200, 760, { y: 120 });
    rosaPR(put_, t, { happy: true });
    if (t > S.manta - 1.2) { vecTP(put_, t, 'lina', { happy: t > S.manta + 2.4, ...(lx < 290 ? andarTP(t) : {}) }, lx, ALMA_PR.CATRE.z - 120, {}); }
    /* Zzz */ if (t > S.silencio) put_(ALMA_PR.CATRE.z - 5, () => { const u = (t * .5) % 1, p = PJ(ALMA_PR.CATRE.x + 30 + u * 40, -90 - u * 80, ALMA_PR.CATRE.z), s = PS(ALMA_PR.CATRE.z); ctx.fillStyle = `rgba(240,240,255,${1 - u})`; ctx.font = `700 ${Math.max(4, (14 + u * 10) * s)}px "Bebas Neue", sans-serif`; ctx.fillText('Z', p[0], p[1]); });
  }); } finally { NOCHE_AZUL_TP = 0; }
  postFx(t, { tone: [210, 216, 255], vig: .6 });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); if (t > S.END - 1.0) fadeTo('#000', seg(t, S.END - 1.0, S.END)); }
/* ---------- LA JUNTA ---------- */
function sceneJuntaGO(t) { T_TP = t; const S = QJUN; camSet(camKeys(t, [[S.A, cEnc(0, 600, 1.4, -150, 40, -80, -170)], [S.END, cEnc(0, 600, 1.75, -150, 40, 40, -170)]])); fill('#000');
  drawJuntaAP(t, { lamp: 1, items: put_ => { actor(put_, 'junta', { talk: hablaTP('junta', t) }, 0, 52, 600, { shadow: false }); put_(700, () => cuboGO(t, 420, 700, { techo: 300 })); } });
  postFx(t, { tone: [200, 200, 220], vig: .75 }); fadeTo('#000', 1 - seg(t, S.A, S.A + 1.0)); if (t > S.END - .8) fadeTo('#000', seg(t, S.END - .8, S.END)); }
/* ---------- EL CARTEL ---------- */
function sceneCartelGO(t) { T_TP = t; const S = QCAR, a = t - S.A, k = insK(); fill('#0c0e14');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(a / .8); ctx.fillStyle = 'rgb(200,230,255)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${170 * k}px "Bebas Neue", sans-serif`; ctx.fillText('GOTEA OTRO DÍA', W / 2, H * .3);
  ctx.font = `600 ${46 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(255,220,150)'; ctx.fillText('«Cada imprenta deja su huella»', W / 2, H * .46);
  pxPantallaMO('ramiro', { spy: true, feet: true, happy: true }, W * .42, H * .86, H * .26); pxPantallaMO('cicero', { happy: true, mano: 'comp' }, W * .58, H * .86, H * .34);
  ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(200,200,210)'; ctx.fillText('RAMIRO LAGOS VOLVERÁ…', W / 2, H * .92); ctx.restore(); T0();
  if (t > S.END - 2.4) fadeTo('#000', seg(t, S.END - 2.4, S.END)); }
