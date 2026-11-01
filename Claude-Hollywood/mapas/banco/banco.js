/* =====================================================================
   BANCO DE MAPAS · las zonas compartidas de Almagre, abandonadas y renovadas, de día y de noche
   140 s en bucle: 0–20 la Plaza Mayor · 20–40 la playa · 40–60 la Reserva del Invernadero · 60–80 el Teatro Principal (hacia el escenario) · 80–100 la sala desde el escenario · 100–120 la Ribera (del amanecer a la tormenta) · 120–140 la casita de Tito por dentro.
   En cada tramo: 0–8 s abandonada → renovada, 8–14 renovada de día, 14–20 de noche (o al atardecer, en la playa).
   URL: ?zona=plaza|playa|reserva|teatro|platea|ribera|casita|paseo|salabb · ?ren=0..1 · ?noche=0|1 · teclas 1 a 9, R, N
   En el teatro: 0–6 s sala encendida y telón cerrado, 6–9 se apaga la sala y se abre el telón, 9–20 la función con todos los efectos.
   ===================================================================== */
const BM = (() => { const q = new URLSearchParams(location.search); return { zona: q.get('zona'), ren: q.get('ren'), noche: q.get('noche'), wet: q.get('wet') }; })();
const ZONAS = ['plaza', 'playa', 'reserva', 'teatro', 'platea', 'ribera', 'casita', 'paseo', 'salabb'];
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if ('123456789'.includes(k)) BM.zona = ZONAS[+k - 1]; if (k === 'r') BM.ren = BM.ren === '0' ? '1' : '0'; if (k === 'n') BM.noche = BM.noche === '1' ? '0' : '1'; });
const hudB = document.getElementById('hud');
function bancoZona(t) {
  const i = BM.zona ? ZONAS.indexOf(BM.zona) : Math.floor(t / 20) % ZONAS.length, u = t % 20, ren = BM.ren !== null ? +BM.ren : clamp(u / 8), night = BM.noche !== null ? +BM.noche : sm(clamp((u - 14) / 3));
  return { zona: ZONAS[i], u, ren, night };
}
const FILM = {
  DUR: 180, CHAPTERS: [[0, 'La Plaza Mayor'], [20, 'La playa'], [40, 'La Reserva del Invernadero'], [60, 'El Teatro Principal'], [80, 'La sala desde el escenario'], [100, 'La Ribera'], [120, 'La casita de Tito'], [140, 'El paseo de la Bruma'], [160, 'Brasa y Bruma: la sala']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '20px "Pacifico"', '20px "Space Mono"', '700 20px "Caveat"'],
  playLabel: '▶ Recorrer las zonas',
  load: [['Pintando la calle…', () => callePaint()], ...(typeof brumaPaint === 'function' ? [['Encendiendo las brasas…', () => brumaPaint()]] : []), ['Amueblando las ventanas…', () => interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))], ['Empedrando la Plaza Mayor…', () => plazaPaint()],
    ...(typeof playaPaint === 'function' ? [['Peinando la arena…', () => playaPaint()]] : []), ...(typeof reservaPaint === 'function' ? [['Regando la reserva…', () => reservaPaint()]] : []), ...(typeof teatroPaint === 'function' ? [['Colgando el telón…', () => teatroPaint()]] : []), ...(typeof oriPaint === 'function' ? [['Plantando el sauce de la Ribera…', () => oriPaint()]] : []), ...(typeof casitaPaint === 'function' ? [['Llenando los estantes de Tito…', () => casitaPaint()]] : [])],
  draw(t) {
    const Z = bancoZona(t); if (typeof SOL !== 'undefined') SOL.on = 0;
    if (Z.zona === 'plaza') { camSet(camKeys(Z.u, [[0, { x: -400, y: -300, zoom: .52, ty: 170 }], [10, { x: 300, y: -260, zoom: .56, ty: 160 }], [20, { x: -600, y: -220, zoom: .7, ty: 120 }]])); drawPlaza(t, { ren: Z.ren, night: Z.night, fiesta: Z.ren > .9, wet: BM.wet !== null ? +BM.wet : Z.night, rain: BM.wet !== null ? 0 : Z.night * .5 }); }
    else if (Z.zona === 'playa' && typeof drawPlaya === 'function') { camSet(camKeys(Z.u, [[0, { x: -300, y: -220, zoom: .7, ty: 120 }], [20, { x: 500, y: -200, zoom: .75, ty: 110 }]])); drawPlaya(t, { ren: Z.ren, sunset: Z.night }); }
    else if (Z.zona === 'reserva' && typeof drawReserva === 'function') { camSet(camKeys(Z.u, [[0, { x: 0, y: -170, zoom: .8, ty: 90, z: -200 }], [20, { x: 120, y: -200, zoom: .85, ty: 80, z: 300 }]])); drawReserva(t, { ren: Z.ren, dusk: Z.night }); }
    else if (Z.zona === 'teatro' && typeof drawTeatro === 'function') { const u = Z.u, show = u > 9; camSet(camKeys(u, [[0, { x: 0, y: -160, zoom: .55, ty: -60 }], [9, { x: 0, y: -160, zoom: .62, ty: -70 }], [20, { x: 200, y: -160, zoom: .8, ty: -110 }]]));
      drawTeatro(t, { curtain: sm(clamp((u - 6) / 3)), house: 1 - sm(clamp((u - 5) / 2)), screen: u < 14 ? 'logo' : 'disco', clock: show ? 60 - (u - 9) * 5 : null, applause: clamp((u - 9) / 11), movers: show ? 1 : 0, moverMode: u < 15 ? 'barrido' : 'abanico', mirror: u > 15 ? 1 : 0, lasers: u > 12 && u < 16 ? 1 : 0, fog: show ? .8 : 0, haze: show ? .8 : 0,
        follow: show ? [Math.sin(u) * 300, 1900, 150, 1] : null, spots: show ? [[-500, 2100, 160, '255,120,200', .7], [500, 2100, 160, '120,200,255', .7]] : [], fx: t2 => { teSparks(u, 12, -700, 1600, 3); teSparks(u, 12, 700, 1600, 3); teConfetti(u, 14, {}); teFire(u, 17, 0, 2000, 1.4); } }); }
    else if (Z.zona === 'platea' && typeof drawPlatea === 'function') { camSet(camKeys(Z.u, [[0, { x: 0, y: -260, zoom: .55, ty: 40 }], [20, { x: 300, y: -260, zoom: .7, ty: 30 }]])); drawPlatea(t, { house: Z.u < 6 ? 1 : .15, cheer: Z.u > 10 ? 1 : 0, mirror: Z.u > 14 ? 1 : 0 }); }
    else if (Z.zona === 'ribera' && typeof drawRibera === 'function') { const u = Z.u, hr = u < 5 ? lerp(6.4, 12, u / 5) : u < 10 ? lerp(12, 18.4, (u - 5) / 5) : lerp(18.4, 22, clamp((u - 10) / 4)), st = sm(clamp((u - 14) / 2)), fl = clamp((u - 15) / 2.5);
      camSet(camKeys(u, [[0, { x: -300, y: -420, zoom: .62, ty: 150 }], [10, { x: 300, y: -380, zoom: .7, ty: 140 }], [20, { x: 900, y: -380, zoom: .66, ty: 140 }]]));
      drawRibera(t, { hour: hr, mist: clamp(1 - u / 4), storm: st, flood: fl, flash: u > 15 && (u * 3 % 2) < .12 ? 1 : 0, fish: u < 14, lit: hr > 19 ? 1 : 0, lanterns: { n: u > 10 ? 13 : 0, k: 1, garland: true }, scarves: 6, birdhouses: 6, hung: 3, oven: u > 5 && u < 10 ? 1 : 0, smoke: u < 14 ? .6 : 0,
        hpos: u > 17.4 ? { dx: (u - 17.4) * 500, dy: 70, roll: Math.sin(u * 2) * .05 } : u > 16.4 ? { snap: u - 16.4, dy: (u - 16.4) * 70, roll: (u - 16.4) * .06 } : null, debris: fl > .3, shut: st }); }
    else if (Z.zona === 'casita' && typeof drawCasita === 'function') { const u = Z.u; camSet(camKeys(u, [[0, { x: -60, y: -150, zoom: .9, ty: 30, z: -100 }], [20, { x: 80, y: -150, zoom: 1, ty: 30, z: -50 }]])); drawCasita(t, { gifts: Math.round(clamp(u / 10) * 42), night: u > 12 ? 1 : 0, flood: clamp((u - 15) / 4), pot: u < 8 ? 1 : 0, lamp: u > 12 ? 1 : 0 }); }
    else if (Z.zona === 'paseo' && typeof drawBruma === 'function') { const u = Z.u; camSet(camKeys(u, [[0, { x: -500, y: -240, zoom: .62, ty: 160 }], [20, { x: 900, y: -220, zoom: .7, ty: 150 }]])); drawBruma(t, { hour: lerp(7, 22, u / 20) }); }
    else if (Z.zona === 'salabb' && typeof drawBrasaSala === 'function') { const u = Z.u; camSet(camKeys(u, [[0, { x: -150, y: -160, zoom: .9, ty: 40, z: -200 }], [20, { x: 150, y: -160, zoom: 1, ty: 40, z: -100 }]])); drawBrasaSala(t, { hour: lerp(13, 22, u / 20) }); }
    postFx(t, { tone: [255, 246, 232], vig: .5 });
    if (hudB) hudB.textContent = `${Z.zona} · renovada ${Z.ren.toFixed(2)} · noche ${Z.night.toFixed(2)}`;
  },
};
/* llaves de cámara (como en las películas) */
function camKeys(t, K) { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [ta, a] = K[i], [tb, b] = K[i + 1]; if (t < tb) { const u = eio((t - ta) / (tb - ta)), o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = lerp(a[k] ?? 0, b[k] ?? 0, u); return o; } } return K[K.length - 1][1]; }
bootFilm();
