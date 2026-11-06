/* =====================================================================
   CAPITÁN NIEBLA · EL SHORT PROMOCIONAL (vertical 9:16, 46 s). No es un trozo del episodio: es una escena propia, compuesta para
   el móvil, con los decorados y el reparto del episodio.
   0–4,5    el gancho en negro: «En Almagre, algo se lleva todo lo que suena…» y una sirena lejana
   4,5–17   el muelle de noche: un farol encendido con una campanilla colgada que tintinea con el viento; un jirón de niebla sube, se la
            lleva, el farol se apaga y arriba, muy alto, se abren dos ojos de farol
   17–34    Ramiro llega bajo el farol apagado y mira arriba: «Todo lo que suena… es mío». «Ya veremos». El sombrero bumerán corta la
            niebla; la silueta se ríe y se deshace hacia arriba
   34–46    el cartel: CAPITÁN NIEBLA · el nuevo episodio · ya en el canal
   ===================================================================== */
const SH = { HOOK: [0, 4.5], FAROL: 4.5, SUBE: [8.6, 11.4], LLEVA: [11.4, 13.0], APAGA: 13.2, OJOS: 14.6, LLEGA: [17.0, 19.6], TIRA: [28.4, 31.0], RISA: 31.2, DISUELVE: [32.0, 34.0], CARTEL: 34.0, END: 46.0 };
const SHCN = { LX: -400, Z: 2520, SIL: { x: -380, z: 2900 } };
DLG.push(
  { t: 21.0, who: 'capitan', mood: 'niebla', txt: 'Todo lo que suena...', face: false, hold: .2 },
  { t: 24.0, who: 'capitan', mood: 'niebla', txt: '...es mío.', face: false, hold: .4 },
  { t: 26.6, who: 'ramiro', mood: 'tecnico', txt: 'Ya veremos.', face: { spy: true, angry: true }, hold: .4 },
  { t: SH.RISA, who: 'capitan', mood: 'niebla', txt: 'Jo, jo, jo...', face: false, hold: .3 });
/* (copias de las ayudas del episodio que viven en módulos con diálogos: aquí no se incluyen) */
function campanillaSH(x, y, z, k = 1, rot = 0) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  ctx.fillStyle = 'rgb(214,170,70)'; ctx.beginPath(); ctx.moveTo(-3 * s, 2 * s); ctx.quadraticCurveTo(-5 * s, 10 * s, -9 * s, 14 * s); ctx.lineTo(9 * s, 14 * s); ctx.quadraticCurveTo(5 * s, 10 * s, 3 * s, 2 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(250,224,140)'; ctx.fillRect(-6 * s, 6 * s, 2 * s, 6 * s); ctx.fillStyle = 'rgb(150,110,40)'; ctx.beginPath(); ctx.arc(0, 15 * s, 2.2 * s, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
function fedoraSH(x, y, z, rot = 0, k = 1) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  ctx.fillStyle = 'rgb(74,64,60)'; ctx.beginPath(); ctx.ellipse(0, 0, 14 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(-8 * s, -9 * s, 16 * s, 9 * s); ctx.fillStyle = 'rgb(28,24,28)'; ctx.fillRect(-8 * s, -4 * s, 16 * s, 2.4 * s); ctx.restore(); T0(); }
function sceneShort(t) { T_TP = t; T_CN = t;
  if (t < SH.HOOK[1]) { fill('#05070e'); const k = Math.min(insK(), W / 620); nieblaPantallaCN(t, .35, '60,70,104'); titleText('En Almagre,', W / 2, H * .38, 64 * k, '#e8eeff', { a: Math.min(clamp((t - .2) / .6), 1 - seg(t, 3.9, 4.5)), font: '"Caveat", cursive', weight: 700 }); titleText('algo se lleva', W / 2, H * .45, 64 * k, '#e8eeff', { a: Math.min(clamp((t - .4) / .6), 1 - seg(t, 3.9, 4.5)), font: '"Caveat", cursive', weight: 700 });
    titleText('todo lo que suena...', W / 2, H * .53, 64 * k, '#ffd28a', { a: Math.min(clamp((t - 1.4) / .6), 1 - seg(t, 3.9, 4.5)), font: '"Caveat", cursive', weight: 700 }); return; }
  if (t >= SH.CARTEL) return cartelShort(t);
  SOL.on = 0; PYX.sinMuelle = true; const L = SHCN.LX, Z = SHCN.Z, S = SHCN.SIL;
  const farol = frh(L - 10, Z, 1.55, -250, 60, -240, 2000), arriba = frh(L - 10, S.z, .9, -330, 120, -260, 2050), dos = frh(L - 60, Z, 1.25, -230, 120, -220, 1900);
  camSet(planoTP(t, [[SH.FAROL, t2 => camKeys(t2, [[SH.FAROL, push(farol, .92)], [SH.SUBE[0], farol]])], [SH.APAGA + .6, t2 => camKeys(t2, [[SH.APAGA + .6, farol], [SH.OJOS + 1.6, arriba]])], [SH.LLEGA[0], dos], [SH.DISUELVE[1] - .4, t2 => push(dos, 1 - .05 * (t2 - SH.DISUELVE[1] + .4))]]));
  fill('#0a0c18');
  const luz = 1 - seg(t, SH.APAGA, SH.APAGA + .35), sube = seg(t, ...SH.SUBE), lleva = seg(t, ...SH.LLEVA), ojos = seg(t, SH.OJOS - 1, SH.OJOS + .6), dis = seg(t, ...SH.DISUELVE), tira = seg(t, ...SH.TIRA),
    bx = L - 34, by = 300, sw = Math.sin(t * 2.6) * .35 + Math.sin(t * 7) * .1, rx = lerp(L - 520, L - 40, sm(seg(t, ...SH.LLEGA))), anda = win(t, ...SH.LLEGA);
  drawPlaya(t, { ren: .2, sunset: 0, umbrellas: false, items: put_ => {
    muelleCN(put_, t, { ren: .1, lamps: [0, 0, luz, 0], night: 1, caseta: 'cerrada', delante: false, bolardos: false });
    /* la campanilla colgada del farol (antes de que se la lleven) y su viaje por el jirón */
    put_(MU.LZ - 8, () => { if (lleva <= 0) { lineaCN([bx, -by - 26, MU.LZ - 8], [bx + Math.sin(sw) * 14, -(by + 2), MU.LZ - 8], 1.2, 'rgb(60,60,66)'); campanillaSH(bx + Math.sin(sw) * 14, by, MU.LZ - 8, 1.2, sw); }
      else if (lleva < 1) { const u = sm(lleva); campanillaSH(lerp(bx, S.x + 60, u), lerp(by, 520, u), lerp(MU.LZ - 8, S.z - 10, u), 1.2, t * 9); } });
    /* la silueta: primero solo el jirón que sube; luego los ojos, muy arriba; el corte del sombrero; la risa y se deshace hacia arriba */
    put_(S.z, () => { const mano = sube > 0 && lleva < 1 ? [bx, by + 10, MU.LZ - 8, Math.min(sube, 1 - lleva * .9)] : null;
      siluetaCN(t, S.x, S.z, { k: Math.max(ojos, sube * .5), h: 520, col: '40,46,72', eyes: ojos, mano, disuelve: dis, corte: Math.max(0, 1 - Math.abs(t - SH.TIRA[0] - 1.1) * 1.6), fogCol: '150,160,196', blink: win(t, 26, 26.2) }); });
    vecTP(put_, t, 'ramiro', ramTP(t, { ...(anda ? waddle(t) : {}), nohat: tira > 0 && tira < 1, angry: t > 24, chop: win(t, SH.TIRA[0], SH.TIRA[0] + .4), wide: win(t, SH.OJOS, 20.6) }), rx, Z, { y: MU.PY, after: () => placaTP(rx + 4, MU.PY + 20, Z - 1, 1) });
    if (tira > 0 && tira < 1) put_(Z - 2, () => { const u = tira < .5 ? sm(tira * 2) : 1 - sm((tira - .5) * 2), zz = lerp(Z, S.z, u); fedoraSH(lerp(rx + 20, S.x, u), lerp(MU.PY + 50, 420, u) + Math.sin(u * PI) * 80, zz, t * 22, 2.4); });
    nieblaCapasCN(put_, t, { k: .85 - .3 * dis, col: NIEBLA_NOCHE_CN, alto: 1400, z: [2700, 3100, 3600, 4400, 6000, 10000, 18000] });
    put_(29000, () => veloBandaCN(t, 29000, .6, NIEBLA_NOCHE_CN, { alto: 6000 })); },
    fx: () => { nocheCN(1, NOCHE_CN); brumaNocheCN(t, .9); } });
  postFx(t, { tone: [214, 222, 255], vig: .62 }); fadeTo('#000', 1 - seg(t, SH.FAROL, SH.FAROL + .8)); if (t > SH.CARTEL - .6) fadeTo('#000', seg(t, SH.CARTEL - .6, SH.CARTEL));
}
/* el cartel: la niebla, los ojos detrás y el título */
function cartelShort(t) { const a = t - SH.CARTEL, k = Math.min(insK(), W / 620); fill('#0a0e1c'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const T = tintCN('110,126,176'); ctx.globalAlpha = .7; ctx.drawImage(T, -W * .6 - a * 10 * k, H * .5, W * 2.4, H * .6); ctx.globalAlpha = .5; ctx.drawImage(T, -W * .9 + a * 8 * k, H * .2, W * 2.6, H * .7);
  ctx.globalAlpha = 1; const eo = clamp((a - .8) / .8) * (.88 + .12 * Math.sin(t * 9)); for (const s of [-1, 1]) { const ex = W / 2 + s * W * .1, ey = H * .3, g = ctx.createRadialGradient(ex, ey, 0, ex, ey, W * .16); g.addColorStop(0, `rgba(255,236,170,${eo})`); g.addColorStop(.2, `rgba(255,190,90,${.6 * eo})`); g.addColorStop(1, 'rgba(255,160,60,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.restore(); T0();
  titleText('CAPITÁN', W / 2, H * .5, 130 * k, '#eef2ff', { a: clamp((a - 1.4) / .8) }); titleText('NIEBLA', W / 2, H * .6, 130 * k, '#eef2ff', { a: clamp((a - 1.8) / .8) });
  titleText('el nuevo episodio de', W / 2, H * .7, 40 * k, '#ffd28a', { a: clamp((a - 3.2) / .8), font: '"Caveat", cursive', weight: 700 }); titleText('Ramiro Lagos y A.L.M.A.', W / 2, H * .745, 46 * k, '#ffd28a', { a: clamp((a - 3.6) / .8), font: '"Caveat", cursive', weight: 700 });
  titleText('YA EN EL CANAL', W / 2, H * .85, 54 * k, '#bfe0ff', { a: clamp((a - 5.4) / .6), spacing: 4 * k }); titleText('ALMAGRE STUDIOS', W / 2, H * .92, 30 * k, '#8a94b8', { a: clamp((a - 6.2) / .6), spacing: 6 * k });
  fadeTo('#000', 1 - seg(t, SH.CARTEL, SH.CARTEL + .6)); if (t > SH.END - 1.2) fadeTo('#000', seg(t, SH.END - 1.2, SH.END)); }
function filmEventsShort() { const E = [], at = (t, f) => E.push([t, f]);
  at(.4, a => sirenaCN(a, 3.2, .35)); at(.3, a => pad([38, 45, 50], a, 4.5, .3));
  at(SH.FAROL, a => pad([38, 45, 50], a, 12, .3)); for (const s of [5.4, 6.9, 8.1, 9.5]) at(s, a => dinCN(a, .8)); at(SH.SUBE[0], a => whoosh(a, 2.4, .6, 200, 800));
  for (const d of [0, .4, .8, 1.3]) at(SH.LLEVA[0] + d, a => dinCN(a, .8 - d * .45)); at(SH.APAGA, a => apagarCN(a, 1));
  at(SH.OJOS, a => { sirenaCN(a, 3.6, 1.3); boom(a + .1, .4); tone(1760, a + .3, .6, .015, 'sine'); }); at(SH.OJOS + .4, a => pad([37, 44, 49], a, 20, .5, 'sawtooth'));
  for (let k = 0; k < 10; k++) at(SH.LLEGA[0] + k * .25, a => stepTap(a, .6, 1400)); at(19.8, a => quack(a, .5, 300));
  temaCapitanCN(E, 20.4, 28.2, { v: .4, chords: false, vel: .8 }); at(26.4, a => stingerJ(a, .6));
  at(SH.TIRA[0], a => whoosh(a, 1.3, 1, 300, 2600)); at(SH.TIRA[0] + 1.3, a => whoosh(a, 1.3, .8, 2600, 400)); at(SH.TIRA[0] + 1.1, a => noiseHit(a, .4, { type: 'bandpass', f: 1200, q: 1, vol: .08 }));
  at(SH.DISUELVE[0], a => whoosh(a, 2.2, .6, 900, 200));
  at(SH.CARTEL + .4, a => sirenaCN(a, 2.6, .9)); temaCapitanCN(E, SH.CARTEL + 1.4, SH.END - 1.6, { v: .6, glock: true, drums: true }); at(SH.END - 1.6, a => spyChord(a, .5, 1.6));
  return E; }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: SH.END, vertical: true,
  CHAPTERS: [[0, 'Capitán Niebla']],
  fonts: ['20px "Bebas Neue"', '20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: [['Echando niebla…', () => nieblaTexCN()], ['Encendiendo el farol del muelle…', () => playaPaint()],
    ['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B; }]],
  door: () => 0,
  events: () => { const E = filmEventsShort(); for (const b of FILM.bleeps) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => filmAudioInitCN(), beds: (t, n) => { const k = AMB_CN; bedSet('hiss', .003 * k, n); bedSet('mar', .06 * k, n); bedSet('olas', .02 * k, n); }, fade: t => 1 - sm((t - (SH.END - 1.4)) / 1.4),
  draw(t) { POS = {}; T_TP = t; T_CN = t; sceneShort(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();
