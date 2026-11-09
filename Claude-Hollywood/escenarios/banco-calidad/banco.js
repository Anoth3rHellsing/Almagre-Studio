/* =====================================================================
   BANCO DE CALIDAD · todo lo de 27_calidad.js en dos planos, para verlo y medirlo
   0–20 s · un interior (x −800…800, z 200…1100, techo −300): suelo de tablones, papel pintado damasco al fondo con una ventana y una cortina de
            terciopelo, sillería a la izquierda, chapa con remaches a la derecha con zócalo de azulejo; molduras, zócalos, rincones; cuatro lámparas
            (cono, campana, bombilla, fluorescente), una gotera, polvo, humo de una olla y tres muebles con su sombra de contacto.
   20–40 s · un exterior: el cielo de las 5 a las 23, adoquín y arena, una casita con tejas, tres farolas que se encienden, hierba al viento, hojas,
            bruma baja al amanecer y humo en la chimenea.
   ===================================================================== */
const BQ = { X0: -800, X1: 800, ZF: 200, ZB: 1100, Y0: -300 }, BQX = {};
const BQ_LAMPS = [{ x: -420, y: -210, z: 520, y0: -300, kind: 'cono', col: [255, 222, 160], r: 18, rf: 150, sway: 1 }, { x: 0, y: -200, z: 700, y0: -300, kind: 'campana', col: [255, 210, 150], r: 22, rf: 170, shade: [120, 60, 40] },
  { x: 420, y: -230, z: 520, y0: -300, kind: 'bombilla', col: [255, 214, 152], rf: 120 }, { x: 0, y: -280, z: 1000, y0: -300, kind: 'fluor', col: [220, 236, 240], w: 160, rf: 170 }];
function bqPaint() {
  BQX.floor = texDesgaste(matBoardwalk(BQ.X1 - BQ.X0, BQ.ZB - BQ.ZF, { seed: 1, plank: 15, bleach: .2 }), { ao: [30, 20, 40, 40], mugre: 0, manchas: 6, seed: 2 });
  BQX.back = texDesgaste(matWallpaper(BQ.X1 - BQ.X0, -BQ.Y0, { seed: 3, motif: 'damasco', c: [204, 176, 140], cell: 30 }), { ao: [26, 30, 36, 36], mugre: 34, regueros: 4, rozaduras: { y: 200, h: 14 }, seed: 4 });
  BQX.left = texDesgaste(matAshlar(BQ.ZB - BQ.ZF, -BQ.Y0, { seed: 5 }), { ao: [20, 30, 0, 40], mugre: 40, seed: 6 });
  BQX.right = texDesgaste(matMetalPanel(BQ.ZB - BQ.ZF, -BQ.Y0 - 90, { seed: 7, c: [88, 110, 104] }), { ao: [20, 0, 40, 0], regueros: 6, seed: 8 });
  BQX.rightLo = matTile(BQ.ZB - BQ.ZF, 90, { seed: 9, size: 14, cols: (i, j) => (i + j) % 7 === 0 ? [60, 90, 120] : [226, 230, 224] });
  BQX.ceil = texDesgaste(matWood(BQ.X1 - BQ.X0, BQ.ZB - BQ.ZF, { seed: 10, c: [120, 92, 66], plank: 22 }), { ao: [40, 40, 50, 50], manchas: 8, seed: 11 });
  BQX.velvet = matVelvet(170, 230, { seed: 12, c: [120, 28, 44] }); BQX.caja = matWood(120, 60, { seed: 13, c: [160, 120, 80], plank: 60 });
  for (const [T, k] of [[BQX.back, .25], [BQX.left, .3], [BQX.right, .3], [BQX.floor, .2], [BQX.ceil, .45]]) texShade(T, [80, 70, 100], k);
  /* exterior */
  BQX.cobble = texDesgaste(matCobble(2600, 700, { seed: 21, path: [1300, 0, 1300, 700, 500], d: 1 }), { ao: [0, 0, 60, 60], seed: 22 });
  BQX.sand = matSand(2600, 500, { seed: 23, path: [200, 480, 2400, 40], d: .9 }); BQX.wet = matSand(2600, 120, { seed: 24, wet: true });
  BQX.tiles = matRoofTiles(420, 200, { seed: 25 }); BQX.brick = texDesgaste(matBrick(420, 260, { seed: 26 }), { ao: [0, 0, 20, 20], mugre: 50, seed: 27 });
}
function bqInterior(t, u) {
  SOL.on = 0; lightsBegin(); T0();
  camSet({ x: lerp(-120, 120, u / 20), y: -150, z: lerp(-60, 40, u / 20), zoom: .9, ty: 40 });
  fill('#000');
  hplane(BQX.ceil, BQ.X0, BQ.X1, BQ.ZF, BQ.ZB, BQ.Y0); hplane(BQX.floor, BQ.X0, BQ.X1, BQ.ZF - 200, BQ.ZB, 0);
  vplane(BQX.back, [BQ.X0, BQ.ZB], [BQ.X1, BQ.ZB], BQ.Y0, 0); vplaneC(BQX.left, [BQ.X0, BQ.ZF], [BQ.X0, BQ.ZB], BQ.Y0, 0);
  vplaneC(BQX.right, [BQ.X1, BQ.ZB], [BQ.X1, BQ.ZF], BQ.Y0, -90); vplaneC(BQX.rightLo, [BQ.X1, BQ.ZB], [BQ.X1, BQ.ZF], -90, 0);
  /* la ventana del fondo (de noche: la calle con una farola) y la cortina de terciopelo */
  { const [a, b] = [-620, -380], z = BQ.ZB - .5, P = poly3([[a, -250, z], [b, -250, z], [b, -80, z], [a, -80, z]]); if (P) { ctx.fillStyle = 'rgb(26,30,52)'; ctx.fill(P); } reflejoVidrio([[a, -250, z], [b, -250, z], [b, -80, z], [a, -80, z]], { sky: [160, 180, 210], band: .3 + .1 * Math.sin(t) });
    const Q = poly3([[a - 8, -262, z], [b + 8, -262, z], [b + 8, -70, z], [a - 8, -70, z]]); if (Q) { ctx.strokeStyle = 'rgb(230,224,210)'; ctx.lineWidth = Math.max(1, 6 * PS(z)); ctx.stroke(Q); }
    vplane(BQX.velvet, [b + 10, BQ.ZB - 6], [b + 180, BQ.ZB - 6], -290, -40); }
  /* molduras, zócalos y rincones */
  cornisa3D([BQ.X0, BQ.ZB], [BQ.X1, BQ.ZB], BQ.Y0, { col: [222, 212, 190] }); cornisa3D([BQ.X0, BQ.ZF], [BQ.X0, BQ.ZB], BQ.Y0, { col: [222, 212, 190] });
  rinconSombra([BQ.X0, BQ.ZB], [BQ.X1, BQ.ZB]); rinconSombra([BQ.X0, BQ.ZF], [BQ.X0, BQ.ZB]); rinconSombra([BQ.X1, BQ.ZB], [BQ.X1, BQ.ZF]);
  zocalo3D([BQ.X0, BQ.ZB], [BQ.X1, BQ.ZB], { col: [92, 66, 46], h: 10 }); zocalo3D([BQ.X0, BQ.ZF], [BQ.X0, BQ.ZB], { col: [92, 66, 46], h: 10 });
  /* muebles con sombra, la olla que humea, la gotera, las lámparas y el polvo, en la lista */
  put(600, () => mueble3D({ x0: -300, x1: -120, y0: -70, y1: 0, z0: 560, z1: 640 }, { front: BQX.caja, top: [184, 146, 100], left: [120, 88, 60], right: [120, 88, 60] }));
  put(520, () => { mueble3D({ x0: 300, x1: 420, y0: -90, y1: 0, z0: 480, z1: 560 }, { front: [70, 96, 110], top: [96, 124, 140], left: [50, 70, 84], right: [50, 70, 84] }); humoSube(t, 360, -92, 520, { n: 7, h: 110, r: 22, a: .28, wx: 20 }); });
  put(900, () => mueble3D({ x0: -60, x1: 160, y0: -46, y1: 0, z0: 860, z1: 940 }, { front: [150, 112, 70], top: [176, 136, 88], left: [120, 88, 54], right: [120, 88, 54] }));
  put(700, () => goteraCae(t, 220, BQ.Y0, 0, 700, 2.6, .4));
  for (const L of BQ_LAMPS) put(L.z - 1, () => lamparaColgante(t, { ...L, k: L.kind === 'fluor' ? parpadeo(t, 3, 'fluor') : L.kind === 'bombilla' ? parpadeo(t, 5, 'bombilla') : 1 }));
  polvoSala(t, { x0: BQ.X0, x1: BQ.X1, y0: BQ.Y0 + 10, y1: -5, z0: BQ.ZF, z1: BQ.ZB }, { n: 220 });
  flush(); for (const L of BQ_LAMPS) conoVol({ x: L.x, y: L.y + (L.r ?? 10) * .8, z: L.z, r0: L.r ?? 12, rf: L.rf, yf: 0, col: L.col, k: .8, vol: .12 });
  lightsComp(0); postFx(t, { tone: [255, 244, 228], vig: .55 });
}
const BQ_FAROLAS = [[-700, 700], [100, 560], [900, 760]];
function bqExterior(t, u) {
  SOL.on = 0; lightsBegin(); T0(); const hour = lerp(5, 23, u / 20), L = cieloHora(hour);
  camSet({ x: lerp(-200, 200, u / 20), y: -200, z: 0, zoom: .7, ty: 130 });
  fill('#000'); cieloVivo(t, { hour, nubes: 6 });
  /* la casita con tejas y ladrillo, al fondo */
  { const z = 1400; vplane(BQX.brick, [-380, z], [40, z], -260, 0); const P = poly3([[-400, -260, z - 10], [60, -260, z - 10], [-170, -400, z + 120]]); if (P) { ctx.fillStyle = 'rgb(120,64,44)'; ctx.fill(P); } vplane(BQX.tiles, [-400, z - 10], [60, z - 10], -400, -255); humoSube(t, -300, -420, z + 40, { n: 9, h: 220, r: 50, a: .22 * (1 - L.night * .5), wx: 90, col: mixc([230, 230, 226], [60, 60, 90], L.night) }); }
  /* el mar: una franja de pantalla desde el horizonte hasta la orilla (un rectángulo finito se vería estrecharse hacia el horizonte) */
  { const hz = PJ(0, 0, 1e6)[1], sh = PJ(0, 0, 1620)[1]; ctx.fillStyle = cssc(mixc([70, 130, 170], [20, 30, 60], L.night)); ctx.fillRect(-SW, hz - 1, SW * 2, sh - hz + 2); ctx.fillStyle = 'rgba(240,244,248,.3)'; ctx.fillRect(-SW, sh - 4, SW * 2, 4); }
  hplane(BQX.sand, -2600, 2600, 1000, 1500, 0); hplane(BQX.wet, -2600, 2600, 1500, 1620, 0); hplane(BQX.cobble, -2600, 2600, 300, 1000, 0);
  rinconSombra([-1200, 1000], [1200, 1000], { h: 0, d: 30, a: .18 });
  brumaSuelo(t, { x0: -1400, x1: 1400, z0: 700, z1: 1500 }, { a: .22 * clamp(1 - (hour - 5) / 3) });
  for (const [x, z] of BQ_FAROLAS) put(z, () => { sombraContacto(x - 12, x + 12, z - 12, z + 12, { round: true, r: 16, a: .4 }); farola3D(t, x, z, { k: clamp((hour - 18.5) / 1.5) }); });
  put(1010, () => hierbaViento(t, -1200, 1200, 1000, { n: 40, h: 26 })); put(290, () => hierbaViento(t, -1200, 1200, 300, { n: 30, h: 20, dz: 10 }));
  hojasPut(t, { x0: -1000, x1: 1000, y0: -320, y1: 0, z0: 400, z1: 1200 }, { n: 16 });
  flush(); lightsComp(0); tint([90, 100, 170], L.night * .45); lightsComp(1); postFx(t, { tone: [255, 246, 232], vig: .5 });
}
const FILM = {
  DUR: 40, CHAPTERS: [[0, 'Interior'], [20, 'Exterior']], fonts: ['20px "Bebas Neue"', '700 20px "Caveat"', '20px "Space Mono"'], playLabel: '▶ Ver el banco',
  load: [['Pintando los materiales…', () => bqPaint()]],
  draw(t) { if (t < 20) bqInterior(t, t); else bqExterior(t, t - 20); const hud = document.getElementById('hud'); if (hud) hud.textContent = t < 20 ? 'interior · materiales, molduras, lámparas, gotera, polvo' : `exterior · ${lerp(5, 23, (t - 20) / 20).toFixed(1)} h`; },
};
function fill(c) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
bootFilm();
