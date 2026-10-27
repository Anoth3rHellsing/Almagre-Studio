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
    draw: (t, items) => drawHotel(t, { items, outside: [255, 236, 200], radioOn: true, full: EPIS_HECHO('medialuna') || !!ML.completo }) },
  azotea: { nombre: 'LA AZOTEA DEL MEDIALUNA', sub: 'LA ANTENA DE LOLA', x0: -700, x1: 700, z0: 380, z1: 700, cam: { zc: 540, zoom: 1.6, yc: -60, sy: 150 }, cx: [-260, 260],
    amb: 'calle', musica: 'casa', pinta: 'hotel',
    draw: (t, items) => azoteaJuego(t, items) },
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
/* la calle de siempre pasa a ser la renovada */
ZONAS.calle.draw = (t, items) => drawCalleJuego(t, items);
/* lo que aún no se puede visitar: la azotea del Medialuna se abre en «Frecuencia Medialuna», cuando Lola tiene las piezas de la antena */
const CERRADOS = { azotea: () => !EPIS_HECHO('medialuna') && !(casoHoy() === 'E2' && PRG.f.mSubir) ? 'LA PUERTA DE LA AZOTEA ESTÁ CERRADA CON LLAVE. DOÑA PAZ: "AHÍ ARRIBA NO SUBE NADIE, CIELO. TODAVÍA."' : null };
/* ---------- pintar al entrar (una vez) ---------- */
const PINTURAS = {
  teatro: ['ENCENDIENDO EL TEATRO PRINCIPAL', [() => teatroPaint()]],
  cocina: ['PULIENDO EL ACERO DE BRASA Y BRUMA', [() => cocinaPaint()]],
  estudio: ['ABRIENDO LA PERSIANA DE TEO', [() => estudioNochePaint()]],
  piso: ['ORDENANDO EL CUARTO B', [() => pisoPaint()]],
  hotel: ['ENCENDIENDO EL NEÓN DEL MEDIALUNA', [() => azoteaPaint()]],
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
/* ---------- la calle Almagre renovada y las fachadas de la plaza ----------
   La calle es la de «Frecuencia Medialuna» y «Un alcalde de copa»: edificios con volumen (23_fachadas), con sus tiendas y una
   habitación de verdad detrás de cada ventana, Molienda con su fachada de siempre y el Hotel Medialuna con la suya (y su neón).
   Se entra como en Molienda: cruzando la calle hacia el edificio de enfrente (con su paso de cebra). Los portales de Teo y de
   Fermín son dos edificios de la calle con su puerta; el Teatro Principal y Brasa y Bruma, dos fachadas de la plaza. */
const CALLE_R = { blds: [], hotelW: [], portales: {} };
const PLAZA_R = { portales: {} };
/* convertir el edificio que cae en x en un portal: sin tienda ni escalinata, la puerta en el centro */
function portalEn(L, x, id, o = {}) {
  const B = L.find(B => x >= B.x && x < B.x + B.w) || L[0], S = FAC_STYLES[o.estilo || 'tenement'];
  for (const k of ['shopW', 'winsW', 'wins', 'door', 'signT', 'T', 'bays']) delete B[k];   // si ya estaba pintado (la plaza), se pinta otra vez
  Object.assign(B, { style: o.estilo || 'tenement', S, GH: FAC.GH, shop: null, awn: false, escape: o.escape ?? B.escape, portal: id }); B.nf = clamp(B.nf, S.floors[0], S.floors[1]); B.h = B.GH + B.nf * S.FL + 40;
  return B;
}
/* el rótulo que el sitio tiene de verdad, pintado sobre la puerta (el teatro, con su marquesina de bombillas) */
function rotuloPortal(B, txt_, o = {}) {
  const g = B.T.g, w = B.w, h = B.h, cx = w / 2, y1 = h - 280, rw = o.ancho ?? Math.max(260, txt_.length * 22 + 60), rh = o.alto ?? 60;
  g.fillStyle = o.fondo || 'rgb(34,30,30)'; g.fillRect(cx - rw / 2, y1 - rh, rw, rh); g.strokeStyle = o.borde || 'rgb(200,164,90)'; g.lineWidth = 4; g.strokeRect(cx - rw / 2 + 4, y1 - rh + 4, rw - 8, rh - 8);
  if (o.bombillas) { g.fillStyle = 'rgb(255,226,150)'; for (let x = cx - rw / 2 + 12; x < cx + rw / 2 - 6; x += 20) { g.beginPath(); g.arc(x, y1 - rh + 9, 4, 0, TAU); g.arc(x, y1 - 9, 4, 0, TAU); g.fill(); } }
  g.fillStyle = o.letra || 'rgb(240,214,150)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${o.tam ?? 30}px "Playfair Display", Georgia, serif`; g.fillText(txt_, cx, y1 - rh / 2 + 1);
}
function fachadasJuegoPaint() {
  hotelPaintJuego();
  const M = CAX.molienda, z = CA.ZF;
  const L = streetSpan(41, 3600, M.x - 30, { z }).concat(streetSpan(43, M.x + 930, HX - 450, { z }), streetSpan(47, HX + 450, 14600, { z }));
  CALLE_R.portales.estudio = portalEn(L, 6300, 'estudio'); CALLE_R.portales.piso = portalEn(L, 7700, 'piso', { escape: true });
  CALLE_R.blds = L.map(B => facadePaint(B));
  CALLE_R.hotelW = interiorsOf(HLX.front, HX, CA.ZF - 5, { seed: 7, tipo: 'dormitorio', inset: 0 });
  /* la plaza: el teatro a la derecha del Ayuntamiento y Brasa y Bruma a la izquierda */
  if (PZX.sides) { const S = PZX.sides, rehace = (x, id, o) => { const B = S.find(B => x >= B.x && x < B.x + B.w); if (!B) return null; const i = S.indexOf(B); portalEn([B], x, id, o); S[i] = facadePaint(B); return S[i]; };
    const T_ = rehace(1900, 'teatro', { estilo: 'deco' }); if (T_) { rotuloPortal(T_, 'TEATRO PRINCIPAL', { bombillas: true, alto: 74, fondo: 'rgb(120,20,34)', tam: 32 }); PLAZA_R.portales.teatro = T_; }
    const B_ = rehace(-1900, 'cocina', { estilo: 'loft' }); if (B_) { rotuloPortal(B_, 'Brasa y Bruma', { fondo: 'rgb(28,28,32)', letra: 'rgb(226,190,120)', tam: 34 }); PLAZA_R.portales.cocina = B_; } }
}
const puertaX = B => B.x + B.w / 2;
/* la calle en el juego: la renovada, con la noche en sus ventanas */
function drawCalleJuego(t, items) {
  const night = G.hora < 6.5 ? 1 : clamp((G.hora - 18.6) / 2), q = { night, lod: 'auto', frontZ: CA.ZF - 46 };
  drawCalle(t, { items, teoX: () => G.R.x,
    facades: () => { facadesDraw(CALLE_R.blds, t, q); bill(CAX.molienda.S, CAX.molienda.x, 0, CA.ZF); const mg = PJ(CAX.molienda.x + 450, -150, CA.ZF); LGT(mg[0], mg[1], 520 * PS(CA.ZF), '255,190,110', .55);
      const radio = EPIS_HECHO('medialuna') || !!ML.neon; hotelFacade(t, { night, lit: night > .3 || radio, litP: radio ? 1 : .5, neon: true, radioK: radio ? 1 : 0 }); },
    facadesMirror: () => { facadesMirror(CALLE_R.blds); billMirror(CAX.molienda.S, CAX.molienda.x, CA.ZF, .6); },
    floorFx: () => { aveAcera(); for (const x of entradasCalleX()) pasoCebra(x); } });
}
/* el paso de cebra delante de cada sitio al que se puede cruzar */
function pasoCebra(x) { if (Math.abs(x - CAM.x) > 2600) return; ctx.fillStyle = 'rgba(236,236,226,.82)'; for (let k = -3; k <= 3; k++) { const a = x + k * 56 - 20, P = poly3([[a, 14.5, CA.R0 + 30], [a + 34, 14.5, CA.R0 + 30], [a + 34, 14.5, CA.R1 - 30], [a, 14.5, CA.R1 - 30]]); if (P) ctx.fill(P); } }
const entradasCalleX = () => [puertaX(CALLE_R.portales.estudio || { x: 6000, w: 600 }), puertaX(CALLE_R.portales.piso || { x: 7400, w: 600 }), CA.END - 230, HX];
/* adónde se entra desde cada zona: [x de la puerta, ancho, etiqueta, zona, x y z al llegar] */
function entradasZona() {
  const C = CALLE_R.portales, P = PLAZA_R.portales;
  if (G.zona === 'calle') return [[puertaX(C.estudio), 160, 'CRUZAR AL PORTAL DE TEO', 'estudio', 560, 520], [puertaX(C.piso), 160, 'CRUZAR AL PORTAL DE FERMÍN (CUARTO B)', 'piso', -250, 420], [HX, 220, 'CRUZAR AL HOTEL MEDIALUNA', 'hotel', -360, 400]];
  if (G.zona === 'plaza') return [P.teatro && [puertaX(P.teatro), 200, 'ENTRAR EN EL TEATRO PRINCIPAL', 'teatro', -700, 1700], P.cocina && [puertaX(P.cocina), 200, 'ENTRAR EN BRASA Y BRUMA', 'cocina', 600, 380]].filter(Boolean);
  return [];
}
/* las salidas de los interiores nuevos (y de una sala a otra en la mansión) */
const SALIDAS = {
  teatro: [{ x: 880, z: 1900, label: 'IR ENTRE BAMBALINAS', a: 'bastidores', ax: 0, az: 900 }, { x: -880, z: 1700, label: 'SALIR A LA PLAZA', a: 'plaza', ax: 1900, az: 860 }],
  bastidores: [{ x: 0, z: 960, label: 'SALIR AL ESCENARIO', a: 'teatro', ax: 700, az: 1900 }],
  cocina: [{ x: 615, z: 400, label: 'SALIR A LA PLAZA', a: 'plaza', ax: -1900, az: 860 }],
  estudio: [{ x: 565, z: 560, label: 'SALIR A LA CALLE', a: 'calle', ax: 6300, az: 620 }],
  piso: [{ x: -250, z: 470, label: 'SALIR A LA CALLE', a: 'calle', ax: 7700, az: 620 }],
  hotel: [{ x: -390, z: 400, label: 'SALIR A LA CALLE', a: 'calle', ax: HX, az: 620 }, { x: 380, z: 500, label: 'SUBIR A LA AZOTEA', a: 'azotea', ax: 0, az: 420 }],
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
  const Z = ZN();
  for (const [x, w, label, a, ax, az] of entradasZona()) L.push({ x, z: Z.z1, label, r: w, rz: 60, actor: null, accion: () => entraEn(a, ax, az) });
  for (const S of SALIDAS[G.zona] || []) L.push({ x: S.x, z: S.z, label: S.label, r: 110, rz: 90, actor: null, accion: () => entraEn(S.a, S.ax, S.az) });
}
/* entrar en un sitio: si aún no se puede (la azotea antes de «Frecuencia Medialuna»), lo dice */
function entraEn(a, ax, az) { const cierre = CERRADOS[a] && CERRADOS[a](); if (cierre) { sfxNo(); decir([['narr', cierre]]); return; } sfxPuerta(); cambiaZona(a, ax, az); }
/* ---------- las guaridas: en el mapa, con candado, y el episodio que las abrirá ---------- */
const GUARIDAS = [
  ['LA GUARIDA DEL DOCTOR BEIGE', 'LICENCIA PARA GRAZNAR'], ['LA ISLA DEL DOCTOR BEIGE', 'LICENCIA PARA GRAZNAR'], ['EL CRÁTER DEL BARÓN SECAMANOS', 'SOLO SE NADA DOS VECES'],
  ['CIUDAD REJILLA Y RADIO MEDIALUNA', 'FRECUENCIA MEDIALUNA'], ['LA PLANTA 30 DE SINERGIA', 'FERMÍN, SIN SUSTOS'], ['LA JUNTA DE REJILLA', 'DESDE REJILLA CON AMOR'],
  ['EL BALNEARIO DE TÉMPANO', 'AL SERVICIO SECRETO DEL ESTANQUE'], ['LA TORRE DE LA PLANTA 99', 'PLANTA 99'], ['LA BÓVEDA DEL PATO DE ORO', 'EL PATO DE ORO'],
  ['LA PRESA Y A.L.M.A.', 'AGUA PASADA'], ['LA CASITA DE TITO (AÚN NO HA LLEGADO)', 'ALGO QUE TRAER'],
];
