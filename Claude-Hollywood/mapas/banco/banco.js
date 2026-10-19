/* =====================================================================
   BANCO DE MAPAS · las zonas compartidas de Almagre, abandonadas y renovadas, de día y de noche
   60 s en bucle: 0–20 la Plaza Mayor · 20–40 la playa · 40–60 la Reserva del Invernadero.
   En cada tramo: 0–8 s abandonada → renovada, 8–14 renovada de día, 14–20 de noche (o al atardecer, en la playa).
   URL: ?zona=plaza|playa|reserva · ?ren=0..1 · ?noche=0|1 · teclas 1 2 3, R, N
   ===================================================================== */
const BM = (() => { const q = new URLSearchParams(location.search); return { zona: q.get('zona'), ren: q.get('ren'), noche: q.get('noche') }; })();
const ZONAS = ['plaza', 'playa', 'reserva'];
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if ('123'.includes(k)) BM.zona = ZONAS[+k - 1]; if (k === 'r') BM.ren = BM.ren === '0' ? '1' : '0'; if (k === 'n') BM.noche = BM.noche === '1' ? '0' : '1'; });
const hudB = document.getElementById('hud');
function bancoZona(t) {
  const i = BM.zona ? ZONAS.indexOf(BM.zona) : Math.floor(t / 20) % 3, u = t % 20, ren = BM.ren !== null ? +BM.ren : clamp(u / 8), night = BM.noche !== null ? +BM.noche : sm(clamp((u - 14) / 3));
  return { zona: ZONAS[i], u, ren, night };
}
const FILM = {
  DUR: 60, CHAPTERS: [[0, 'La Plaza Mayor'], [20, 'La playa'], [40, 'La Reserva del Invernadero']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '20px "Pacifico"', '20px "Space Mono"', '700 20px "Caveat"'],
  playLabel: '▶ Recorrer las zonas',
  load: [['Pintando la calle…', () => callePaint()], ['Amueblando las ventanas…', () => interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))], ['Empedrando la Plaza Mayor…', () => plazaPaint()],
    ...(typeof playaPaint === 'function' ? [['Peinando la arena…', () => playaPaint()]] : []), ...(typeof reservaPaint === 'function' ? [['Regando la reserva…', () => reservaPaint()]] : [])],
  draw(t) {
    const Z = bancoZona(t); if (typeof SOL !== 'undefined') SOL.on = 0;
    if (Z.zona === 'plaza') { camSet(camKeys(Z.u, [[0, { x: -400, y: -300, zoom: .52, ty: 170 }], [10, { x: 300, y: -260, zoom: .56, ty: 160 }], [20, { x: -600, y: -220, zoom: .7, ty: 120 }]])); drawPlaza(t, { ren: Z.ren, night: Z.night, fiesta: Z.ren > .9 }); }
    else if (Z.zona === 'playa' && typeof drawPlaya === 'function') { camSet(camKeys(Z.u, [[0, { x: -300, y: -220, zoom: .7, ty: 120 }], [20, { x: 500, y: -200, zoom: .75, ty: 110 }]])); drawPlaya(t, { ren: Z.ren, sunset: Z.night }); }
    else if (Z.zona === 'reserva' && typeof drawReserva === 'function') { camSet(camKeys(Z.u, [[0, { x: 0, y: -170, zoom: .8, ty: 90, z: -200 }], [20, { x: 120, y: -200, zoom: .85, ty: 80, z: 300 }]])); drawReserva(t, { ren: Z.ren, dusk: Z.night }); }
    postFx(t, { tone: [255, 246, 232], vig: .5 });
    if (hudB) hudB.textContent = `${Z.zona} · renovada ${Z.ren.toFixed(2)} · noche ${Z.night.toFixed(2)}`;
  },
};
/* llaves de cámara (como en las películas) */
function camKeys(t, K) { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [ta, a] = K[i], [tb, b] = K[i + 1]; if (t < tb) { const u = eio((t - ta) / (tb - ta)), o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = lerp(a[k] ?? 0, b[k] ?? 0, u); return o; } } return K[K.length - 1][1]; }
bootFilm();
