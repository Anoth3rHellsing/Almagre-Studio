/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LAS ZONAS DE ALMAGRE (sin mapa: se sale por un extremo y se entra por el otro)
   De oeste a este:  LA RIBERA ⇄ LA PLAZA MAYOR ⇄ LA CALLE ALMAGRE ⇄ EL PARQUE DEL INVERNADERO ⇄ LA PLAYA
   Y por dentro: Molienda Reserva (cruzando la calle), el cuartel de A.G.U.A. (bajo el estanque del parque)
   y la Reserva Natural (la puerta del Invernadero).
   Cada zona es el mapa de una película, sin tocar su código:
     · la Ribera, la Plaza, la Playa y la Reserva: mapas/src (zonas compartidas);
     · la calle y el parque: «Entre el Vapor y el Bit» (vapor-y-bit/src/40_calle.js, 43_parque.js, 44_escena3.js);
     · Molienda: «¿Para llevar?» (para-llevar/src/10_molienda.js); el cuartel: «Licencia para graznar» (graznar/src/20_cuartel.js).
   Por zona: la franja donde se anda (x0…x1, z0…z1) y lo que la bloquea, la cámara (fr: profundidad del sujeto, zoom, altura
   y posición en pantalla; con followZ la cámara avanza con Ramiro hacia el fondo), lo que hay en cada borde, las puertas,
   el ambiente y la música.
   ===================================================================== */
const ZONAS = {
  ribera: { nombre: 'LA RIBERA', sub: 'A LAS AFUERAS', x0: -2450, x1: 2600, z0: 560, z1: 940, cam: { zc: 740, zoom: 1.5, yc: -60, sy: 180 },
    der: { a: 'plaza', x: -2950 }, amb: 'rio', musica: 'ribera',
    draw: (t, items) => drawRibera(t, { items, house: 'gone', hour: G.hora, mist: G.hora < 8 ? .5 : 0, fish: true, fireflies: G.hora > 20 ? 1 : 0, ...(G.zonaOpt.ribera || {}) }) },
  plaza: { nombre: 'LA PLAZA MAYOR', sub: 'EL AYUNTAMIENTO', x0: -3000, x1: 3000, z0: 430, z1: 900, block: [[0, 1000, 400]], cam: { zc: 660, zoom: 1.4, yc: -60, sy: 180 },
    izq: { a: 'ribera', x: 2450 }, der: { a: 'calle', x: 5050 }, amb: 'calle', musica: 'plaza',
    draw: (t, items) => drawPlaza(t, { items, ren: 1, hour: G.hora, night: clamp((G.hora - 19) / 1.5), lit: .8, ...(G.zonaOpt.plaza || {}) }) },
  calle: { nombre: 'LA CALLE ALMAGRE', sub: 'MOLIENDA, ENFRENTE', x0: 5000, x1: 11300, z0: 470, z1: 640, cam: { zc: 560, zoom: 1.5, yc: -60, sy: 180 },
    izq: { a: 'plaza', x: 2950 }, der: { a: 'parque', x: 1550 }, amb: 'calle', musica: 'calle',
    draw: (t, items) => drawCalle(t, { items, teoX: () => G.R.x }) },
  parque: { nombre: 'EL PARQUE DEL INVERNADERO', sub: 'EL ESTANQUE', x0: 1500, x1: 9650, z0: 450, z1: 640, cam: { zc: 545, zoom: 1.5, yc: -60, sy: 180 },
    izq: { a: 'calle', x: 11250 }, der: { a: 'playa', x: -2550 }, amb: 'parque', musica: 'parque',
    /* el parque no tiene gancho de personajes: se meten en la lista de profundidad antes de llamarlo (su único flush los ordena) */
    draw: (t, items) => { items(put); drawParque(t, { teo: () => ({ hide: true }), duck: patosEstanque, night: G.hora >= 19.5 || G.hora < 6 }); } },
  playa: { nombre: 'LA PLAYA', sub: 'EL PASEO MARÍTIMO', x0: -2600, x1: 2800, z0: 600, z1: 1100, block: [[900, 1150, 160]], cam: { zc: 850, zcam: 440, zoom: 1.0, yc: -60, sy: 180 },
    izq: { a: 'parque', x: 9500 }, amb: 'mar', musica: 'playa',
    draw: (t, items) => drawPlaya(t, { items, ren: 1, sunset: clamp((G.hora - 17) / 3), ...(G.zonaOpt.playa || {}) }) },
  molienda: { nombre: 'MOLIENDA RESERVA', sub: 'CAFÉ', interior: true, x0: -540, x1: 700, z0: 440, z1: 600, cam: { zc: 560, zoom: 1.7, yc: -60, sy: 180 }, cx: [-250, 400],
    izq: { a: 'calle', x: CA.END - 230, z: 600, puerta: true }, amb: 'cafe', musica: 'cafe',
    draw: (t, items) => drawCafe(t, { items, custo: [], ivan: { x: -1e5, z: 600, f: {} }, startle: () => false }) },
  cuartel: { nombre: 'CUARTEL DE A.G.U.A.', sub: 'BAJO EL ESTANQUE', interior: true, x0: -520, x1: 560, z0: 420, z1: 760, block: [[380, 690, 120]], cam: { zc: 560, zoom: 1.6, yc: -60, sy: 170 }, cx: [-200, 200],
    amb: 'cuartel', musica: 'cuartel',
    draw: (t, items) => drawCuartel(t, { items, screen: () => G.pantalla || 'logo' }) },
  reserva: { nombre: 'LA RESERVA NATURAL', sub: 'DENTRO DEL INVERNADERO', interior: true, x0: -330, x1: 330, z0: 300, z1: 1260, cam: { zc: 620, zoom: 1.6, yc: -60, sy: 190, followZ: true }, cx: [-120, 120],
    abajo: { a: 'parque', x: 6600, z: 600 }, amb: 'parque', musica: 'reserva',
    draw: (t, items) => drawReserva(t, { items, ren: 1, dusk: clamp((G.hora - 18) / 3) }) },
};
const ZN = () => ZONAS[G.zona];
/* Valeria, de pie sobre el mostrador de Molienda (como en «Frecuencia Medialuna» y «Un alcalde de copa») */
const VALC = { x: 340, y: 105, z: 712 };
/* Ramiro (y las gotas) no salen de la franja ni pisan lo que bloquea (círculos en x·z: la fuente, la torre del socorrista) */
function zonaLimita(A) {
  const Z = ZN(); A.x = clamp(A.x, Z.x0, Z.x1); A.z = clamp(A.z, Z.z0, Z.z1);
  for (const [bx, bz, r] of Z.block || []) { const dx = A.x - bx, dz = (A.z - bz) * 1.6, d = Math.hypot(dx, dz); if (d < r) { const k = r / (d || 1); A.x = bx + dx * k; A.z = bz + dz * k / 1.6; } }
}
/* los topes de la cámara: en los exteriores frena a 2 m del borde (Ramiro sigue dentro del cuadro); los interiores dicen los suyos */
const camLim = Z => Z.cx || [Z.x0 + 200, Z.x1 - 200];
/* la cámara: sigue a Ramiro de lado (y, en la Reserva, hacia el fondo) dentro de los topes de la zona; zcam: la cámara adelantada a esa z */
function camZona(x, zR, k = 0) {
  const Z = ZN(), C = Z.cam, lim = camLim(Z), cx = clamp(x, lim[0], lim[1]), zc = C.zc - (C.zcam || 0);
  if (C.cz != null) return frZ(cx, C.cz, C.zc, C.zoom * (1 + k), C.yc - (Z.suelo || 0), C.sy, C.cy);
  if (C.sigue) return frZ(cx, zR - C.sigue, zR, C.zoom * (1 + k), C.yc, C.sy, C.cy);
  const c = fr(cx, zc, C.zoom * (1 + k), C.yc, C.sy);
  if (C.zcam) c.z = C.zcam;   // la playa: la cámara, sobre el paseo, por detrás de la barandilla (que así no tapa la arena)
  if (C.followZ) c.z = clamp(zR - C.zc + 120, -400, 700);
  return c;
}
/* los patos del estanque: Ramiro ya no está en el agua (anda por el camino); los patitos que vuelven nadan junto a la orilla */
function patosEstanque(t, i) {
  const vuelto = PRG.casos['003'] === 'cerrado';
  if (!vuelto) return { x: -1e5, z: 860, f: {}, k: 1, bob: 0 };
  const x = 3300 + i * 70 + Math.sin(t * .5 + i) * 60, z = 840 + Math.sin(t * .4 + i * 2) * 20;
  return { x, z, f: { chick: true, blink: (t * .3 + i) % 1 < .05 }, k: .55, flip: Math.sin(t * .5 + i) > 0, bob: Math.sin(t * 2.2 + i * 1.3) };
}
/* la hora del día en el reloj de la plaza y en el cielo (cada expediente pone la suya; pasear la hace correr despacio) */
const horaTxt = h => `${String(Math.floor(h) % 24).padStart(2, '0')}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')}`;
/* la noche donde el mapa no la trae (la calle, la playa, la Reserva) y el atardecer del parque antes de su noche:
   un velo que multiplica, azul de noche o naranja de tarde, encima de todo lo pintado y antes de la interfaz */
function nocheVelo(zona) {
  const h = G.hora; let k = 0, c = '60,72,130';
  if (zona === 'calle') k = clamp((h - 18.8) / 2.2) * .62;
  else if (zona === 'playa') k = clamp((h - 19.5) / 2) * .55;
  else if (zona === 'reserva') k = clamp((h - 20) / 2) * .45;
  else if (zona === 'parque' && h < 19.5) { k = clamp((h - 17.5) / 2) * .3; c = '255,170,120'; }
  if (k <= .01) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(${c},${k})`; ctx.fillRect(0, 0, W, H);
  if (c !== '255,170,120') { const p = devAt(G.R.x, 40, G.R.z), r = H * .45, g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); ctx.globalCompositeOperation = 'screen'; g.addColorStop(0, `rgba(255,214,150,${k * .35})`); g.addColorStop(1, 'rgba(255,214,150,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); }   // solo el cuadrado de la luz: rellenar todo el lienzo cuesta el doble
  ctx.restore(); T0();
}
