/* =====================================================================
   BANCO DE INTERIORES · la calle Almagre con habitaciones 3D detrás de cada ventana
   40 s en cuatro tramos, en bucle:
     0–14  travelling de día con la cámara de la película (ventanas de ~70 px a 1080p)
     14–20 primer plano de las ventanas del primer piso (paredes laterales, jambas, cortinas)
     20–30 travelling de noche (encendidas y apagadas)
     30–40 plano abierto de noche (muchas ventanas pequeñas: se nota el nivel de detalle)
   El marcador de arriba a la izquierda cuenta ventanas por nivel y mide el tiempo de los interiores y del cuadro.
   Teclas: I interiores · L nivel de detalle · N noche · F fachadas (con volumen y tiendas ↔ los cartones de la película) · C noche por capas.
   URL: ?interiores=0 · ?lod=full|card|flat · ?noche=1|0 · ?fachadas=0 · ?capas=0
   ===================================================================== */
const BANCO = (() => { const q = new URLSearchParams(location.search); return { on: q.get('interiores') !== '0', fac: q.get('fachadas') !== '0', capas: q.get('capas') !== '0', lod: q.get('lod') || 'auto', noche: q.get('noche') || 'auto' }; })();
const BLODS = ['auto', 'full', 'card', 'flat'], BNOCHE = ['auto', '1', '0'];
let FBLDS = [], BWINS = [], BSTATS = { full: 0, card: 0, flat: 0, n: 0 }, BMS = { int: 0, frame: 0 };
const hud = document.getElementById('hud');
function bancoCam(t) {
  if (t < 14) return { x: lerp(-200, 5600, t / 14), y: -120, zoom: .86, ty: 150 };
  if (t < 20) return { x: lerp(2050, 2900, (t - 14) / 6), y: -470, zoom: 2.4, ty: 30 };
  if (t < 30) return { x: lerp(5600, -200, (t - 20) / 10), y: -120, zoom: .86, ty: 150 };
  return { x: lerp(1200, 7200, (t - 30) / 10), y: -420, zoom: .5, ty: 120 };
}
const bancoNight = t => BANCO.noche === '1' ? 1 : BANCO.noche === '0' ? 0 : t < 20 ? 0 : 1;
function bancoPaint() {
  CA.holes = BANCO.on; callePaint();
  BWINS = []; for (const B of CAX.blds) BWINS.push(...interiorsOf(B.S, B.x, CA.ZF, { seed: Math.round(B.x) }));
}
/* la otra calle: fachadas con volumen (23_fachadas.js) entre los mismos extremos */
function bancoFachadas() { FBLDS = facadeStreet(17, CA.X0, CA.X1, { z: CA.ZF }).map(facadePaint); }
/* la acera sigue hasta las fachadas retranqueadas */
function bancoAcera() { for (let k = Math.floor((CAM.x - 4000) / 1200); k * 1200 < CAM.x + 4000; k++) hplane(CAX.walk, k * 1200, k * 1200 + 1200, CA.ZF - 2, CA.ZF + 90, 0); }
function bancoHud(t) {
  if (!hud) return;
  hud.textContent = `fachadas ${BANCO.fac ? 'con volumen' : 'cartón'} · interiores ${BANCO.on ? 'sí' : 'no'} · detalle ${BANCO.lod} · ${bancoNight(t) ? (BANCO.capas ? 'noche por capas' : 'noche') : 'día'}\n` +
    `ventanas en pantalla ${BSTATS.n || 0}  (completas ${BSTATS.full || 0} · tarjeta ${BSTATS.card || 0} · plano ${BSTATS.flat || 0})\n` +
    `interiores ${BMS.int.toFixed(1)} ms · cuadro ${BMS.frame.toFixed(1)} ms`;
}
addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (k === 'i') { BANCO.on = !BANCO.on; }
  if (k === 'f') BANCO.fac = !BANCO.fac;
  if (k === 'c') BANCO.capas = !BANCO.capas;
  if (k === 'l') BANCO.lod = BLODS[(BLODS.indexOf(BANCO.lod) + 1) % BLODS.length];
  if (k === 'n') BANCO.noche = BNOCHE[(BNOCHE.indexOf(BANCO.noche) + 1) % BNOCHE.length];
});
const FILM = {
  DUR: 40, CHAPTERS: [[0, 'Día'], [14, 'Primer plano'], [20, 'Noche'], [30, 'Plano abierto']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '20px "Pacifico"', '20px "Space Mono"'],
  playLabel: '▶ Reproducir el banco',
  load: [['Pintando la calle Almagre…', () => bancoPaint()], ['Levantando las fachadas…', () => bancoFachadas()], ['Amueblando las habitaciones y las tiendas…', () => interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))]],
  draw(t) {
    const f0 = performance.now(), n = bancoNight(t);
    if (typeof SOL !== 'undefined') SOL.on = 0;
    camSet(window.__bancoCamO || bancoCam(t));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#c8d2d8'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
    /* de noche, el corte de capas va justo delante de las fachadas: los vecinos de la acera y los coches quedan delante del velo */
    const ZV = CA.ZF - 45, split = n && BANCO.capas ? p => p(ZV, nightLayerSplit) : null;
    if (BANCO.fac) {
      const st = { full: 0, card: 0, flat: 0, n: 0, lit: [] }, ms = { int: 0 };

      drawCalle(t, { facades: () => facadesDraw(FBLDS, t, { night: n, lod: BANCO.on ? BANCO.lod : 'flat', stats: st, litRects: st.lit, ms, frontZ: ZV - 1 }), facadesMirror: () => facadesMirror(FBLDS), floorFx: bancoAcera, items: split });
      st.n = st.full + st.card + st.flat; BSTATS = st; BMS.last = ms.int; BMS.int = lerp(BMS.int, ms.int, .1);
    } else {
      drawCalle(t, { behind: BANCO.on ? () => { const a = performance.now(); BSTATS = interiorWindows(BWINS, { night: n, t, lod: BANCO.lod }); BMS.last = performance.now() - a; BMS.int = lerp(BMS.int, BMS.last, .1); } : null, items: split });
      if (!BANCO.on) BSTATS = { full: 0, card: 0, flat: 0, n: 0 };
    }
    if (n) nightLayerCompose([30, 40, 86], .8 * n, BANCO.on || BANCO.fac ? BSTATS.lit : []);   // velo de noche; las encendidas quedan fuera, lo de delante no
    else lightsComp(1);
    postFx(t, { tone: n ? [206, 214, 255] : [228, 240, 248], vig: .5 });
    BMS.frame = lerp(BMS.frame, performance.now() - f0, .1); bancoHud(t);
  },
};
window.__bancoStats = () => ({ ...BSTATS, intMs: BMS.int, intLast: BMS.last, frameMs: BMS.frame, ventanas: BWINS.length });
window.__bancoSet = o => Object.assign(BANCO, o);
bootFilm();
