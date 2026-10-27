/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LOS LUGARES DE LA SERIE (todos los decorados hechos, para pasear por ellos)
   Se suman a ZONAS sin tocar su código: cada uno es el decorado de una película, con su franja para andar y su cámara.
     · por la plaza: EL TEATRO PRINCIPAL (Ramiro pisa las tablas, a 1,10 m sobre la sala) y, detrás, ENTRE BAMBALINAS;
     · por la calle Almagre: la cocina de BRASA Y BRUMA, EL ESTUDIO DE TEO, EL 4.º B (el piso de Fermín) y el HOTEL MEDIALUNA
       (con su azotea, donde Lola tiene la antena);
     · más allá de la Ribera, por el camino del oeste: LA MANSIÓN ULLOA (el jardín y siete salas, con sus tres fantasmas).
   Cada uno se pinta la primera vez que se entra (pinta), con el fundido en negro y un rótulo; luego queda pintado.
   Las guaridas de los villanos y lo que aún no ha pasado en el primer año (la casita de Tito llega con «Algo que traer»)
   salen en el mapa con candado: GUARIDAS. Se abrirán con los episodios jugables.
   Cámaras: fr() pone la cámara en z 0; con cam.cz va en esa z (el teatro, desde la platea) y con cam.sigue va a esa
   distancia por delante de Ramiro (el jardín de la mansión, que es muy hondo). suelo: la altura del suelo sobre y 0
   (las tablas del teatro): todo lo del juego se dibuja con la cámara bajada esa altura.
   ===================================================================== */
const frZ = (x, cz, zc, zoom, yc, sy, cy = -150) => ({ x, y: cy, z: cz, zoom, ty: sy - (yc - cy) * FOC * zoom / Math.max(50, zc - cz) });
/* lo del juego sobre un suelo alto: cada dibujo con la cámara más baja (es lo mismo que subirlo, también en perspectiva) */
const elevado = (items, dy) => put_ => items((z, f) => put_(z, () => { CAM.y += dy; try { f(); } finally { CAM.y -= dy; } }));
/* una sala de la mansión: x de x0 a x1, la fachada en z 0 detrás de la cámara, el fondo en zb */
const salaUlloa = (id, R, nombre, sub, o = {}) => ({ nombre, sub, interior: true, ulloa: true, x0: R.x0 + 70, x1: R.x1 - 70, z0: o.z0 ?? 170, z1: o.z1 ?? Math.min(R.zb - 230, 620),
  cam: { cz: -330, zc: 420, zoom: o.zoom ?? 1.9, yc: -60, sy: 150, cy: -200 }, cx: o.cx ?? [R.x0 + 380, R.x1 - 380], amb: 'mansion', musica: 'mansion', pinta: 'ulloa', block: o.block,
  draw: (t, items) => ULLOA.salaJuego(t, id, items, { room: o.room ? o.room(t) : {}, night: .74 }) });
Object.assign(ZONAS, {
  teatro: { nombre: 'EL TEATRO PRINCIPAL', sub: 'SOBRE LAS TABLAS', interior: true, x0: -900, x1: 900, z0: 1620, z1: 2300, suelo: 110,
    cam: { cz: 1330, zc: 1900, zoom: 1.6, yc: -60, sy: 140, cy: -300 }, cx: [-420, 420], amb: 'teatro', musica: 'teatro', pinta: 'teatro',
    abajo: { a: 'plaza', x: 1700, z: 860 },
    draw: (t, items) => drawTeatro(t, { items: elevado(items, 110), curtain: 1, house: .35, wash: { col: [255, 236, 210], k: .55 }, screen: 'logo', foot: .8, audience: false, ...(G.zonaOpt.teatro || {}) }) },
  bastidores: { nombre: 'ENTRE BAMBALINAS', sub: 'EL TEATRO PRINCIPAL', interior: true, x0: -1050, x1: 1050, z0: 430, z1: 960, cam: { zc: 680, zoom: 2.2, yc: -60, sy: 150 }, cx: [-750, 750],
    amb: 'teatro', musica: 'teatro', pinta: 'teatro',
    draw: (t, items) => drawBastidores(t, { items, murmur: 0, cue: 'verde' }) },
  cocina: { nombre: 'BRASA Y BRUMA', sub: 'LA COCINA', interior: true, x0: -620, x1: 720, z0: 250, z1: 400, cam: { zc: 330, zoom: 1.3, yc: -60, sy: 110 }, cx: [-250, 350],
    amb: 'cocina', musica: 'cocina', pinta: 'cocina',
    draw: (t, items) => drawCocina(t, { items }) },
  estudio: { nombre: 'EL ESTUDIO DE TEO', sub: 'CALLE ALMAGRE, 3', interior: true, x0: -500, x1: 640, z0: 360, z1: 570, cam: { zc: 470, zoom: 1.6, yc: -60, sy: 115 }, cx: [-200, 340],
    amb: 'casa', musica: 'casa', pinta: 'estudio',
    draw: estudioDia },
  piso: { nombre: 'EL CUARTO B', sub: 'EL PISO DE FERMÍN', interior: true, x0: -290, x1: 300, z0: 160, z1: 470, cam: { zc: 330, zoom: 1.6, yc: -60, sy: 115 }, cx: [-120, 130],
    amb: 'casa', musica: 'casa', pinta: 'piso',
    draw: (t, items) => drawPiso(t, { items, night: G.hora > 19 || G.hora < 7 ? .5 : 0, lamp: 1, tv: 0 }) },
  hotel: { nombre: 'HOTEL MEDIALUNA', sub: 'LA RECEPCIÓN', interior: true, x0: -400, x1: 400, z0: 300, z1: 520, cam: { zc: 420, zoom: 1.6, yc: -60, sy: 120 }, cx: [-150, 150],
    amb: 'casa', musica: 'casa', pinta: 'hotel',
    draw: (t, items) => drawHotel(t, { items, outside: [255, 236, 200], radioOn: true }) },
  azotea: { nombre: 'LA AZOTEA DEL MEDIALUNA', sub: 'LA ANTENA DE LOLA', x0: -700, x1: 700, z0: 380, z1: 700, cam: { zc: 540, zoom: 1.9, yc: -60, sy: 150 }, cx: [-300, 300],
    amb: 'calle', musica: 'casa', pinta: 'hotel',
    draw: (t, items) => drawAzotea(t, { items, night: G.hora > 19.5 || G.hora < 6.5, cityLit: .5, mast: 520, lights: G.hora > 19, kit: { on: true, ant: .6 } }) },
  ulloa: { nombre: 'LA MANSIÓN ULLOA', sub: 'EL JARDÍN DE LOS FANTASMAS', x0: -1500, x1: 1500, z0: -1750, z1: -330, block: [[-900, -1150, 170]],
    cam: { sigue: 800, zc: 0, zoom: 1.7, yc: -60, sy: 160, cy: -170 }, cx: [-900, 900], amb: 'mansion', musica: 'mansion', pinta: 'ulloa',
    der: { a: 'ribera', x: -2400 },
    draw: (t, items) => ULLOA.mansionJuego(t, items) },
  vestibulo: salaUlloa('ves', ULLOA.VES, 'EL VESTÍBULO', 'LA MANSIÓN ULLOA', { z1: 520, cx: [-80, 80] }),
  biblioteca: salaUlloa('bib', ULLOA.BIB, 'LA BIBLIOTECA', 'LA MANSIÓN ULLOA', { room: t => ({ fire: 1 }) }),
  comedor: salaUlloa('com', ULLOA.COM, 'EL COMEDOR', 'LA MANSIÓN ULLOA', { room: t => ({ candles: .9 }) }),
  musica: salaUlloa('mus', ULLOA.MUS, 'EL SALÓN DE MÚSICA', 'LA MANSIÓN ULLOA'),
  galeria: salaUlloa('gal', ULLOA.GAL, 'LA GALERÍA DE RETRATOS', 'LA MANSIÓN ULLOA', { z0: 140, z1: 300 }),
  alcoba: salaUlloa('alc', ULLOA.ALC, 'LA ALCOBA', 'LA MANSIÓN ULLOA', { cx: [-20, 20] }),
  sotano: salaUlloa('sot', ULLOA.SOT, 'EL SÓTANO', 'LA MANSIÓN ULLOA (CON UN PALMO DE AGUA)'),
});
/* la Ribera sigue hacia el oeste: el camino de la Mansión Ulloa */
ZONAS.ribera.izq = { a: 'ulloa', x: 1450, z: -600 };
/* ---------- pintar al entrar (una vez) ---------- */
const PINTURAS = {
  teatro: ['ENCENDIENDO EL TEATRO PRINCIPAL', [() => teatroPaint()]],
  cocina: ['PULIENDO EL ACERO DE BRASA Y BRUMA', [() => cocinaPaint()]],
  estudio: ['ABRIENDO LA PERSIANA DE TEO', [() => estudioNochePaint()]],
  piso: ['ORDENANDO EL CUARTO B', [() => pisoPaint()]],
  hotel: ['ENCENDIENDO EL NEÓN DEL MEDIALUNA', [() => hotelPaintJuego(), () => azoteaPaint()]],
  ulloa: ['DESPERTANDO A LOS ULLOA', ['vestPaint', 'bibPaint', 'comPaint', 'musPaint', 'galPaint', 'alcPaint', 'sotPaint', 'fachadaPaint'].map(f => () => ULLOA[f]())],
};
const PINTADO = {};
/* el hotel de «Frecuencia Medialuna»: su vestíbulo (cuadros, plantas, el sofá) va en el ámbito MEDIALUNA, porque su vestibuloPaint
   se llama igual que el de «Planta 99»; aquí se pinta lo mismo que hotelPaint, con el bueno */
function hotelPaintJuego() {
  HLX.front = paintHotelFront();
  HLX.wall = paintWallpaper(880, 290, [150, 92, 96], 881); HLX.wallS = paintWallpaper(670, 290, [136, 82, 88], 882);
  HLX.wains = matWood(880, 90, { seed: 883, c: [90, 56, 40], plank: 90 }); HLX.floor = matParquet(880, 670, { seed: 884 }); HLX.ceil = matPlaster(880, 670, { seed: 885, c: [220, 200, 180] });
  HLX.keys = paintKeyBoard(); HLX.walnut = matWood(380, 80, { seed: 886, c: [110, 64, 40], plank: 80 });
  for (const T_ of [HLX.wall, HLX.wallS, HLX.floor]) texShade(T_, [150, 100, 90], .2);
  MEDIALUNA.vestibuloPaint();
}
function lobbyDecor(t, o) { return MEDIALUNA.lobbyDecor(t, o); }
/* PINTADO[k]: cuántos pasos lleva; el fundido pinta uno por paso de simulación (y enseña cuánto falta), asegura() los que queden */
const porPintar = z => { const k = ZONAS[z] && ZONAS[z].pinta; return k && (PINTADO[k] || 0) < PINTURAS[k][1].length ? k : null; };
function pintaPaso(k) { const i = PINTADO[k] || 0; PINTURAS[k][1][i](); PINTADO[k] = i + 1; return (i + 1) / PINTURAS[k][1].length; }
function asegura(z) { let k; while ((k = porPintar(z))) pintaPaso(k); }
/* el estudio de Teo: el de «¿Para llevar?» (los muebles de la noche), con el sol de la mañana del primer capítulo; de noche, su neón */
/* el polvo del motor (dustPut) parpadea con el reloj de la película, T: aquí es el del mundo */
let T = 0;
function estudioDia(t, items) {
  T = t;
  const noche = G.hora > 20 || G.hora < 6.5; estudioSol(noche); SOL.on = 1; SOL.ambA = noche ? .25 : 0; lightsBegin(); T0();
  drawEstudioN(t, { items, lamp: noche ? 1 : 0, clock: horaTxt(G.hora), clockBlink: false });
  if (noche) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(150,156,206)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  lightsComp(0);
}
/* ---------- las puertas y los postes que llevan a cada sitio ----------
   un poste indicador (en las calles: las puertas de verdad quedan al fondo, tras la calzada) o una puerta en un interior */
const VIAS = {
  plaza: [{ x: 1700, z: 880, a: 'teatro', ax: 0, az: 1650, rotulo: 'TEATRO PRINCIPAL', col: [150, 30, 44] }],
  calle: [{ x: 6700, z: 470, a: 'cocina', ax: 650, az: 330, rotulo: 'BRASA Y BRUMA', col: [40, 40, 46] }, { x: 8300, z: 470, a: 'estudio', ax: 560, az: 420, rotulo: 'PORTAL 3 · TEO', col: [120, 70, 46] },
    { x: 8850, z: 470, a: 'piso', ax: -250, az: 300, rotulo: 'PORTAL 4 · CUARTO B', col: [96, 60, 110] }, { x: 10700, z: 470, a: 'hotel', ax: -330, az: 400, rotulo: 'HOTEL MEDIALUNA', col: [60, 40, 90] }],
  ribera: [{ x: -2250, z: 620, a: 'ulloa', ax: 1400, az: -600, rotulo: 'MANSIÓN ULLOA ←', col: [60, 56, 70], soloPoste: true }],
};
/* las salidas de los interiores nuevos (y de una sala a otra en la mansión) */
const SALIDAS = {
  teatro: [{ x: 880, z: 1900, label: 'IR ENTRE BAMBALINAS', a: 'bastidores', ax: 0, az: 900 }, { x: -880, z: 1700, label: 'BAJAR A LA PLAZA', a: 'plaza', ax: 1700, az: 820 }],
  bastidores: [{ x: 0, z: 960, label: 'SALIR AL ESCENARIO', a: 'teatro', ax: 700, az: 1900 }],
  cocina: [{ x: 680, z: 400, label: 'SALIR A LA CALLE', a: 'calle', ax: 6700, az: 520 }],
  estudio: [{ x: 600, z: 560, label: 'SALIR A LA CALLE', a: 'calle', ax: 8300, az: 520 }],
  piso: [{ x: -260, z: 470, label: 'SALIR A LA CALLE', a: 'calle', ax: 8850, az: 520 }],
  hotel: [{ x: -380, z: 420, label: 'SALIR A LA CALLE', a: 'calle', ax: 10700, az: 520 }, { x: 380, z: 500, label: 'SUBIR A LA AZOTEA', a: 'azotea', ax: 0, az: 420 }],
  azotea: [{ x: 0, z: 380, label: 'BAJAR A LA RECEPCIÓN', a: 'hotel', ax: 300, az: 460 }],
  ulloa: [{ x: 0, z: -360, label: 'ENTRAR EN LA MANSIÓN', a: 'vestibulo', ax: 0, az: 200 }],
  vestibulo: [{ x: 0, z: 170, label: 'SALIR AL JARDÍN', a: 'ulloa', ax: 0, az: -420 }, { x: -370, z: 400, label: 'A LA BIBLIOTECA', a: 'biblioteca', ax: 450, az: 400 }, { x: 370, z: 400, label: 'AL COMEDOR', a: 'comedor', ax: -450, az: 400 },
    { x: 0, z: 520, label: 'SUBIR LA ESCALERA', a: 'galeria', ax: 0, az: 200 }, { x: -330, z: 230, label: 'BAJAR AL SÓTANO', a: 'sotano', ax: -620, az: 300 }],
  biblioteca: [{ x: 520, z: 400, label: 'AL VESTÍBULO', a: 'vestibulo', ax: -300, az: 400 }],
  comedor: [{ x: -520, z: 400, label: 'AL VESTÍBULO', a: 'vestibulo', ax: 300, az: 400 }],
  galeria: [{ x: 0, z: 140, label: 'BAJAR AL VESTÍBULO', a: 'vestibulo', ax: 0, az: 470 }, { x: -570, z: 220, label: 'AL SALÓN DE MÚSICA', a: 'musica', ax: 450, az: 400 }, { x: 570, z: 220, label: 'A LA ALCOBA', a: 'alcoba', ax: -200, az: 400 }],
  musica: [{ x: 520, z: 400, label: 'A LA GALERÍA', a: 'galeria', ax: -450, az: 220 }],
  alcoba: [{ x: -270, z: 400, label: 'A LA GALERÍA', a: 'galeria', ax: 450, az: 220 }],
  sotano: [{ x: -720, z: 300, label: 'SUBIR AL VESTÍBULO', a: 'vestibulo', ax: -260, az: 260 }],
};
function viasZona(L) {
  for (const V of VIAS[G.zona] || []) L.push({ x: V.x, z: V.z + 40, label: V.soloPoste ? `IR A LA ${ZONAS[V.a].nombre.replace(/^LA /, '')}` : `ENTRAR: ${ZONAS[V.a].nombre}`, r: 90, rz: 80,
    actor: { z: V.z, draw: () => posteDraw(V.x, V.z, V.rotulo, V.col) }, accion: () => { sfxPuerta(); cambiaZona(V.a, V.ax, V.az); } });
  for (const S of SALIDAS[G.zona] || []) L.push({ x: S.x, z: S.z, label: S.label, r: 110, rz: 90, actor: { z: S.z + 1, draw: () => salidaDraw(S.x, S.z) }, accion: () => { sfxPuerta(); cambiaZona(S.a, S.ax, S.az); } });
}
/* el poste: hierro verde de Almagre, un rótulo con el color del sitio y una flecha */
function posteDraw(x, z, rotulo, col) {
  box3({ x0: x - 5, x1: x + 5, y0: -250, y1: 0, z0: z - 5, z1: z + 5 }, { front: [40, 70, 56], left: [30, 54, 44], top: [60, 96, 76] });
  const w = Math.max(150, rotulo.length * 15 + 30), P = poly3([[x - w / 2, -250, z - 7], [x + w / 2, -250, z - 7], [x + w / 2, -200, z - 7], [x - w / 2, -200, z - 7]]);
  if (P) { ctx.fillStyle = cssc(col); ctx.fill(P); ctx.strokeStyle = 'rgb(236,214,150)'; ctx.lineWidth = Math.max(1, 2 * PS(z)); ctx.stroke(P); }
  const c = toPx(PJ(x, -225, z - 8)), k = PS(z) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(246,236,206)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${Math.max(7, Math.round(19 * k))}px "Space Mono", monospace`; ctx.fillText(rotulo, c[0], c[1]); ctx.restore(); T0();
  box3({ x0: x - 16, x1: x + 16, y0: -8, y1: 0, z0: z - 16, z1: z + 16 }, { front: [40, 70, 56], top: [60, 96, 76] });
}
/* la salida de un interior: un felpudo con una flecha que brilla un poco */
function salidaDraw(x, z) { const q = [PJ(x - 60, -.5, z - 30), PJ(x + 60, -.5, z - 30), PJ(x + 60, -.5, z + 30), PJ(x - 60, -.5, z + 30)]; ctx.fillStyle = 'rgba(120,80,50,.75)'; ctx.fill(pPolys([q])); cosaBrillo(x, 4, z, '255,236,180'); }
/* ---------- las guaridas: en el mapa, con candado, y el episodio que las abrirá ---------- */
const GUARIDAS = [
  ['LA GUARIDA DEL DOCTOR BEIGE', 'LICENCIA PARA GRAZNAR'], ['LA ISLA DEL DOCTOR BEIGE', 'LICENCIA PARA GRAZNAR'], ['EL CRÁTER DEL BARÓN SECAMANOS', 'SOLO SE NADA DOS VECES'],
  ['CIUDAD REJILLA Y RADIO MEDIALUNA', 'FRECUENCIA MEDIALUNA'], ['LA PLANTA 30 DE SINERGIA', 'FERMÍN, SIN SUSTOS'], ['LA JUNTA DE REJILLA', 'DESDE REJILLA CON AMOR'],
  ['EL BALNEARIO DE TÉMPANO', 'AL SERVICIO SECRETO DEL ESTANQUE'], ['LA TORRE DE LA PLANTA 99', 'PLANTA 99'], ['LA BÓVEDA DEL PATO DE ORO', 'EL PATO DE ORO'],
  ['LA PRESA Y A.L.M.A.', 'AGUA PASADA'], ['LA CASITA DE TITO (AÚN NO HA LLEGADO)', 'ALGO QUE TRAER'],
];
