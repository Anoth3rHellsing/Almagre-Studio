/* =====================================================================
   DR. NO CONSTA · LOS DECORADOS DE LA SEGUNDA VERSIÓN (agente B2)
   Lo público lleva el sufijo DN; las ayudas internas de este archivo empiezan por «sit2». En las firmas, `y`/`h` son ALTURAS en cm (hacia arriba)
   salvo donde se dice. Todo es función de `t`; nada guarda estado entre cuadros; sin ctx.filter. Lo que se pinta una vez va en LOAD_MO (al final)
   y, si aún no está, se pinta la primera vez que hace falta. Usa las ayudas de B (20_sitios.js): sitNDN, sitGrisDN, sitColorDN, sitBordeXDN.

   · estanqueDN(t, o) → R. EL ESTANQUE DEL PARQUE DE ALMAGRE A LAS 7:55, CON NIEBLA (parqueCV de «Un pato nunca es suficiente», que es drawParque de
       «Entre el vapor y el bit»): el agua quieta con sus reflejos, la bruma baja que deriva sobre el agua, el velo de niebla que se come lo lejano, el
       sol del amanecer detrás de los árboles y, AL FONDO, EN LA ORILLA DE ALLÁ, EL ARCO DE PIEDRA QUE DA A LA PLAZA (entre los árboles): por él se ve
       la plaza a lo lejos con unos vecinos que andan y, desde o.grises (un instante), se van quedando quietos y en gris uno a uno.
       o.items(put_, t) (los personajes, ordenados con el decorado; Ramiro, en el agua, con R.enAgua) · o.niebla 0…1 (1) · o.amanece 0…1 (1: el sol
       bajo y rosado; 0: la mañana normal) · o.grises: t0 (desde ese instante los vecinos de la plaza se quedan quietos y en gris, uno detrás de otro, en
       unos o.grisesPaso × vecinos × .6 s: 1,5 s de serie) · o.vecinos (7) · o.patos ([{ x, z, dir, cria }] | false; de serie dos lejos) ·
       o.ondas ([{ x, z, t0, k }]: anillos en el agua; ponle uno a Ramiro cada segundo) · o.palomas (0) · o.fx(t).
       Devuelve { ramiro: [x, y, z] (flota boca arriba: y −10, ya por debajo del agua), orilla: [x, z] (donde llega la Copia), sendero: [[x, z]…]
         (por donde viene, de izquierda a derecha), salto: [x, z] (donde Ramiro sale del agua), arco: [x, y, z] (el centro del hueco),
         agua (la altura del agua, −6), enAgua(put_, z) (un put_ que recorta lo que se dibuje por la superficie: para Ramiro) }.
       Ej.: const E = estanqueDN(t, { grises: S.plaza + .4, ondas: [{ x: 3200, z: 900, t0: Math.floor(t) }], items: put_ => {
              ramiroMQ(E0.enAgua(put_, 900), t, 3200, 900, { y: -10, flota: true }); copiaMT(put_, t, ...SITIOS2_DN.sitios.ESTANQUE.orilla, {}); } });
         (E0 = SITIOS2_DN.sitios.ESTANQUE o lo que devolvió el cuadro anterior: los sitios no cambian). Después: postFx(t, SITIOS2_DN.tono.estanque).
   · calleCamionDN(t, o) → R. LA CALLE ALMAGRE QUE CORRE: el camión va por la calzada y la cámara con él (LOS DOS QUIETOS en x 0), y es la calle la
       que pasa: el suelo, el bordillo, las farolas, las papeleras, los bolardos y las fachadas (una calle de 70 m que se repite sin costura) corren
       hacia la izquierda. Sin tráfico ni vecinos.
       o.vel (650 cm/s) · o.x0 (0: cuánto ha corrido en t = 0) · o.arranca: t0 (de 0 a vel en o.durArranque, 1,2 s) · o.frena: t0 (de vel a 0 en
       o.durFrena, 1,6 s, con la curva suave) · o.d (si se da, la distancia recorrida: manda sobre todo lo anterior) · o.charco: t0 (EL CHARCO GRANDE:
       en t0 su centro pasa por x = o.charcoX (0) en la calzada, a z o.charcoZ (560: lo pisan las ruedas de este lado de un camión en z 700); mide
       o.charcoRX × o.charcoRZ (320 × 110); pasa en un instante) ·
       o.ruedas ([−230, 230]: las x de las ruedas del camión: salpican al pisar el charco) · o.cerca (true: los postes de la acera de acá, que cruzan
       el cuadro como un latigazo) · o.items(put_, t) (el camión y la pelea, en x fijas) · o.fx(t).
       Devuelve { d, v (cm/s ahora), calzada: { y (0: el camión pisa en y 0), z0, z1 }, acera: { h (14: el bordillo), z0, z1 }, charco: { x, z, rx, rz, pisa(x): true si el charco está bajo x ahora } | null }.
       Ej.: const C = calleCamionDN(t, { arranca: S.salta - 1, frena: S.freno, charco: S.charco + .6, items: put_ => camionDN(put_, t, 0, 700, {}) });
   · bovedaAlmaDN(t, o) → R. EL REFUGIO DE A.L.M.A. BAJO TIERRA: una nave de hormigón con bóveda de cañón, nervios cada 3 m, tuberías, bombillas en
       jaula colgadas de la clave (con su cono de luz), literas de hierro con mantas a los dos lados, bancos corridos de madera, la estantería de las
       garrafas del manantial y las latas, el botiquín, la radio, mantas y sacos por el suelo, el letrero estarcido «REFUGIO A.L.M.A. · CAPACIDAD:
       ALMAGRE ENTERO» y, en la pared del fondo, LA COMPUERTA REDONDA DE ACERO con su volante y sus cerrojos.
       o.compuerta 0…1: LO ABIERTA QUE ESTÁ (0 cerrada, de serie; 1 abierta del todo: la hoja girada hacia la sala, la escalera que sube y la luz
         del día que entra en un haz por el suelo). o.cierra: t0 (de abierta a cerrada en 1,6 s: el volante gira y los cerrojos entran) y o.abre: t0
         (al revés) mandan sobre o.compuerta. o.luz 0…1 (1: las bombillas) · o.mesa (true: el cajón del centro donde la Tetera pone la copiadora) ·
         o.items(put_, t), o.fx(t).
       Devuelve { compuerta: [x, y, z] (el centro de la hoja), umbral: [x, z] (delante de la compuerta), abierta (0…1), mesa: [x, h, z] (el tablero
         del cajón), juguete: [x, h, z], espejo: [x, h, z], sitios: { ramiro, copia, tetera, rosa, lina, beige, botones, tequila (sentado en el banco:
         [x, z, h]) }, vecinos: [[x, z, h, flip]…] (15: en los bancos, en las literas —h 40 la de abajo, 150 la de arriba— y de pie al fondo;
         de delante atrás), garrafas: [x, z] }.
   · vestibuloBecasDN(t, o) → R. EL VESTÍBULO DE LA TORRE DE REJILLA, en gris y a TRES PISOS: el arco escáner en medio (arcoEscaner, en (0, 520)),
       el mostrador, el ascensor del tejado al fondo; PASARELAS en U en cada piso (al fondo y a los dos lados, con su barandilla de vidrio), TRES
       ESCALERAS (planta baja → 1 por la izquierda, 1 → 2 por la derecha, 2 → 3 por la izquierda), la claraboya con la lluvia y LAS VENTANAS
       PLASTIFICADAS de la pared del fondo (cuatro en la planta baja, cinco en cada piso) con la cinta, el brillo de la lámina y la esquina.
       o.esquinas 0…1 (a cada ventana se le levanta la esquina de arriba a la derecha y el plástico se despega en diagonal: de .1 en adelante, una
         detrás de otra) · o.lluvia 0…1 (entra la lluvia de Rejilla por los huecos, a cortinas, cae de las pasarelas en chorros y moja el suelo, que
         se oscurece y brilla) · o.lluvia0 (t0: desde cuándo entra; los charcos crecen con el tiempo) · o.pita: [t…] y o.textos (como arcoDN) ·
         o.arco (opciones de arcoEscaner: scan, done) · o.gris (.92) · o.items(put_, t), o.color(put_, t) (PINTA EN EL ACTO, por delante de todo lo
         gris), o.fx(t). Después: postFx(t, SITIOS2_DN.tono.vestibulo).
       Devuelve { arco: [0, 0, 520], ascensor: [x, 0, z], mostrador: [x, h, z], filas: [{ piso, h, tramo ('fondo' | 'izq' | 'der' | 'escalera'),
         x0, x1, z0, z1 }] (dónde cabe gente: h es la altura del suelo de ese piso), sitios: [{ x, h, z, piso, tramo, mira (1 mira a la derecha,
         −1 a la izquierda) }…] (≈ 250 becarios, del fondo hacia delante), becarios: { sitios: [[x, h, z]…] } (lo mismo, listo para becariosDN:
         becariosDN(put_, t, { ...R.becarios, estado: 'miran' })), ventanas: [{ x0, x1, h0, h1, z, e (lo levantada) }…] }.
   · salidaRejillaDN(t, o) → R. LA CALLE DE REJILLA A LAS SEIS DE LA TARDE, LLOVIENDO (paradaMT de «Sin tiempo para marchitarse»: drawRJ, la
       marquesina, la lluvia a cortinas y el siete), con LA TORRE DE SINERGIA a la izquierda (el portal con su rótulo y su luz, y treinta plantas de
       ventanas encima) y el paso de cebra: el camino de la fila de becarios, del portal a la parada.
       o.apaga 0…1 (la Torre se apaga planta a planta, de arriba abajo; a 1, también el portal) · o.bus (el de paradaMT: { llega, sale, puerta, x }) ·
       o.letrero ('7  REJILLA') · o.lluvia 0…1.5 (1) · o.charcos (.8) · o.items, o.color, o.fx, o.gris (.88).
       Devuelve { puerta: [x, z] (el portal de la Torre), cruce: [x, z], parada: [x, z] (la marquesina), fila: { pts: [[x, z]…], largo (cm), en(u) →
         [x, z, dir] (u 0…1 a lo largo del camino; dir 1 si va hacia la derecha) }, bus (lo de paradaMT), torre: { x0, x1, z, plantas } }.
   · imprentaDN(t, o) → R. LA CALLE DE LA IMPRENTA DE ALMAGRE A LAS NUEVE (drawCalleMO de «De molde»: la Imprenta · El Eco de Almagre en medio): a cada
       lado, BAJOS VACÍOS con la persiana metálica bajada y «SE ALQUILA» en el cristal, que se van ocupando: la persiana sube, se enciende la luz de
       dentro, las cajas de la acera entran y cuelga su rótulo de cartón. En uno, EL CARTEL SE PINTA letra a letra con brocha.
       o.ocupa 0…1 (los bajos se ocupan uno detrás de otro, de izquierda a derecha) · o.cartel 0…1 (lo pintado del cartel) · o.cartelEn (el índice
       del bajo del cartel: 1) · o.rotulos (['TALLER DE AVIONES', 'PREGUNTAS · DE LA 445 EN ADELANTE', 'COPISTERÍA · SE ADMITEN CAMBIOS', 'LO QUE
       QUERÁIS']) · o.vida (false: sin los paseantes de «De molde») · o.items(put_, t), o.fx(t).
       Devuelve { bajos: [{ x0, x1, z, puerta: [x, z], cajas: [[x, z, h]…] (las que quedan en la acera: h es la altura a la que apoya), u (0…1) }…], cartel: [x, h, z] (el centro del cartel: el que pinta se pone
         debajo, en una escalera), imprenta: [x, z] (la puerta), acera: { z0, z1 } }.
   · SITIOS2_DN.cam.<nombre>: las cámaras probadas (argumentos de cEnc) y SITIOS2_DN.enc(nombre); SITIOS2_DN.tono.<sitio> → { tone, vig } para postFx;
     SITIOS2_DN.sitios: los sitios de arriba, ya calculados (para no tener que esperar al primer cuadro).
   ===================================================================== */
const SIT2_DN = {
  EST: { ARCO: { x: 3000, z: 2380, w: 380, h: 300, pil: 72, prof: 56 }, RAM: [3200, -10, 900], ORILLA: [2860, 700], SALTO: [3060, 760], SENDERO: [[2200, 560], [2560, 560], [2820, 640], [2860, 700]],
    FOG: [214, 216, 224], SOL: [255, 196, 160] },
  CALLE: { ZF: 1500, ZA: 1050, ZR: 250, ZN: -260, Y: 14, LAMP: 1500, fac: null, P: 0 },   /* Y: lo que la acera está por encima de la calzada (que va en y 0) */
  BV: { X: 820, Z0: -400, ZB: 1500, HW: 250, HV: 430, RIBS: [180, 480, 780, 1080, 1380], DOOR: { x: 0, h: 150, z: 1496, r: 124 }, LAMPS: [[0, 320], [0, 700], [0, 1080], [-460, 520], [460, 900]],
    MESA: [0, 46, 600], GARRAFAS: [470, 760],
    SITIOS: { ramiro: [-190, 540], copia: [190, 540], tetera: [40, 690], rosa: [-420, 660], lina: [400, 720], beige: [-250, 1290], botones: [210, 1330], tequila: [590, 560, 44] },
    VECINOS: [[-640, 560, 44, false], [-640, 760, 44, false], [-640, 960, 44, false], [640, 760, 44, true], [640, 960, 44, true], [-730, 1200, 40, false], [-730, 1200, 150, false], [730, 420, 40, true], [730, 420, 150, true],
      [730, 1220, 40, true], [-470, 1180, 0, false], [470, 1160, 0, true], [-330, 940, 0, false], [320, 960, 0, true], [-170, 1150, 0, false]] },
  VB: { X: 1100, Z0: -300, ZB: 1500, PISO: 380, NP: 3, GD: 210, LADO: 200, TECHO: 1500,
    /* las escaleras: [x, ancho (con signo), h abajo, h arriba, z abajo, z arriba, piso de abajo] */
    ESC: [[-890, 150, 0, 380, 220, 900, 0], [890, -150, 380, 760, 260, 940, 1], [-890, 150, 760, 1140, 260, 940, 2]] },
  SAL: { T0: -2560, T1: -1120, ZT: 1240, NP: 30, PL: 300, GH: 470, PUERTA: [-1840, 1150], CRUCE: -1300 },
  IMP: { N: 4, fac: null, bajos: null },
  X: {}
};
/* ===================================================================== AYUDAS ===================================================================== */
/* dibuja lo de fn con la cámara corrida `off` cm en x y `dy` en y (lo que fn apunte en la lista de profundidad, también): así un decorado «corre»
   sin moverse (y lo que va en la acera se sube a su bordillo) */
function sit2OffDN(off, fn, dy = 0) { const n0 = DLIST.length, cx = CAM.x, cy = CAM.y; CAM.x = cx + off; CAM.y = cy + dy; try { fn(); } finally { CAM.x = cx; CAM.y = cy; }
  for (let i = n0; i < DLIST.length; i++) { const f = DLIST[i][1]; DLIST[i][1] = () => { const c = CAM.x, c2 = CAM.y; CAM.x = c + off; CAM.y = c2 + dy; try { f(); } finally { CAM.x = c; CAM.y = c2; } }; } }
/* un relleno de pantalla entera */
function sit2VeloDN(col, a, modo) { if (a <= .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); if (modo) ctx.globalCompositeOperation = modo; ctx.fillStyle = cssc(col, clamp(a)); ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* un polígono en el mundo relleno (pts: [x, y, z] con y hacia ABAJO, como PJ) */
function sit2PDN(pts, fill, a = 1) { const P = poly3(pts); if (!P) return null; ctx.fillStyle = typeof fill === 'string' ? fill : cssc(fill, a); ctx.fill(P); return P; }
/* un sprite del elenco pasado a gris (tóner: contraste alto, sin color), en caché por fotograma */
const SIT2_GRIS_DN = new WeakMap();
function sit2GrisSprDN(c) { let g = SIT2_GRIS_DN.get(c); if (g) return g; g = mk(c.width, c.height); const x = g.getContext('2d'); x.drawImage(c, 0, 0);
  const im = x.getImageData(0, 0, c.width, c.height), d = im.data; for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const v = clamp(((.3 * d[i] + .59 * d[i + 1] + .11 * d[i + 2]) / 255 - .5) * 1.5 + .52) * 236 + 8; d[i] = d[i + 1] = d[i + 2] = v; }
  x.putImageData(im, 0, 0); g.foot = c.foot; SIT2_GRIS_DN.set(c, g); return g; }
/* el contorno de un arco de medio punto (en el plano z, de x0 a x1, con los pies en y = 0 y los riñones a la altura h; y hacia abajo) */
function sit2ArcoPtsDN(x0, x1, h, z, n = 18) { const r = (x1 - x0) / 2, cx = (x0 + x1) / 2, P = [[x0, 0, z]]; for (let i = 0; i <= n; i++) { const a = PI - i / n * PI; P.push([cx + Math.cos(a) * r, -h - Math.sin(a) * r, z]); } P.push([x1, 0, z]); return P; }

/* ===================================================================== 1 · EL ESTANQUE AL AMANECER, CON NIEBLA ===================================================================== */
const SIT2_VECIS_DN = ['carmen', 'teo', 'anselmo', 'rosa', 'mateo', 'ines', 'tito', 'lucia', 'nora', 'ivan'];
/* la plaza que se ve por el arco: el cielo, las fachadas de colores, el suelo de la plaza y los vecinos que andan (y se quedan quietos y grises) */
function sit2PlazaLejosDN(t, A, o, fogK) { const z0 = A.z, F = SIT2_DN.EST.FOG, mf = (c, k = fogK) => cssc(mixc(c, F, k));
  const zf = 6800, base = PJ(0, 0, zf)[1];
  { const g = ctx.createLinearGradient(0, PJ(0, -900, zf)[1], 0, base); g.addColorStop(0, mf([236, 206, 196], fogK * .8)); g.addColorStop(1, mf([246, 226, 206], fogK * .8)); ctx.fillStyle = g; const a = PJ(A.x - 800, -1400, z0), b = PJ(A.x + 800, 10, z0); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  /* el suelo de la plaza y la acera */
  sit2PDN([[A.x - 2600, 0, zf], [A.x + 2600, 0, zf], [A.x + 2600, 0, z0 + 80], [A.x - 2600, 0, z0 + 80]], mf([196, 176, 150]));
  /* las fachadas del otro lado de la plaza: cinco casas de colores con sus ventanas y un toldo */
  const casas = [[-1100, 560, 680, [214, 150, 110]], [-540, 460, 820, [232, 204, 150]], [-80, 520, 760, [190, 120, 110]], [440, 480, 880, [150, 170, 180]], [920, 600, 700, [222, 178, 132]]];
  for (const [dx, w, h, c] of casas) { const x0 = A.x + dx, x1 = x0 + w; sit2PDN([[x0, -h, zf], [x1, -h, zf], [x1, 0, zf], [x0, 0, zf]], mf(c));
    sit2PDN([[x0 - 10, -h - 26, zf - 4], [x1 + 10, -h - 26, zf - 4], [x1 + 10, -h, zf - 4], [x0 - 10, -h, zf - 4]], mf(shc(c, -.25)));
    for (let f = 0; f < Math.floor((h - 260) / 220); f++) for (let k = 0; k < Math.floor(w / 130); k++) { const wx = x0 + 40 + k * 130, wy = -300 - f * 220; sit2PDN([[wx, wy - 120, zf - 2], [wx + 60, wy - 120, zf - 2], [wx + 60, wy, zf - 2], [wx, wy, zf - 2]], mf([92, 96, 112])); }
    sit2PDN([[x0 + 60, -230, zf - 2], [x1 - 60, -230, zf - 2], [x1 - 60, 0, zf - 2], [x0 + 60, 0, zf - 2]], mf(shc(c, -.4))); }
  /* la fuente de la plaza, a lo lejos: el pilón y el surtidor */
  { const x = A.x + 60, z = 4600; sit2PDN([[x - 230, -60, z], [x + 230, -60, z], [x + 230, 0, z], [x - 230, 0, z]], mf([170, 164, 156])); sit2PDN([[x - 26, -200, z], [x + 26, -200, z], [x + 26, -60, z], [x - 26, -60, z]], mf([160, 154, 146])); }
  /* los vecinos: andan de un lado a otro; con o.grises se quedan quietos (cada uno en su instante) y en gris */
  const n = o.vecinos ?? 7, g0 = o.grises, paso = o.grisesPaso ?? .35;
  for (let i = 0; i < n; i++) { const id0 = SIT2_VECIS_DN[i % SIT2_VECIS_DN.length], id = ELENCO[id0] ? id0 : 'teo', h = j => hsh(i, j + 40), z = 3300 + h(1) * 900, tg = g0 == null ? Infinity : g0 + (hsh(i, 47) * .6 + i / n) * paso * n * .6, gris = t >= tg, tq = Math.min(t, tg);
    const sp = 40 + h(2) * 40, span = 560, u = ((tq * sp / span + h(3)) % 2 + 2) % 2, dir = u < 1 ? 1 : -1, x = A.x - span / 2 + (u < 1 ? u : 2 - u) * span;
    if (z - CAM.z < 40) continue; const f = gris ? {} : { legL: Math.floor(t * 3 + i) % 2 }, c0 = elencoCanvas(id, f), c = gris ? sit2GrisSprDN(c0) : c0, cell = pxCell(id, z), [fx, fy] = pxFoot(x, 0, z);
    pxBlit(c, fx, fy, cell, { flip: dir < 0, a: 1 - fogK * .55 }); } }
/* el arco de piedra en la orilla de allá: dos pilares, la rosca, la cornisa, la verja abierta, la placa A LA PLAZA y, por el hueco, la plaza */
function sit2ArcoParqueDN(t, o, fogK) { const A = SIT2_DN.EST.ARCO, z = A.z, F = SIT2_DN.EST.FOG, mf = (c, k = fogK) => cssc(mixc(c, F, k)); if (z - CAM.z < 60) return;
  const x0 = A.x - A.w / 2, x1 = A.x + A.w / 2, r = A.w / 2, top = A.h + r + 70, P = A.pil, D = A.prof, piedra = [150, 146, 136];
  /* los pilares (frente y costados), la rosca con sus dovelas y la cornisa de arriba */
  for (const [a, b] of [[x0 - P, x0], [x1, x1 + P]]) { sit2PDN([[a, -top, z], [b, -top, z], [b, 0, z], [a, 0, z]], mf(piedra)); if (CAM.x < a) sit2PDN([[a, -top, z + D], [a, -top, z], [a, 0, z], [a, 0, z + D]], mf(shc(piedra, -.2))); if (CAM.x > b) sit2PDN([[b, -top, z], [b, -top, z + D], [b, 0, z + D], [b, 0, z]], mf(shc(piedra, -.2)));
    for (let k = 1; k < 7; k++) { const y = -k * 64, p = PJ(a, y, z - .5), q = PJ(b, y, z - .5); ctx.strokeStyle = mf(shc(piedra, -.28)); ctx.lineWidth = Math.max(.6 / U, 1.4 * PS(z)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }
  sit2PDN([[x0 - P, -top, z], [x1 + P, -top, z], [x1 + P, -A.h, z], [x0 - P, -A.h, z]], mf(piedra));
  /* el hueco se recorta encima de la piedra (la plaza vuelve a verse) */
  ctx.save(); const H1 = poly3(sit2ArcoPtsDN(x0, x1, A.h, z - .3)); if (H1) { ctx.clip(H1); sit2PlazaLejosDN(t, A, o, Math.min(.9, .25 + fogK * 1.6)); for (const sd of [-1, 1]) { const x = sd < 0 ? x0 : x1; sit2PDN([[x, -A.h, z], [x, -A.h, z + D], [x, 0, z + D], [x, 0, z]], mf(shc(piedra, -.3))); } } ctx.restore();
  { const s = PS(z); ctx.strokeStyle = mf(shc(piedra, -.32)); ctx.lineWidth = Math.max(.6 / U, 1.6 * s); for (let i = 0; i <= 11; i++) { const a = PI - i / 11 * PI, p = PJ(A.x + Math.cos(a) * r, -A.h - Math.sin(a) * r, z - .4), q = PJ(A.x + Math.cos(a) * (r + 46), -A.h - Math.sin(a) * (r + 46), z - .4); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
    const c = PJ(A.x, -A.h - r - 46, z - .5); ctx.fillStyle = mf(shc(piedra, .12)); ctx.fillRect(c[0] - 16 * s, c[1] - 4 * s, 32 * s, 40 * s); }
  sit2PDN([[x0 - P - 14, -top - 22, z - 8], [x1 + P + 14, -top - 22, z - 8], [x1 + P + 14, -top, z - 8], [x0 - P - 14, -top, z - 8]], mf(shc(piedra, .08)));
  /* la placa A LA PLAZA (azul de esmalte) y los dos faroles apagados encima de los pilares */
  { const p = PJ(x0 - P / 2, -230, z - 1), s = PS(z); ctx.fillStyle = mf([40, 70, 130]); ctx.fillRect(p[0] - 28 * s, p[1] - 12 * s, 56 * s, 24 * s); ctx.fillStyle = mf([236, 234, 226]); ctx.font = `700 ${Math.max(2, 7.5 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A LA PLAZA', p[0], p[1]); }
  for (const x of [x0 - P / 2, x1 + P / 2]) { const p = PJ(x, -top - 22, z - 4), s = PS(z); ctx.fillStyle = mf([40, 40, 44]); ctx.fillRect(p[0] - 2 * s, p[1] - 30 * s, 4 * s, 30 * s); ctx.fillRect(p[0] - 9 * s, p[1] - 56 * s, 18 * s, 26 * s); ctx.fillStyle = mf([150, 150, 140]); ctx.fillRect(p[0] - 6 * s, p[1] - 52 * s, 12 * s, 18 * s); }
  /* la verja: dos hojas de barrotes abiertas hacia dentro (hacia la plaza) */
  { const s = PS(z); ctx.strokeStyle = mf([34, 34, 38]); ctx.lineWidth = Math.max(.6 / U, 1.5 * s); for (const sd of [-1, 1]) { const hx = sd < 0 ? x0 + 4 : x1 - 4, L = r * .95; ctx.beginPath();
    for (let k = 0; k <= 9; k++) { const u = k / 9, x = hx - sd * L * u * .35, zz = z + D + L * u * .9, a = PJ(x, -250, zz), b = PJ(x, 0, zz); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    for (const y of [-250, -130, -6]) { const a = PJ(hx, y, z + D), b = PJ(hx - sd * L * .35, y, z + D + L * .9); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); } } }
function estanqueDN(t, o = {}) {
  const E = SIT2_DN.EST, nb = clamp(sitNDN(o.niebla, 1)), am = clamp(sitNDN(o.amanece, 1)), F = E.FOG, sol = PJ(E.ARCO.x - 2600, -900, 30000);
  const R = { ramiro: E.RAM.slice(), orilla: E.ORILLA.slice(), sendero: E.SENDERO.map(p => p.slice()), salto: E.SALTO.slice(), arco: [E.ARCO.x, E.ARCO.h * .6, E.ARCO.z], agua: typeof CAR_PARQUE_CV !== 'undefined' ? CAR_PARQUE_CV.agua : -6,
    enAgua: (put_, z) => typeof enAguaCV === 'function' ? enAguaCV(put_, z) : put_ };
  if (typeof parqueCV !== 'function' || typeof drawParque !== 'function') { fill('#a8b4bc'); if (o.items) { o.items(put, t); flush(); } return R; }
  /* el arco y el primer velo de niebla van entre los árboles de lejos (z 2500…) y los sauces de la orilla (z 1850…): se cuelgan de la primera
     llamada a bill más cerca que el arco (y los sauces que lo taparían no se pintan, ni su reflejo: el arco queda en un claro). El segundo velo,
     más suave, justo antes del agua. Las tres funciones se devuelven a su sitio al salir, pase lo que pase */
  const bill0 = bill, agua0 = waterPlane, esp0 = typeof parqEspejoVivo === 'function' ? parqEspejoVivo : null, claro = x => Math.abs(x - E.ARCO.x) < 640; let hecho = false, hecho2 = false;
  bill = (S, x, y, z, oo) => { if (z < E.ARCO.z + 20 && z > 1000) { if (!hecho) { hecho = true; sit2VeloDN(F, .5 * nb); sit2ArcoParqueDN(t, o, .22 * nb); } if (z > 1800 && claro(x)) return; } return bill0(S, x, y, z, oo); };
  waterPlane = (tt, oo) => { if (!hecho2) { hecho2 = true; sit2VeloDN(F, .26 * nb); } return agua0(tt, oo); };
  if (esp0) parqEspejoVivo = (S, x, z, a, tt, oo) => z > 1800 && claro(x) ? undefined : esp0(S, x, z, a, tt, oo);
  const pat = o.patos === undefined ? [{ x: 1700 + Math.sin(t * .2) * 40, z: 1420, dir: 1 }, { x: 1640 + Math.sin(t * .2 + .4) * 40, z: 1450, dir: 1, cria: true }] : o.patos;
  try { parqueCV(t, { patos: pat, palomas: o.palomas ?? 0, ondas: o.ondas, items: (put_, tt) => {
      /* la bruma baja que deriva sobre el agua, en cuatro franjas (delante y detrás de quien esté en el agua) */
      if (nb > .02) for (const [z0, z1, a, sd] of [[1450, 1720, .2, 61], [1150, 1450, .17, 62], [930, 1150, .14, 63], [800, 930, .12, 64]]) put_(z1, () => brumaSuelo(t, { x0: CAM.x - 3600, x1: CAM.x + 3600, z0, z1 }, { a: a * nb, n: 12, y: 6, col: [236, 236, 240], seed: sd }));
      if (o.items) o.items(put_, tt); }, fx: tt => { if (o.fx0) o.fx0(tt); } }); }
  finally { bill = bill0; waterPlane = agua0; if (esp0) parqEspejoVivo = esp0; }
  /* el amanecer: el aire frío y pálido, el sol bajo detrás de los árboles (a la izquierda) y la niebla que sube de abajo */
  if (am > .01) { sit2VeloDN([226, 214, 226], .3 * am, 'multiply'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const p = toPx(sol), rr = H * 1.1, g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rr);
    g.addColorStop(0, `rgba(${E.SOL},${.5 * am})`); g.addColorStop(.35, `rgba(${E.SOL},${.18 * am})`); g.addColorStop(1, `rgba(${E.SOL},0)`); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  if (nb > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cssc(F, .2 * nb)); g.addColorStop(.45, cssc(F, .14 * nb)); g.addColorStop(.75, cssc(F, .04 * nb)); g.addColorStop(1, cssc(F, .1 * nb)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  if (o.fx) o.fx(t);
  return R; }

/* ===================================================================== 2 · LA CALLE ALMAGRE QUE CORRE ===================================================================== */
/* la calle de 70 m que se repite (fachadas con volumen del motor), y una placa CALLE ALMAGRE en una esquina */
function sit2CallePaintDN() { const C = SIT2_DN.CALLE; if (C.fac) return C; if (typeof facadeStreet !== 'function') return C;
  const L = facadeStreet(3801, 0, 7000, { z: C.ZF, styles: ['tenement', 'brownstone', 'tenement', 'loft', 'deco', 'tenement'] });
  L[L.length - 1].z = L[0].z;   /* que la costura no deje un hueco de retranqueo */
  for (const B of L) if (B.S && B.S.floors) { B.nf = clamp(B.nf, B.S.floors[0], Math.min(B.S.floors[1], 4)); B.h = (B.GH ?? FAC.GH) + B.nf * B.S.FL + 40; }
  C.fac = L.map(facadePaint); C.P = L[L.length - 1].x + L[L.length - 1].w - L[0].x;
  C.placa = (() => { const T = tex(160, 60, 2.4), g = T.g; g.fillStyle = 'rgb(246,244,236)'; g.fillRect(0, 0, 160, 60); g.fillStyle = 'rgb(30,70,140)'; g.fillRect(4, 4, 152, 52); g.strokeStyle = 'rgb(246,244,236)'; g.lineWidth = 1.5; g.strokeRect(8, 8, 144, 44);
    g.fillStyle = 'rgb(246,244,236)'; g.font = '700 10px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('CALLE', 80, 22); g.font = '700 19px "Playfair Display", serif'; g.fillText('Almagre', 80, 44); return T; })();
  return C; }
/* lo recorrido y la velocidad en t: arranque y frenada con la curva suave (sm), integradas a mano */
function sit2RecorridoDN(t, o) { const v = sitNDN(o.vel, 650); if (Number.isFinite(o.d)) return { d: o.d, v: sitNDN(o.v, v) };
  const G = u => u * u * u - u * u * u * u / 2;   /* ∫ sm */
  const ta = o.arranca, da = o.durArranque ?? 1.2, tf = o.frena, df = o.durFrena ?? 1.6, x0 = sitNDN(o.x0, 0);
  const avance = tt => { if (ta == null) return v * tt; if (tt <= ta) return 0; const u = (tt - ta) / da; return u < 1 ? v * da * G(u) : v * da * .5 + v * (tt - ta - da); };
  const vel = tt => ta != null && tt < ta ? 0 : ta != null && tt < ta + da ? v * sm((tt - ta) / da) : v;
  if (tf == null || t <= tf) return { d: x0 + avance(t), v: vel(t) };
  const u = clamp((t - tf) / df), v0 = vel(tf), F = q => q - G(q); return { d: x0 + avance(tf) + v0 * df * F(u), v: v0 * (1 - sm(u)) }; }
/* el agua que salta de una rueda al pisar el charco (gotas en parábola, hacia atrás y a los lados) */
function sit2SalpicaDN(t, tA, tB, xw, y0, zc, v) { const n = 90; for (let i = 0; i < n; i++) { const h = j => hsh(i + xw * .01, j + 90), te = lerp(tA, tB, h(1)), a = t - te; if (a < 0 || a > 1.1) continue;
  const vx = -(v * .3 + 120 + h(2) * 300), vy = 300 + h(3) * 520, vz = -60 - h(4) * 420, hh = vy * a - 490 * a * a; if (hh < -2) continue;
  const x = xw + (h(5) - .5) * 60 + vx * a, z = zc + (h(6) - .5) * 40 + vz * a; if (z - CAM.z < 30) continue; const p = PJ(x, -y0 - hh, z), q = PJ(x - vx * .02, -y0 - hh + (vy - 980 * a) * .02, z), s = PS(z);
  ctx.strokeStyle = `rgba(226,236,250,${.75 * clamp(1 - a)})`; ctx.lineWidth = Math.max(.9 / U, (2 + h(7) * 3) * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  /* la cortina de agua de la rueda: un abanico translúcido */
  const e = clamp((t - tA) / Math.max(.05, tB - tA + .25)); if (e > 0 && e < 1 && zc - CAM.z > 30) { const s = PS(zc), p = PJ(xw, -y0, zc), k = Math.sin(e * PI); ctx.save(); ctx.globalAlpha = .6 * k; const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 160 * s);
    g.addColorStop(0, 'rgba(236,244,255,.9)'); g.addColorStop(1, 'rgba(236,244,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.arc(p[0], p[1], 160 * s * (.6 + .4 * k), PI * 1.02, PI * 1.62); ctx.closePath(); ctx.fill(); ctx.restore(); } }
function calleCamionDN(t, o = {}) {
  const C = sit2CallePaintDN(), M = sit2RecorridoDN(t, o), D = M.d, Y = C.Y;
  const R = { d: D, v: M.v, calzada: { y: 0, z0: C.ZR, z1: C.ZA }, acera: { h: Y, z0: C.ZA, z1: C.ZF }, charco: null };
  lightsBegin(); T0();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const sk = ctx.createLinearGradient(0, 0, 0, H * .7); sk.addColorStop(0, 'rgb(122,170,220)'); sk.addColorStop(1, 'rgb(238,228,208)'); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  if (typeof nubesVivas === 'function') nubesVivas(t, { y0: .02, y1: .2, n: 5, a: .45, seed: 6 });
  if (typeof CAX !== 'undefined' && CAX.skyline) sit2OffDN(D * .02, () => { for (let k = -1; k <= 1; k++) bill(CAX.skyline, k * 12000, 0, 9000, { a: .55 }); });
  const X = typeof CMX !== 'undefined' ? CMX : {};
  /* el suelo (en tramos de 1200: la textura casa consigo misma) */
  sit2OffDN(((D % 1200) + 1200) % 1200, () => { for (let k = Math.floor((CAM.x - 4200) / 1200); k * 1200 < CAM.x + 4200; k++) { const a = k * 1200, b = a + 1200;
      if (X.asfalto) hplane(X.asfalto, a, b, C.ZR, C.ZA, 0); else sit2PDN([[a, 0, C.ZA], [b, 0, C.ZA], [b, 0, C.ZR], [a, 0, C.ZR]], [70, 72, 78]);
      if (X.acera) { hplane(X.acera, a, b, C.ZA, C.ZF, -Y); hplane(X.acera, a, b, C.ZN - 400, C.ZR, -Y); } else { sit2PDN([[a, -Y, C.ZF], [b, -Y, C.ZF], [b, -Y, C.ZA], [a, -Y, C.ZA]], [196, 190, 178]); sit2PDN([[a, -Y, C.ZR], [b, -Y, C.ZR], [b, -Y, C.ZN - 400], [a, -Y, C.ZN - 400]], [196, 190, 178]); }
      if (X.bordillo) vplane(X.bordillo, [a, C.ZA], [b, C.ZA], -Y, 0); else sit2PDN([[a, -Y, C.ZA], [b, -Y, C.ZA], [b, 0, C.ZA], [a, 0, C.ZA]], [150, 148, 142]); }
    rinconSombra([CAM.x - 4000, C.ZA], [CAM.x + 4000, C.ZA], { y: 0, h: 0, d: 24, a: .22 }); });
  /* el charco grande: viaja con el suelo; en t = o.charco su centro pasa por o.charcoX */
  if (o.charco != null) { const cx0 = sitNDN(o.charcoX, 0), dc = sit2RecorridoDN(o.charco, o).d, xc = cx0 - (D - dc), zc = o.charcoZ ?? 560, rx = o.charcoRX ?? 320, rz = o.charcoRZ ?? 110;
    R.charco = { x: xc, z: zc, rx, rz, pisa: x => Math.abs(x - xc) < rx * .9 };
    if (Math.abs(xc - CAM.x) < 4000 && typeof charcoPx === 'function') charcoPx(t, [xc, zc, rx, rz], { sky: [[130, 172, 218], [232, 226, 212]], rain: 0, glint: .5, wet: .5,
      mirror: () => { if (C.fac) sit2OffDN(((D % C.P) + C.P) % C.P, () => facadesMirror(C.fac, .5), -Y); } }); }
  /* las fachadas: la calle de C.P cm, repetida, corrida D */
  if (C.fac) { const P = C.P, Dm = ((D % P) + P) % P, xa = CAM.x - 4200, xb = CAM.x + 4200;
    for (let k = Math.floor((xa + Dm) / P) - 1; k <= Math.floor((xb + Dm) / P) + 1; k++) { const off = Dm - k * P, L = C.fac.filter(B => B.x + B.w - off > xa - 600 && B.x - off < xb + 600); if (!L.length) continue;
      sit2OffDN(off, () => { for (const B of L) facadeDraw(B, t, { night: 0, lod: 'auto', litP: .4 }); facadeSides(L, {}); const B0 = C.fac[1] || C.fac[0];
        put(B0.z - 3, () => vplane(C.placa, [B0.x + 30, B0.z - 3], [B0.x + 190, B0.z - 3], -360, -300, { n: 1 })); }, Y); }
    rinconSombra([CAM.x - 4000, C.ZF], [CAM.x + 4000, C.ZF], { y: -Y, h: 30, d: 46, a: .3 }); }
  /* el mobiliario de la acera de enfrente: farolas, papeleras y bolardos (cada uno con su periodo; corren con el suelo) */
  const per = (S, x0, fn) => { const m = ((D % S) + S) % S; sit2OffDN(m, () => { for (let k = Math.floor((CAM.x - 3600) / S); k * S < CAM.x + 3600; k++) fn(k * S + x0, k); }, Y); };
  per(C.LAMP, 300, x => put(C.ZA + 60, () => { const z = C.ZA + 60; sombraContacto(x - 9, x + 9, z - 9, z + 9, { round: true, r: 14, a: .45 }); farola3D(t, x, z, { h: 420, k: 0, col: [32, 32, 36] }); }));
  per(2700, 1050, x => put(C.ZA + 40, () => { const z = C.ZA + 40; if (z - CAM.z < 20) return; sombraContacto(x - 15, x + 15, z - 15, z + 15, { r: 10, a: .4, round: true }); cil3([x, -4, z], [x, -78, z], 14, [50, 78, 58], { shine: .5 }); cil3([x, -78, z], [x, -82, z], 15.5, [40, 60, 46], { shine: .6 }); }));
  per(500, 120, (x, k) => { if (((k % 3) + 3) % 3 === 1) return; put(C.ZA + 22, () => { const z = C.ZA + 22; sombraContacto(x - 6, x + 6, z - 6, z + 6, { r: 6, a: .35, round: true }); cil3([x, 0, z], [x, -62, z], 5.5, [46, 46, 52], { shine: .7 }); cil3([x, -62, z], [x, -66, z], 6.5, [190, 160, 60], { shine: .5 }); }); });
  /* la acera de acá: los postes que cruzan el cuadro de un latigazo (con su estela) */
  if (o.cerca !== false && CAM.z < C.ZR - 120) per(2300, 700, x => put(C.ZR - 60, () => { const z = C.ZR - 60; if (z - CAM.z < 30) return; const st = M.v / 60;
    for (let g = 3; g >= 0; g--) { ctx.save(); ctx.globalAlpha = g ? .18 / g : 1; cil3([x + g * st, 0, z], [x + g * st, -460, z], 7, [40, 40, 44], { shine: .6 }); ctx.restore(); }
    cil3([x, -460, z], [x + 70, -470, z], 4, [40, 40, 44]); }));
  if (o.items) o.items(put, t);
  /* el agua del charco que salta al pisarlo cada rueda */
  if (R.charco) { const Cc = R.charco, v = Math.max(60, M.v), dur = Cc.rx * 1.8 / v; for (const xw of o.ruedas || [-230, 230]) { const tc = o.charco - (xw - sitNDN(o.charcoX, 0)) / v; put(Cc.z - Cc.rz - 4, () => sit2SalpicaDN(t, tc - dur / 2, tc + dur / 2, xw, 0, Cc.z, M.v)); } }
  flush();
  if (o.fx) o.fx(t);
  lightsComp(0);
  return R; }

/* ===================================================================== 3 · LA BÓVEDA DE A.L.M.A.: EL REFUGIO DE TODO UN PUEBLO ===================================================================== */
/* los puntos de la bóveda de cañón en la sección (de la pared izquierda a la derecha): [x, y (hacia abajo)] */
function sit2BvSeccionDN(n = 14) { const B = SIT2_DN.BV, P = []; for (let i = 0; i <= n; i++) { const a = PI - i / n * PI; P.push([Math.cos(a) * B.X, -B.HW - Math.sin(a) * (B.HV - B.HW)]); } return P; }
function sit2BvPaintDN() { const X = SIT2_DN.X; if (X.bvFondo) return X; const B = SIT2_DN.BV;
  /* el hormigón de la pared del fondo: tablillas del encofrado, regueros de humedad, mugre abajo; el letrero estarcido */
  X.bvFondo = matConcrete(2 * B.X, B.HV, { seed: 3811, slab: 140, c: [150, 148, 142], cracks: 3, d: .8 });
  { const g = X.bvFondo.g, w = 2 * B.X, h = B.HV; g.strokeStyle = 'rgba(60,58,56,.35)'; g.lineWidth = .8; for (let y = 10; y < h; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.fillStyle = 'rgb(222,178,44)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.globalAlpha = .9; g.font = '700 46px "Bebas Neue", sans-serif'; g.fillText('REFUGIO A.L.M.A.', w / 2 - 455, h - 268);
    g.font = '700 30px "Bebas Neue", sans-serif'; g.fillText('CAPACIDAD:', w / 2 + 430, h - 288); g.fillText('ALMAGRE ENTERO', w / 2 + 430, h - 254);
    g.fillStyle = 'rgb(70,170,96)'; g.font = '700 22px "Bebas Neue", sans-serif'; g.fillText('SALIDA ▲', w / 2, h - 352); g.globalAlpha = 1;
    /* las franjas amarillas y negras alrededor de la compuerta (en la pared) */
    const cx = w / 2, cy = h - B.DOOR.h; for (let i = 0; i < 28; i++) { const a0 = i / 28 * TAU, a1 = (i + .5) / 28 * TAU; g.fillStyle = 'rgb(214,170,40)'; g.beginPath(); g.arc(cx, cy, B.DOOR.r * 1.36, a0, a1); g.arc(cx, cy, B.DOOR.r * 1.2, a1, a0, true); g.closePath(); g.fill(); }
    texDesgaste(X.bvFondo, { ao: [40, 10, 40, 40], aoA: .5, col: [30, 28, 34], mugre: 60, mugreA: .45, regueros: 9, regY: 0, manchas: 6, manchaR: 50, grano: .2, seed: 3812 }); }
  X.bvLado = matConcrete(2000, B.HW, { seed: 3813, slab: 125, c: [146, 144, 138], cracks: 4, d: .6 });
  { const g = X.bvLado.g; g.strokeStyle = 'rgba(60,58,56,.35)'; g.lineWidth = .8; for (let y = 10; y < B.HW; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(2000, y); g.stroke(); }
    g.fillStyle = 'rgb(214,170,40)'; g.globalAlpha = .7; g.font = '700 22px "Bebas Neue", sans-serif'; g.textBaseline = 'middle'; for (let x = 300; x < 2000; x += 600) g.fillText('LITERAS ' + (x / 600 + .5 | 0), x, 40); g.globalAlpha = 1;
    texDesgaste(X.bvLado, { ao: [30, 10, 10, 10], aoA: .45, col: [30, 28, 34], mugre: 50, mugreA: .45, regueros: 14, manchas: 8, grano: .2, seed: 3814 }); }
  /* el suelo: losa de hormigón con la junta, la raya amarilla del pasillo hasta la compuerta y lo gastado del centro */
  /* (una losa de un cuarto de la nave, que se pone cuatro veces: el árido de matConcrete cuesta por cm², y la nave entera tardaba más de medio segundo) */
  X.bvSuelo = matConcrete(B.X, (B.ZB - B.Z0) / 2, { seed: 3815, slab: 190, c: [132, 130, 126], cracks: 3, d: .5 });
  texDesgaste(X.bvSuelo, { manchas: 6, manchaR: 70, manchaCol: [70, 66, 60], grano: .2, seed: 3816 });
  /* las mantas: tres cuadros (escocés rojo, azul de lana, a rayas) y el colchón de rayas */
  const manta = (seed, c1, c2, raya) => { const T = tex(100, 100, 1.2), g = T.g, r = mulberry32(seed); g.fillStyle = cssc(c1); g.fillRect(0, 0, 100, 100); g.globalAlpha = .45; g.fillStyle = cssc(c2);
    if (raya) for (let y = 0; y < 100; y += 14) g.fillRect(0, y, 100, 5); else for (let k = 0; k < 100; k += 20) { g.fillRect(k, 0, 7, 100); g.fillRect(0, k, 100, 7); } g.globalAlpha = 1;
    for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '0,0,0'},.06)`; g.fillRect(r() * 100, r() * 100, 2, 1); } g.strokeStyle = cssc(shc(c1, -.35)); g.lineWidth = 2; g.strokeRect(1, 1, 98, 98); return T; };
  X.bvMantas = [manta(3817, [150, 46, 40], [40, 60, 40]), manta(3818, [60, 80, 120], [200, 190, 150]), manta(3819, [196, 160, 90], [110, 60, 40], true), manta(3820, [90, 110, 70], [210, 200, 170])];
  X.bvColchon = manta(3821, [214, 206, 186], [120, 130, 150], true);
  X.bvMadera = matWood(200, 40, { seed: 3822, c: [130, 92, 60], plank: 20 });
  return X; }
/* una bombilla en su jaula de alambre, colgada de la clave (dentro de la lista) */
function sit2BombillaDN(t, x, z, k) { const B = SIT2_DN.BV, y0 = -B.HV, y = -B.HV + 70, fl = k * parpadeo(t, x * .01 + z * .003, 'bombilla');
  lamparaColgante(t, { x, y, z, y0, kind: 'bombilla', k: fl, col: [255, 206, 140], rf: 300, glow: 190, vol: .14, metal: [50, 50, 54] });
  if (z - CAM.z < 20) return; const c = PJ(x, y + 5, z), s = PS(z); ctx.strokeStyle = 'rgb(40,40,44)'; ctx.lineWidth = Math.max(.6 / U, .9 * s); ctx.beginPath();
  for (let i = -2; i <= 2; i++) { ctx.moveTo(c[0] + i * 3.2 * s, c[1] - 10 * s); ctx.quadraticCurveTo(c[0] + i * 5.4 * s, c[1] + 2 * s, c[0] + i * 2.4 * s, c[1] + 12 * s); } ctx.moveTo(c[0] - 9 * s, c[1]); ctx.lineTo(c[0] + 9 * s, c[1]); ctx.stroke(); }
/* una litera de hierro (dos camas con colchón y manta) contra la pared del lado sd, de z0 a z1 */
function sit2LiteraDN(t, sd, z0, z1, i) { const B = SIT2_DN.BV, X = SIT2_DN.X, xi = sd * (B.X - 100), xo = sd * (B.X - 8), xa = Math.min(xi, xo), xb = Math.max(xi, xo), fe = [48, 52, 58];
  sombraContacto(xa, xb, z0, z1, { r: 14, a: .5 });
  for (const zz of [z0, z1]) for (const xx of [xa + 3, xb - 3]) cil3([xx, 0, zz], [xx, -190, zz], 2.6, fe, { shine: .5 });
  for (const [yb, mi] of [[-34, i], [-146, i + 1]]) { box3({ x0: xa, x1: xb, y0: yb - 4, y1: yb, z0, z1 }, { front: fe, top: fe });
    box3({ x0: xa + 2, x1: xb - 2, y0: yb - 18, y1: yb - 4, z0: z0 + 2, z1: z1 - 2 }, { top: X.bvColchon, front: [196, 190, 172], left: [176, 170, 154], right: [176, 170, 154] });
    const M = X.bvMantas[mi % X.bvMantas.length], zm = z0 + (z1 - z0) * .35; quad3T(M, [xa - 2, yb - 19, zm], [xb + 2, yb - 19, zm], [xb + 2, yb - 19, z1 - 4], [xa - 2, yb - 19, z1 - 4], { nu: 2, nv: 3 });
    box3({ x0: xa + 8, x1: xb - 8, y0: yb - 30, y1: yb - 18, z0: z0 + 6, z1: z0 + 40 }, { top: [232, 228, 216], front: [214, 210, 198] }); }
  for (const zz of [z0, z1]) { const a = PJ(xa, -190, zz), b = PJ(xb, -190, zz); ctx.strokeStyle = cssc(fe); ctx.lineWidth = Math.max(.6 / U, 2.4 * PS(zz)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
/* un banco corrido de madera: a lo largo de z (lado sd) o a lo ancho (sd 0) */
function sit2BancoDN(x0, x1, z0, z1) { const X = SIT2_DN.X; sombraContacto(x0, x1, z0, z1, { r: 10, a: .45 });
  for (const [xx, zz] of [[x0 + 6, z0 + 6], [x1 - 6, z0 + 6], [x0 + 6, z1 - 6], [x1 - 6, z1 - 6]]) box3({ x0: xx - 3, x1: xx + 3, y0: -40, y1: 0, z0: zz - 3, z1: zz + 3 }, { front: [70, 50, 34], left: [60, 42, 30], right: [60, 42, 30] });
  box3({ x0, x1, y0: -44, y1: -38, z0, z1 }, { top: X.bvMadera, front: [110, 76, 50], left: [96, 66, 44], right: [96, 66, 44] }); }
/* la estantería de angular con las garrafas del manantial, las latas, el botiquín y la radio */
function sit2EstanteDN(t, x0, x1, z) { const fe = [70, 74, 80], z0 = z - 44; sombraContacto(x0, x1, z0, z, { r: 12, a: .45 });
  for (const xx of [x0 + 2, x1 - 2]) for (const zz of [z0 + 2, z - 2]) box3({ x0: xx - 2, x1: xx + 2, y0: -210, y1: 0, z0: zz - 2, z1: zz + 2 }, { front: fe, left: fe, right: fe });
  for (const [yy, kind] of [[-10, 'garrafas'], [-80, 'latas'], [-150, 'cajas'], [-208, 'nada']]) { box3({ x0, x1, y0: yy - 3, y1: yy, z0, z1: z }, { front: fe, top: [90, 94, 100] }); const w = x1 - x0;
    if (kind === 'garrafas') for (let i = 0; i < Math.floor(w / 34); i++) { const x = x0 + 20 + i * 34; cil3([x, yy - 3, z - 22], [x, yy - 52, z - 22], 14, [120, 170, 210], { shine: .9, a: .85, caps: true }); cil3([x, yy - 52, z - 22], [x, yy - 60, z - 22], 4, [40, 90, 170], { caps: true }); }
    if (kind === 'latas') for (let i = 0; i < Math.floor(w / 16); i++) { const x = x0 + 10 + i * 16; cil3([x, yy - 3, z - 18], [x, yy - 24, z - 18], 6.4, i % 3 ? [176, 60, 50] : [200, 190, 150], { shine: .9, caps: true }); if (i % 2) cil3([x + 4, yy - 24, z - 12], [x + 4, yy - 45, z - 12], 6.4, [150, 150, 156], { shine: .9, caps: true }); }
    if (kind === 'cajas') { box3({ x0: x0 + 8, x1: x0 + 70, y0: yy - 44, y1: yy - 3, z0: z0 + 4, z1: z - 4 }, { front: [236, 232, 222], top: [246, 244, 236] }); const p = PJ(x0 + 39, yy - 24, z0 + 3.5), s = PS(z0); ctx.fillStyle = 'rgb(200,40,40)'; ctx.fillRect(p[0] - 9 * s, p[1] - 3 * s, 18 * s, 6 * s); ctx.fillRect(p[0] - 3 * s, p[1] - 9 * s, 6 * s, 18 * s);
      box3({ x0: x0 + 80, x1: x1 - 10, y0: yy - 36, y1: yy - 3, z0: z0 + 6, z1: z - 6 }, { front: [176, 140, 96], top: [196, 160, 112] });
      if (typeof radioTP === 'function') radioTP(t, x1 - 40, -(yy - 36), z0 + 22, .8, .25); } } }
/* la compuerta: el marco empotrado, lo que hay detrás (la escalera que sube con la luz del día), la hoja de acero que gira hacia la sala, el
   volante de seis radios y los cerrojos */
function sit2CompuertaDN(t, ab) { const B = SIT2_DN.BV, Dd = B.DOOR, z = Dd.z, s = PS(z), c = PJ(Dd.x, -Dd.h, z), R = Dd.r * s; if (z - CAM.z < 30) return;
  ctx.fillStyle = 'rgb(58,60,64)'; ctx.beginPath(); ctx.arc(c[0], c[1], R * 1.18, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(26,26,30)'; ctx.beginPath(); ctx.arc(c[0], c[1], R * 1.03, 0, TAU); ctx.fill();
  if (ab > .005) { ctx.save(); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.clip();
    const g = ctx.createLinearGradient(0, c[1] + R, 0, c[1] - R); g.addColorStop(0, 'rgb(120,110,96)'); g.addColorStop(.5, 'rgb(214,200,170)'); g.addColorStop(1, 'rgb(255,244,214)'); ctx.fillStyle = g; ctx.fillRect(c[0] - R, c[1] - R, 2 * R, 2 * R);
    ctx.fillStyle = 'rgba(70,64,56,.6)'; for (let k = 0; k < 9; k++) { const y = c[1] + R - k * R * .22, w = R * (1.6 - k * .1); ctx.fillRect(c[0] - w / 2, y - R * .04, w, R * .05); } ctx.restore();
    LGT(c[0], c[1], R * 3, '255,236,196', .55 * ab); }
  /* la hoja: gira sobre la bisagra de la izquierda hacia la cámara (se estrecha y se corre a la izquierda) */
  const ang = ab * 1.5, sq = Math.cos(ang), dx = -R * (1 - sq) * 1.02, th = R * .16 * Math.sin(ang);
  ctx.save(); ctx.translate(c[0] + dx, c[1]);
  if (th > .5) { ctx.fillStyle = 'rgb(70,74,80)'; ctx.beginPath(); ctx.ellipse(-th * .5, 0, Math.max(.5, R * sq), R, 0, PI / 2, PI * 1.5); ctx.ellipse(th * .5, 0, Math.max(.5, R * sq), R, 0, PI * 1.5, PI / 2, true); ctx.fill(); }
  ctx.scale(Math.max(.04, sq), 1);
  { const g = ctx.createRadialGradient(-R * .35, -R * .4, R * .1, 0, 0, R); g.addColorStop(0, 'rgb(150,156,162)'); g.addColorStop(1, 'rgb(74,78,86)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = 'rgb(50,52,58)'; ctx.lineWidth = Math.max(1, 5 * s); for (const k of [.93, .64]) { ctx.beginPath(); ctx.arc(0, 0, R * k, 0, TAU); ctx.stroke(); }
  for (let i = 0; i < 16; i++) { const a = i * TAU / 16; ctx.fillStyle = 'rgb(176,180,186)'; ctx.beginPath(); ctx.arc(Math.cos(a) * R * .8, Math.sin(a) * R * .8, R * .03, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(214,170,40,.9)'; ctx.font = `700 ${R * .2}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A.L.M.A.', 0, R * .45); ctx.font = `${R * .09}px "Space Mono", monospace`; ctx.fillText('COMPUERTA 1 · CIERRE ESTANCO', 0, R * .63);
  /* el volante: gira mientras se abre o se cierra */
  const wa = -ab * TAU * 1.6; ctx.strokeStyle = 'rgb(160,40,36)'; ctx.lineWidth = Math.max(2, R * .055); ctx.beginPath(); ctx.arc(0, -R * .05, R * .42, 0, TAU); ctx.stroke();
  for (let i = 0; i < 6; i++) { const a = wa + i * TAU / 6; ctx.beginPath(); ctx.moveTo(0, -R * .05); ctx.lineTo(Math.cos(a) * R * .42, -R * .05 + Math.sin(a) * R * .42); ctx.stroke(); }
  ctx.fillStyle = 'rgb(60,60,66)'; ctx.beginPath(); ctx.arc(0, -R * .05, R * .1, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.arc(-R * .3, -R * .45, R * .2, 0, TAU); ctx.fill();
  ctx.restore();
  /* los cerrojos: entran en el marco al cerrar */
  const bo = clamp(1 - ab * 4); ctx.fillStyle = 'rgb(170,174,182)'; for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + PI / 8; ctx.save(); ctx.translate(c[0] + Math.cos(a) * R, c[1] + Math.sin(a) * R); ctx.rotate(a); ctx.fillRect(-R * .08 * bo, -R * .03, R * .16 * bo + .5, R * .06); ctx.restore(); }
  /* la bisagra */
  { const p = PJ(Dd.x - Dd.r * 1.12, -Dd.h, z - 2); ctx.fillStyle = 'rgb(44,46,50)'; ctx.fillRect(p[0] - 9 * s, p[1] - 40 * s, 18 * s, 80 * s); } }
function bovedaAlmaDN(t, o = {}) {
  const B = SIT2_DN.BV, X = sit2BvPaintDN(), Dd = B.DOOR;
  let ab = clamp(sitNDN(o.compuerta, 0)); if (o.cierra != null) ab = 1 - sm(seg(t, o.cierra, o.cierra + 1.6)); if (o.abre != null) ab = sm(seg(t, o.abre, o.abre + 1.6));
  const R = { compuerta: [Dd.x, Dd.h, Dd.z], umbral: [Dd.x, Dd.z - 70], abierta: ab, mesa: B.MESA.slice(), juguete: [B.MESA[0] - 16, B.MESA[1], B.MESA[2] - 2], espejo: [B.MESA[0] + 24, B.MESA[1], B.MESA[2] + 4], garrafas: B.GARRAFAS.slice(),
    sitios: B.SITIOS, vecinos: B.VECINOS };
  lightsBegin(); T0(); if (typeof SOL !== 'undefined') SOL.on = 0;
  const zc = Math.max(B.Z0, CAM.z + 20), us = (zc - B.Z0) / (B.ZB - B.Z0), sec = sit2BvSeccionDN(14);
  /* el suelo, la bóveda (en tiras, con el sombreado de las bombillas y las juntas del encofrado), la pared del fondo recortada al arco y los lados */
  { const zm = (B.Z0 + B.ZB) / 2; for (const [xa, xb] of [[-B.X, 0], [0, B.X]]) for (const [za, zb] of [[B.Z0, zm], [zm, B.ZB]]) hplane(X.bvSuelo, xa, xb, za, zb, 0); }
  /* las dos rayas amarillas del pasillo hasta la compuerta (en polígonos: en el plano del suelo saldrían en dientes) */
  for (const x of [-140, 134]) sit2PDN([[x, -.3, B.ZB - 70], [x + 6, -.3, B.ZB - 70], [x + 6, -.3, zc], [x, -.3, zc]], [196, 156, 44], .8);
  for (let i = 0; i < sec.length - 1; i++) { const [xa, ya] = sec[i], [xb, yb] = sec[i + 1], u = (i + .5) / (sec.length - 1), lit = .55 + .45 * Math.sin(u * PI);
    sit2PDN([[xa, ya, B.ZB], [xb, yb, B.ZB], [xb, yb, zc], [xa, ya, zc]], mixc([70, 68, 66], [150, 146, 138], lit)); const p = PJ(xa, ya, B.ZB), q = PJ(xa, ya, zc + 1); ctx.strokeStyle = 'rgba(40,38,36,.35)'; ctx.lineWidth = Math.max(.6 / U, 1); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  /* los regueros de humedad que bajan por la bóveda junto a las paredes */
  for (let k = 0; k < 10; k++) { const sd = k % 2 ? 1 : -1, z = 100 + hsh(k, 3) * 1300; if (z - CAM.z < 30) continue; const i0 = 2 + Math.floor(hsh(k, 4) * 3), [xa, ya] = sec[sd < 0 ? i0 : sec.length - 1 - i0], P0 = PJ(xa, ya, z), P1 = PJ(sd * B.X, -B.HW + 10, z); ctx.strokeStyle = 'rgba(50,46,40,.25)'; ctx.lineWidth = Math.max(.8 / U, 4 * PS(z)); ctx.beginPath(); ctx.moveTo(P0[0], P0[1]); ctx.lineTo(P1[0], P1[1]); ctx.stroke(); }
  ctx.save(); const AR = [[-B.X, 0, B.ZB]].concat(sec.map(([x, y]) => [x, y, B.ZB]), [[B.X, 0, B.ZB]]); if (clip3(AR)) vplane(X.bvFondo, [-B.X, B.ZB], [B.X, B.ZB], -B.HV, 0); ctx.restore();
  vplaneC(X.bvLado, [-B.X, zc], [-B.X, B.ZB], -B.HW, 0, { u0: us }); vplaneC(X.bvLado, [B.X, B.ZB], [B.X, zc], -B.HW, 0, { u1: 1 - us });
  rinconSombra([-B.X, B.ZB], [B.X, B.ZB], { h: 40, d: 40, a: .4 }); rinconSombra([-B.X, zc], [-B.X, B.ZB], { h: 30, d: 30, a: .35 }); rinconSombra([B.X, B.ZB], [B.X, zc], { h: 30, d: 30, a: .35 });
  /* los nervios de la bóveda (arcos de hormigón que sobresalen) y las dos tuberías que corren por arriba */
  for (const z of B.RIBS) put(z - 20, () => { if (z - 20 - CAM.z < 20) return; const n = sec.length; for (let i = 0; i < n - 1; i++) { const [xa, ya] = sec[i], [xb, yb] = sec[i + 1], k = 20 / B.X;
      sit2PDN([[xa, ya, z - 20], [xb, yb, z - 20], [xb * (1 - k), yb + 20, z - 20], [xa * (1 - k), ya + 20, z - 20]], [116, 112, 106]); }
    for (const sd of [-1, 1]) box3({ x0: sd < 0 ? -B.X : B.X - 22, x1: sd < 0 ? -B.X + 22 : B.X, y0: -B.HW, y1: 0, z0: z - 20, z1: z + 20 }, { front: [124, 120, 114], left: [100, 96, 90], right: [100, 96, 90] }); });
  for (const [xx, r] of [[-560, 8], [-520, 5], [580, 10]]) { const yy = -B.HW - 46; put(B.ZB - 30, () => cil3([xx, yy, Math.max(120, CAM.z + 60)], [xx, yy, B.ZB - 4], r, [118, 112, 104], { shine: .8 })); }
  /* la compuerta (en la pared, antes que todo lo de la sala) y el haz de luz que entra por ella */
  put(B.ZB - 1, () => sit2CompuertaDN(t, ab));
  if (ab > .02) put(B.ZB - 60, () => { const z0 = B.ZB - 4, z1 = B.ZB - 40 - 900 * ab, P = poly3([[-90, -.3, z0], [90, -.3, z0], [260, -.3, z1], [-260, -.3, z1]]); if (!P) return; ctx.save(); ctx.globalCompositeOperation = 'screen';
    const a = PJ(0, 0, z0), b = PJ(0, 0, z1), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, `rgba(255,236,196,${.55 * ab})`); g.addColorStop(1, 'rgba(255,236,196,0)'); ctx.fillStyle = g; ctx.fill(P); ctx.restore(); });
  /* la estantería, a la izquierda de la compuerta; las garrafas apiladas de Lina; la caja de herramientas de Botones */
  put(B.ZB - 30, () => sit2EstanteDN(t, -600, -310, B.ZB - 6));
  put(B.ZB - 30, () => sit2EstanteDN(t, 300, 560, B.ZB - 6));
  put(R.garrafas[1], () => { const [x, z] = R.garrafas; sombraContacto(x - 40, x + 80, z - 20, z + 20, { r: 10, a: .4 }); for (let i = 0; i < 3; i++) cil3([x + i * 36, 0, z], [x + i * 36, -50, z], 15, [120, 170, 210], { shine: .9, a: .85, caps: true }); cil3([x + 18, -50, z], [x + 18, -98, z], 15, [120, 170, 210], { shine: .9, a: .85, caps: true }); });
  /* las literas (a los dos lados) y los bancos corridos de delante */
  for (const [sd, z0, z1, i] of [[-1, 1120, 1320, 0], [1, 340, 540, 1], [1, 1140, 1340, 2]]) put(z0, () => sit2LiteraDN(t, sd, z0, z1, i));
  put(480, () => sit2BancoDN(-680, -600, 480, 1040)); put(700, () => sit2BancoDN(600, 680, 700, 1040)); put(540, () => sit2BancoDN(500, 680, 540, 580));
  /* el cajón del centro (la mesa de la Tetera), mantas y sacos por el suelo, un termo y unas tazas */
  if (o.mesa !== false) put(R.mesa[2] - 22, () => { const [x, h, z] = R.mesa; if (typeof cajonFrutaPR === 'function') cajonFrutaPR(x - 36, x + 36, -h, 0, z - 22, z + 22, 2); else box3({ x0: x - 36, x1: x + 36, y0: -h, y1: 0, z0: z - 22, z1: z + 22 }, { front: [158, 118, 74], top: [182, 142, 92] }); });
  for (const [x, z, w, d, k, rot] of [[-420, 820, 120, 80, 1, .1], [300, 1080, 130, 90, 2, -.2], [-200, 1300, 110, 70, 3, .05], [480, 470, 90, 60, 0, .3], [-520, 1360, 140, 80, 0, -.1]]) put(z + d / 2, () => { const c = Math.cos(rot), s_ = Math.sin(rot), Q = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([a, b]) => [x + a * c - b * s_, -.6, z + a * s_ + b * c]);
    quad3T(X.bvMantas[k], Q[3], Q[2], Q[1], Q[0], { nu: 2, nv: 2 }); });
  put(1050, () => { cil3([150, 0, 1050], [150, -30, 1050], 6, [176, 40, 40], { shine: .8, caps: true }); for (let i = 0; i < 3; i++) cil3([172 + i * 12, 0, 1046 + i * 6], [172 + i * 12, -9, 1046 + i * 6], 4, [236, 232, 222], { caps: true }); });
  /* las bombillas en jaula, con su cono de luz */
  const kL = clamp(sitNDN(o.luz, 1)); for (const [x, z] of B.LAMPS) put(z + 1, () => sit2BombillaDN(t, x, z, kL));
  if (o.items) o.items(put, t);
  polvoSala(t, { x0: -B.X + 40, x1: B.X - 40, y0: -B.HV + 40, y1: -10, z0: 120, z1: B.ZB - 40 }, { n: 160, seed: 3830, dim: .05, bright: .7 });
  flush();
  if (o.fx) o.fx(t);
  /* bajo tierra: el aire frío y oscuro (lo de las bombillas se suma después, en la capa de luz) */
  tint('92,84,108', .42);
  lightsComp(0); lightsComp(1);
  return R; }

/* ===================================================================== 4 · EL VESTÍBULO DE LOS BECARIOS (la Torre de Rejilla, a tres pisos) ===================================================================== */
/* las ventanas de la pared del fondo: [x0, x1, h0, h1] (alturas de abajo arriba) */
function sit2VbVentanasDN() { const V = SIT2_DN.VB, L = []; for (const x of [-760, -460, 300, 600]) L.push([x, x + 200, 70, 330, 0]);
  for (let p = 1; p <= V.NP; p++) for (const x of [-860, -520, -100, 320, 660]) L.push([x, x + 200, p * V.PISO + 60, p * V.PISO + 320, p]); return L; }
function sit2VbPaintDN() { const X = SIT2_DN.X; if (X.vbSuelo) return X; const V = SIT2_DN.VB, Hh = V.TECHO;
  X.vbSuelo = matMarble(2 * V.X, V.ZB - V.Z0, { seed: 3851, c: [176, 178, 182], d: .45, veins: 50 });
  { const g = X.vbSuelo.g, w = 2 * V.X, h = V.ZB - V.Z0; g.strokeStyle = 'rgba(90,92,100,.45)'; g.lineWidth = 1.6; for (let x = 0; x <= w; x += 110) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += 110) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    texDesgaste(X.vbSuelo, { manchas: 10, manchaR: 80, manchaCol: [120, 120, 126], grano: .15, seed: 3852 }); }
  /* la pared del fondo: paneles de piedra gris de 2 × 1 m con su junta, y el rótulo SINERGIA S.A. sobre el ascensor */
  X.vbFondo = matPlaster(2 * V.X, Hh, { seed: 3853, c: [168, 170, 176], cracks: 0, d: .4 });
  { const g = X.vbFondo.g, w = 2 * V.X; g.strokeStyle = 'rgba(70,72,80,.5)'; g.lineWidth = 1.4; for (let y = 0; y <= Hh; y += 95) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } for (let y = 0; y < Hh; y += 95) for (let x = (y / 95 % 2) * 100; x <= w; x += 200) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 95); g.stroke(); }
    g.fillStyle = 'rgb(70,72,80)'; g.font = '700 40px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SINERGIA  S.A.', w / 2, Hh - 300); g.font = '700 14px "Space Mono", monospace'; g.fillText('TODO CONSTA', w / 2, Hh - 268);
    texDesgaste(X.vbFondo, { ao: [60, 20, 30, 30], aoA: .35, polvo: 60, polvoA: .1, mugre: 30, mugreA: .2, seed: 3854 }); }
  X.vbLado = matPlaster(V.ZB - V.Z0, Hh, { seed: 3855, c: [158, 160, 166], cracks: 0, d: .4 });
  { const g = X.vbLado.g, w = V.ZB - V.Z0; g.strokeStyle = 'rgba(70,72,80,.45)'; g.lineWidth = 1.4; for (let y = 0; y <= Hh; y += 95) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } for (let y = 0; y < Hh; y += 95) for (let x = (y / 95 % 2) * 100; x <= w; x += 200) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 95); g.stroke(); }
    texDesgaste(X.vbLado, { ao: [60, 20, 30, 30], aoA: .35, mugre: 30, mugreA: .2, seed: 3856 }); }
  /* lo de fuera de las ventanas: el cielo de lluvia y las torres grises (una sola textura para todas) */
  X.vbFuera = (() => { const T = tex(200, 260, 1.2), g = T.g, r = mulberry32(3857), gr = g.createLinearGradient(0, 0, 0, 260); gr.addColorStop(0, 'rgb(150,156,168)'); gr.addColorStop(1, 'rgb(186,190,198)'); g.fillStyle = gr; g.fillRect(0, 0, 200, 260);
    for (let i = 0; i < 6; i++) { const x = r() * 200, w = 30 + r() * 40, h = 80 + r() * 160; g.fillStyle = `rgb(${110 + r() * 30},${114 + r() * 30},${124 + r() * 30})`; g.fillRect(x, 260 - h, w, h); g.fillStyle = 'rgba(200,206,220,.5)'; for (let y = 260 - h + 6; y < 256; y += 9) for (let k = x + 4; k < x + w - 4; k += 8) if (r() < .5) g.fillRect(k, y, 4, 4); }
    g.strokeStyle = 'rgba(230,236,246,.35)'; g.lineWidth = .6; for (let i = 0; i < 90; i++) { const x = r() * 200, y = r() * 260; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + 14); g.stroke(); } return T; })();
  return X; }
/* una ventana plastificada en la pared del fondo (x0…x1, alturas h0…h1, en z): lo de fuera, la lámina con su brillo y su cinta y LA ESQUINA de arriba a
   la derecha que se levanta (e 0…1): el plástico se dobla por una diagonal y la solapa cuelga; por lo destapado se ve la lluvia de verdad */
function sit2VentanaPlastDN(t, W_, z, e, ll, i) { const [x0, x1, h0, h1] = W_, X = SIT2_DN.X; if (z - CAM.z < 30) return; const s = PS(z), w = x1 - x0, h = h1 - h0;
  /* el marco */
  sit2PDN([[x0 - 10, -h1 - 10, z], [x1 + 10, -h1 - 10, z], [x1 + 10, -h0 + 10, z], [x0 - 10, -h0 + 10, z]], [84, 86, 94]);
  vplane(X.vbFuera, [x0, z - .2], [x1, z - .2], -h1, -h0, { n: 1 });
  const a = w * sm(e), b = h * sm(e);   /* la diagonal: corta a lo largo de arriba (a) y de la derecha (b); a 1, de esquina a esquina */
  const C = [x1, h1], Pa = [x1 - a, h1], Pb = [x1, h1 - b], fold = e > .01;
  /* la lámina que sigue pegada (todo menos el triángulo de la esquina) */
  const lam = fold ? [[x0, h1], [x1 - a, h1], [x1, h1 - b], [x1, h0], [x0, h0]] : [[x0, h1], [x1, h1], [x1, h0], [x0, h0]];
  const P3 = lam.map(([x, y]) => [x, -y, z - .8]), P = poly3(P3);
  if (P) { ctx.fillStyle = 'rgba(206,214,232,.38)'; ctx.fill(P); ctx.save(); ctx.clip(P); const A_ = PJ(x0, -h1, z), B_ = PJ(x1, -h0, z), u = .35 + .25 * Math.sin(t * .7 + i), g = ctx.createLinearGradient(A_[0], A_[1], B_[0], B_[1]);
    g.addColorStop(clamp(u - .12), 'rgba(255,255,255,0)'); g.addColorStop(clamp(u), 'rgba(255,255,255,.42)'); g.addColorStop(clamp(u + .05), 'rgba(255,255,255,.12)'); g.addColorStop(clamp(u + .16), 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(A_[0], A_[1], B_[0] - A_[0], B_[1] - A_[1]); ctx.restore();
    ctx.strokeStyle = 'rgba(214,206,170,.85)'; ctx.lineWidth = Math.max(.8 / U, 6 * s); ctx.stroke(P); }
  if (fold) { /* la solapa: el triángulo de la esquina reflejado sobre la diagonal (cuelga hacia dentro, por delante) */
    const dx = Pb[0] - Pa[0], dy = Pb[1] - Pa[1], L2 = dx * dx + dy * dy || 1, ref = ([px, py]) => { const k = ((px - Pa[0]) * dx + (py - Pa[1]) * dy) / L2, fx = Pa[0] + k * dx, fy = Pa[1] + k * dy; return [2 * fx - px, 2 * fy - py]; };
    const Cr = ref(C), F = [[Pa[0], -Pa[1], z - 3], [Pb[0], -Pb[1], z - 3], [Cr[0], -Cr[1], z - 3 - 14 * e]], Q = poly3(F);
    /* por lo destapado entra el aire: un poco más oscuro y con la lluvia de verdad */
    const H_ = poly3([[Pa[0], -Pa[1], z - .9], [C[0], -C[1], z - .9], [Pb[0], -Pb[1], z - .9]]); if (H_) { ctx.save(); ctx.clip(H_); ctx.fillStyle = 'rgba(60,66,80,.25)'; ctx.fill(H_);
      ctx.strokeStyle = 'rgba(236,240,250,.6)'; ctx.lineWidth = Math.max(.6 / U, .8 * s); ctx.beginPath(); for (let k = 0; k < 30; k++) { const u = ((t * (2 + hsh(k, i) ) + hsh(k, 3 + i)) % 1), xx = x1 - hsh(k, 5 + i) * a, yy = h1 - u * b * 1.2, p = PJ(xx, -yy, z - .9), q = PJ(xx - 4, -yy + 16, z - .9); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke(); ctx.restore(); }
    if (Q) { ctx.fillStyle = 'rgba(226,232,244,.55)'; ctx.fill(Q); const m = PJ((Pa[0] + Pb[0]) / 2, -(Pa[1] + Pb[1]) / 2, z - 3), c = PJ(Cr[0], -Cr[1], z - 3), g = ctx.createLinearGradient(m[0], m[1], c[0], c[1]); g.addColorStop(0, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(150,160,184,.3)'); ctx.fillStyle = g; ctx.fill(Q);
      ctx.strokeStyle = 'rgba(214,206,170,.9)'; ctx.lineWidth = Math.max(.8 / U, 5 * s); ctx.beginPath(); const p0 = PJ(Cr[0], -Cr[1], z - 3), p1 = PJ(Pa[0], -Pa[1], z - 3), p2 = PJ(Pb[0], -Pb[1], z - 3); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p0[0], p0[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = Math.max(.6 / U, 1.2 * s); ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); } } }
/* la lluvia que entra por una ventana destapada: una cortina de rayas que sale del hueco hacia la sala y cae al suelo del piso (hFl) */
function sit2LluviaEntraDN(t, W_, z, e, ll, hFl, i) { const k = ll * sm(clamp((e - .25) / .5)); if (k < .02 || z - CAM.z < 40) return; const [x0, x1, , h1] = W_, n = Math.round(60 * k);
  ctx.strokeStyle = `rgba(226,234,248,${.62 * k})`; ctx.lineWidth = Math.max(.7 / U, 1.5 * PS(z - 60)); ctx.beginPath();
  for (let j = 0; j < n; j++) { const h = q => hsh(j + i * 61, q + 300), per = .55 + h(1) * .3, u = ((t / per + h(2)) % 1), xx = lerp(x0 + 30, x1, h(3)), dz = 30 + u * (160 + h(4) * 140), yy = (h1 - 20) - u * (h1 - 20 - hFl), zz = z - dz; if (zz - CAM.z < 30) continue;
    const p = PJ(xx - u * 30, -yy, zz), q = PJ(xx - u * 30 - 3, -yy + 22, zz + 6); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); }
  ctx.stroke(); }
/* un chorro que cae del canto de una pasarela hasta el suelo: una lámina que tiembla, rayas que bajan y, abajo, el chapoteo con sus gotas */
function sit2ChorroDN(t, x, h0, z, k, i) { if (k < .02 || z - CAM.z < 30) return; const s = PS(z), w = 9 + hsh(i, 3) * 9, a = PJ(x, -h0, z), b = PJ(x, 0, z), wob = Math.sin(t * 7 + i) * 3 * s;
  { const g = ctx.createLinearGradient(b[0] - w * s, 0, b[0] + w * s, 0); g.addColorStop(0, 'rgba(220,230,246,0)'); g.addColorStop(.5, `rgba(232,240,252,${.55 * k})`); g.addColorStop(1, 'rgba(220,230,246,0)'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(a[0] - w * .4 * s, a[1]); ctx.lineTo(a[0] + w * .4 * s, a[1]); ctx.quadraticCurveTo(a[0] + w * .6 * s + wob, (a[1] + b[1]) / 2, b[0] + w * s + wob, b[1]); ctx.lineTo(b[0] - w * s + wob, b[1]); ctx.quadraticCurveTo(a[0] - w * .6 * s + wob, (a[1] + b[1]) / 2, a[0] - w * .4 * s, a[1]); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = `rgba(255,255,255,${.6 * k})`; ctx.lineWidth = Math.max(.7 / U, 1.4 * s); ctx.beginPath();
  for (let j = 0; j < 7; j++) { const u = ((t * 1.6 + j / 7 + hsh(i, j)) % 1), y = lerp(a[1], b[1], u), dx = (hsh(i, j + 9) - .5) * w * s + wob * u; ctx.moveTo(a[0] + dx, y); ctx.lineTo(a[0] + dx, Math.min(b[1], y + 46 * s)); } ctx.stroke();
  /* el chapoteo: un anillo que se abre y gotas que saltan */
  for (let r = 0; r < 2; r++) { const u = ((t * 2.4 + r * .5 + hsh(i, 21)) % 1), P = poly3(Array.from({ length: 14 }, (_, q) => { const an = q / 14 * TAU; return [x + Math.cos(an) * (8 + u * 40), -.5, z + Math.sin(an) * (4 + u * 18)]; })); if (P) { ctx.strokeStyle = `rgba(236,242,252,${.6 * (1 - u) * k})`; ctx.lineWidth = Math.max(.6 / U, 1.2 * s); ctx.stroke(P); } }
  ctx.fillStyle = `rgba(240,246,255,${.8 * k})`; for (let j = 0; j < 8; j++) { const u = ((t * 2 + hsh(i, j + 30)) % 1), an = hsh(i, j + 40) * PI, hh = Math.sin(u * PI) * (14 + hsh(i, j + 50) * 18), p = PJ(x + Math.cos(an) * u * 34 * (j % 2 ? 1 : -1), -hh, z - Math.sin(an) * u * 20); ctx.fillRect(p[0] - s, p[1] - s, 2.2 * s, 2.2 * s); } }
/* una escalera recta de (xa, ha, za) a (xa, hb, zb), de ancho w en x (de xa a xa + w): peldaños, zancas y barandilla; vista desde abajo, la losa */
function sit2EscaleraDN(xa, w, ha, hb, za, zb) { const n = Math.round((hb - ha) / 18), col = [150, 152, 160], xl = Math.min(xa, xa + w), xr = Math.max(xa, xa + w), hc = -CAM.y;
  if (Math.max(za, zb) - CAM.z < 30) return;
  if (hc < ha) sit2PDN([[xl, -ha + 26, za], [xr, -ha + 26, za], [xr, -hb + 26, zb], [xl, -hb + 26, zb]], shc(col, -.4));
  else for (let k = n - 1; k >= 0; k--) { const y0 = ha + (k + 1) * (hb - ha) / n, y1 = ha + k * (hb - ha) / n, z0 = za + k * (zb - za) / n, z1 = za + (k + 1) * (zb - za) / n; if (z0 - CAM.z < 20) continue;
    if (hc > y0) sit2PDN([[xl, -y0, z1], [xr, -y0, z1], [xr, -y0, z0], [xl, -y0, z0]], shc(col, .15)); sit2PDN([[xl, -y0, z0], [xr, -y0, z0], [xr, -y1, z0], [xl, -y1, z0]], shc(col, -.12)); }
  /* las zancas (la que se ve) */
  for (const x of [xl, xr]) if ((x === xl && CAM.x < xl) || (x === xr && CAM.x > xr)) sit2PDN([[x, -hb - 6, zb], [x, -hb + 26, zb], [x, -ha + 26, za], [x, -ha - 6, za]], shc(col, -.28));
  /* la barandilla del lado de la sala: el pasamanos y unos barrotes */
  const xi = w > 0 ? xr : xl, a = PJ(xi, -ha - 100, za), b = PJ(xi, -hb - 100, zb), s = PS((za + zb) / 2); ctx.strokeStyle = 'rgb(80,82,90)'; ctx.lineWidth = Math.max(.8 / U, 3 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
  for (let k = 0; k <= 6; k++) { const u = k / 6, y = lerp(ha, hb, u), zz = lerp(za, zb, u), p = PJ(xi, -y, zz), q = PJ(xi, -y - 100, zz); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke(); }
/* las pasarelas en U a la altura hp, por piezas para que se ordenen con la gente: 'suelo' (lo pisado, detrás de todos), 'fondo' (el canto, la cara de
   abajo con sus fluorescentes y la barandilla de vidrio del tramo del fondo) y, en los lados, un tramo de za a zb (canto, cara de abajo y vidrio) */
function sit2PasarelaDN(t, hp, parte, sd, za, zb) { const V = SIT2_DN.VB, Zg = V.ZB - V.GD, Xi = V.X - V.LADO, col = [176, 178, 184], vid = 'rgba(200,214,226,.16)';
  if (parte === 'suelo') { if (CAM.y >= -hp) return; const zc = Math.max(V.Z0, CAM.z + 40); sit2PDN([[-Xi, -hp, V.ZB], [Xi, -hp, V.ZB], [Xi, -hp, Zg], [-Xi, -hp, Zg]], [150, 152, 158]);
    for (const s_ of [-1, 1]) sit2PDN([[s_ * Xi, -hp, Zg + 1], [s_ * V.X, -hp, Zg + 1], [s_ * V.X, -hp, zc], [s_ * Xi, -hp, zc]], [150, 152, 158]); return; }
  if (parte === 'fondo') { if (CAM.y > -hp) sit2PDN([[-Xi, -hp + 34, Zg], [Xi, -hp + 34, Zg], [Xi, -hp + 34, V.ZB], [-Xi, -hp + 34, V.ZB]], [120, 122, 130]);
    sit2PDN([[-Xi, -hp, Zg], [Xi, -hp, Zg], [Xi, -hp + 34, Zg], [-Xi, -hp + 34, Zg]], col);
    for (let x = -Xi + 160; x < Xi; x += 320) { const a = PJ(x - 60, -hp + 34, Zg + 60), b = PJ(x + 60, -hp + 34, Zg + 60); ctx.fillStyle = 'rgb(236,240,248)'; ctx.fillRect(a[0], a[1] - 1, b[0] - a[0], Math.max(1, 3 * PS(Zg))); LGT((a[0] + b[0]) / 2, a[1] + 30 * PS(Zg), 160 * PS(Zg), '226,234,255', .18); }
    const G = poly3([[-Xi, -hp - 105, Zg - 2], [Xi, -hp - 105, Zg - 2], [Xi, -hp, Zg - 2], [-Xi, -hp, Zg - 2]]); if (G) { ctx.fillStyle = vid; ctx.fill(G); }
    const s = PS(Zg), a = PJ(-Xi, -hp - 105, Zg - 2), b = PJ(Xi, -hp - 105, Zg - 2); ctx.fillStyle = 'rgb(96,98,106)'; ctx.fillRect(a[0], a[1] - 2.5 * s, b[0] - a[0], 5 * s); ctx.strokeStyle = 'rgba(80,82,90,.9)'; ctx.lineWidth = Math.max(.6 / U, 2 * s); ctx.beginPath(); for (let x = -Xi; x <= Xi; x += 150) { const p = PJ(x, -hp - 105, Zg - 2), q = PJ(x, -hp, Zg - 2); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = Math.max(.6 / U, 1 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1] + 8 * s); ctx.lineTo(b[0], b[1] + 8 * s); ctx.stroke(); return; }
  /* un tramo de lado */
  const xi = sd * Xi, xo = sd * V.X; if (zb - CAM.z < 30) return; za = Math.max(za, CAM.z + 30);
  if (CAM.y > -hp) sit2PDN([[xi, -hp + 34, za], [xo, -hp + 34, za], [xo, -hp + 34, zb], [xi, -hp + 34, zb]], [120, 122, 130]);
  if (CAM.x * sd < Xi) sit2PDN([[xi, -hp, za], [xi, -hp, zb], [xi, -hp + 34, zb], [xi, -hp + 34, za]], col);
  const G = poly3([[xi, -hp - 105, za], [xi, -hp - 105, zb], [xi, -hp, zb], [xi, -hp, za]]); if (G) { ctx.fillStyle = vid; ctx.fill(G); }
  const a = PJ(xi, -hp - 105, za), b = PJ(xi, -hp - 105, zb), q = PJ(xi, -hp, za); ctx.strokeStyle = 'rgb(96,98,106)'; ctx.lineWidth = Math.max(.8 / U, 5 * PS((za + zb) / 2)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  ctx.lineWidth = Math.max(.6 / U, 2 * PS(za)); ctx.strokeStyle = 'rgba(80,82,90,.9)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
/* los sitios para los becarios: en cada piso, a lo largo de la barandilla del fondo y de los lados; en las escaleras; y en la planta baja, contra las paredes */
function sit2VbSitiosDN() { const V = SIT2_DN.VB; if (SIT2_DN.X.vbSitios) return SIT2_DN.X.vbSitios; const S = [], F = [], Zg = V.ZB - V.GD, Xi = V.X - V.LADO;
  for (let p = 1; p <= V.NP; p++) { const h = p * V.PISO;
    F.push({ piso: p, h, tramo: 'fondo', x0: -Xi + 40, x1: Xi - 40, z0: Zg + 30, z1: V.ZB - 30 });
    for (let k = 0; k < 2; k++) for (let x = -Xi + 50 + k * 40; x < Xi - 30; x += 78) S.push({ x: x + (hsh(x, p) - .5) * 16, h, z: Zg + 34 + k * 70, piso: p, tramo: 'fondo', mira: hsh(x, p + 3) < .5 ? 1 : -1 });
    for (const sd of [-1, 1]) { F.push({ piso: p, h, tramo: sd < 0 ? 'izq' : 'der', x0: sd < 0 ? -V.X + 30 : Xi + 30, x1: sd < 0 ? -Xi - 30 : V.X - 30, z0: 120, z1: Zg - 20 });
      for (let z = 160; z < Zg - 20; z += 92) S.push({ x: sd * (Xi + 46) + (hsh(z, p + sd) - .5) * 18, h, z, piso: p, tramo: sd < 0 ? 'izq' : 'der', mira: -sd }); } }
  /* las escaleras: un becario cada tres peldaños */
  for (const [x, w, ha, hb, za, zb, p] of V.ESC) { F.push({ piso: p, h: ha, tramo: 'escalera', x0: Math.min(x, x + w), x1: Math.max(x, x + w), z0: za, z1: zb, h1: hb });
    for (let k = 1; k < 6; k++) { const u = k / 6; S.push({ x: x + w / 2, h: lerp(ha, hb, u), z: lerp(za, zb, u), piso: p, tramo: 'escalera', mira: w > 0 ? -1 : 1 }); } }
  /* la planta baja: dos filas contra la pared del fondo, a los lados del ascensor */
  for (let k = 0; k < 2; k++) for (let x = -V.X + 260; x < V.X - 240; x += 84) { if (Math.abs(x) < 200) continue; S.push({ x: x + (hsh(x, 9 + k) - .5) * 20, h: 0, z: V.ZB - 60 - k * 90, piso: 0, tramo: 'suelo', mira: hsh(x, 11 + k) < .5 ? 1 : -1 }); }
  F.push({ piso: 0, h: 0, tramo: 'suelo', x0: -V.X + 240, x1: V.X - 240, z0: V.ZB - 200, z1: V.ZB - 40 });
  S.sort((a, b) => b.z - a.z); return (SIT2_DN.X.vbSitios = { sitios: S, filas: F, becarios: { sitios: S.map(q => [q.x, q.h, q.z]) } }); }
function vestibuloBecasDN(t, o = {}) {
  const V = SIT2_DN.VB, X = sit2VbPaintDN(), Zg = V.ZB - V.GD, Xi = V.X - V.LADO, zc = Math.max(V.Z0, CAM.z + 40), us = (zc - V.Z0) / (V.ZB - V.Z0), HT = V.TECHO;
  const SS = sit2VbSitiosDN(), es = clamp(sitNDN(o.esquinas, 0)), ll = clamp(sitNDN(o.lluvia, 0)), t0l = o.lluvia0 ?? -1e9, moja = ll * clamp((t - t0l) / 6), VN = sit2VbVentanasDN();
  const ven = VN.map((W_, i) => ({ x0: W_[0], x1: W_[1], h0: W_[2], h1: W_[3], z: V.ZB, piso: W_[4], e: clamp((es - .08 - hsh(i, 77) * .5) / .4) }));
  const R = { arco: [0, 0, 520], ascensor: [0, 0, V.ZB - 30], mostrador: [-445, 60, 560], filas: SS.filas, sitios: SS.sitios, becarios: SS.becarios, ventanas: ven };
  lightsBegin(); T0(); if (typeof SOL !== 'undefined') SOL.on = 0;
  /* suelo, techo con la claraboya, el fondo y los lados (hasta arriba) */
  hplane(X.vbSuelo, -V.X, V.X, V.Z0, V.ZB, 0);
  if (CAM.y > -HT) { sit2PDN([[-V.X, -HT, V.ZB], [V.X, -HT, V.ZB], [V.X, -HT, zc], [-V.X, -HT, zc]], [140, 142, 150]); const P = poly3([[-600, -HT + 1, V.ZB - 200], [600, -HT + 1, V.ZB - 200], [600, -HT + 1, 200], [-600, -HT + 1, 200]]); if (P) { ctx.fillStyle = 'rgb(196,202,214)'; ctx.fill(P); ctx.save(); ctx.clip(P); ctx.strokeStyle = 'rgba(80,84,96,.8)'; ctx.lineWidth = Math.max(1, 2 * PS(800)); ctx.beginPath(); for (let x = -600; x <= 600; x += 150) { const a = PJ(x, -HT, 200), b = PJ(x, -HT, V.ZB - 200); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); ctx.restore(); } }
  vplane(X.vbFondo, [-V.X, V.ZB], [V.X, V.ZB], -HT, 0);
  vplaneC(X.vbLado, [-V.X, zc], [-V.X, V.ZB], -HT, 0, { u0: us }); vplaneC(X.vbLado, [V.X, V.ZB], [V.X, zc], -HT, 0, { u1: 1 - us });
  rinconSombra([-V.X, V.ZB], [V.X, V.ZB], { h: 30, d: 30, a: .3 });
  /* la sombra de cada pasarela en la pared del fondo (debajo de la losa) */
  for (let p = 1; p <= V.NP; p++) { const yT = -p * V.PISO + 34, a = PJ(0, yT, V.ZB - .5), b = PJ(0, yT + 150, V.ZB - .5), P = poly3([[-V.X, yT, V.ZB - .5], [V.X, yT, V.ZB - .5], [V.X, yT + 150, V.ZB - .5], [-V.X, yT + 150, V.ZB - .5]]); if (!P) continue;
    const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(40,42,52,.45)'); g.addColorStop(1, 'rgba(40,42,52,0)'); ctx.fillStyle = g; ctx.fill(P); }
  /* las ventanas (en la pared, antes que todo lo de la sala) */
  for (let i = 0; i < ven.length; i++) { const W_ = VN[i], v = ven[i]; sit2VentanaPlastDN(t, W_, V.ZB - 1, v.e, ll, i); }
  /* el ascensor del tejado, en medio del fondo */
  { const z = V.ZB - 1, a = PJ(-90, -230, z), b = PJ(90, 0, z), s = PS(z); ctx.fillStyle = 'rgb(66,68,76)'; ctx.fillRect(a[0] - 12 * s, a[1] - 12 * s, b[0] - a[0] + 24 * s, b[1] - a[1] + 12 * s); ctx.fillStyle = 'rgb(150,154,164)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(60,62,70)'; ctx.fillRect((a[0] + b[0]) / 2 - s, a[1], 2 * s, b[1] - a[1]);
    ctx.fillStyle = 'rgb(40,42,48)'; ctx.fillRect(a[0] + 40 * s, a[1] - 40 * s, b[0] - a[0] - 80 * s, 22 * s); ctx.fillStyle = 'rgb(200,204,214)'; ctx.font = `700 ${Math.max(3, 13 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('TEJADO ▲', (a[0] + b[0]) / 2, a[1] - 29 * s); }
  /* las pasarelas y las escaleras (cada piso, de arriba abajo; los lados antes que el fondo) */
  for (let p = V.NP; p >= 1; p--) { const hp = p * V.PISO; put(V.ZB + 2 + p * .01, () => sit2PasarelaDN(t, hp, 'suelo')); put(Zg - 1 - p * .01, () => sit2PasarelaDN(t, hp, 'fondo'));
    for (const sd of [-1, 1]) for (let za = 114; za < Zg; za += 92) { const zb = Math.min(Zg, za + 92); put(za - 1 + p * .001, () => sit2PasarelaDN(t, hp, 'lado', sd, za, zb)); } }
  for (const [x, w, ha, hb, za, zb] of V.ESC) put(zb + 2, () => sit2EscaleraDN(x, w, ha, hb, za, zb));
  /* el mostrador de seguridad y el arco escáner */
  put(560, () => { const x0 = -560, x1 = -330, z0 = 560, z1 = 640; sombraContacto(x0, x1, z0, z1, { r: 18, a: .45 }); box3({ x0, x1, y0: -100, y1: 0, z0, z1 }, { front: [110, 112, 120], top: [150, 152, 160], left: [96, 98, 106], right: [96, 98, 106] }); box3({ x0: x0 - 6, x1: x1 + 6, y0: -106, y1: -100, z0: z0 - 6, z1 }, { front: [80, 82, 90], top: [170, 172, 180] }); });
  if (typeof arcoEscaner === 'function' && typeof VE !== 'undefined') put(VE.ARCO.z + 12, () => arcoEscaner(t, o.arco || {}));
  /* la lluvia que entra: por cada ventana destapada, una cortina hacia la sala; y lo que chorrea por los cantos de las pasarelas */
  const kCh = ll * clamp(es * 1.6 - .3), chorros = [];
  if (ll > .02) { ven.forEach((v, i) => put(V.ZB - 90 - v.piso * .01, () => sit2LluviaEntraDN(t, VN[i], V.ZB - 2, v.e, ll, v.piso * V.PISO, i)));
    /* los chorros que caen de los cantos de las pasarelas (cuatro por piso, cada uno en su sitio) y del canto de los lados */
    if (kCh > .02) for (let p = 1; p <= V.NP; p++) for (let j = 0; j < 4; j++) { const x = -Xi + 120 + ((j + .2 + .6 * hsh(j, p)) / 4) * (2 * Xi - 240), i = p * 10 + j, kk = kCh * clamp((es - .3 - hsh(i, 7) * .3) / .2); if (kk < .02) continue; chorros.push([x, Zg - 8]); put(Zg - 8, () => sit2ChorroDN(t, x, p * V.PISO - 34, Zg - 8, kk, i)); }
    if (kCh > .02) for (const sd of [-1, 1]) for (let p = 1; p <= V.NP; p++) { const z = 380 + p * 210 + (sd > 0 ? 120 : 0), i = 100 + p * 3 + (sd > 0 ? 1 : 0), x = sd * (Xi - 8); chorros.push([x, z]); put(z - 1, () => sit2ChorroDN(t, x, p * V.PISO - 34, z, kCh * .8, i)); } }
  /* el suelo mojado: se oscurece entero (más al fondo, debajo de las ventanas y de las pasarelas), brilla con lo que cae y le salen ondas */
  if (moja > .02) put(V.ZB + 1, () => { const zn = Math.max(V.Z0, CAM.z + 40), P = poly3([[-V.X, -.4, V.ZB], [V.X, -.4, V.ZB], [V.X, -.4, zn], [-V.X, -.4, zn]]); if (!P) return; ctx.save(); const a = PJ(0, 0, V.ZB), b = PJ(0, 0, zn), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, `rgba(40,48,64,${.42 * moja})`); g.addColorStop(.45, `rgba(40,48,64,${.26 * moja})`); g.addColorStop(1, `rgba(40,48,64,${.1 * moja})`); ctx.fillStyle = g; ctx.fill(P);
    ctx.globalCompositeOperation = 'screen'; for (const [cx, cz] of chorros) { const q = PJ(cx, -.4, cz), qq = PJ(cx, -.4, Math.max(zn, cz - 500)), s = PS(cz), gg = ctx.createLinearGradient(0, q[1], 0, qq[1]); gg.addColorStop(0, `rgba(220,228,244,${.4 * moja})`); gg.addColorStop(1, 'rgba(220,228,244,0)'); ctx.fillStyle = gg; ctx.fillRect(q[0] - 14 * s, q[1], 28 * s, qq[1] - q[1]); } ctx.globalCompositeOperation = 'source-over';
    ctx.globalCompositeOperation = 'screen'; for (const v of ven) if (v.piso === 0 || v.e > .3) { const q = PJ((v.x0 + v.x1) / 2, -.4, V.ZB - 40), qq = PJ((v.x0 + v.x1) / 2, -.4, Zg - 200), s = PS(V.ZB - 40), gg = ctx.createLinearGradient(0, q[1], 0, qq[1]); gg.addColorStop(0, `rgba(200,210,230,${.35 * moja})`); gg.addColorStop(1, 'rgba(200,210,230,0)'); ctx.fillStyle = gg; ctx.fillRect(q[0] - 50 * s, q[1], 100 * s, qq[1] - q[1]); }
    ctx.restore(); ctx.lineWidth = Math.max(.6 / U, .8 * PS(1300)); for (let j = 0; j < 70; j++) { const per = 1 + hsh(j, 1), u = ((t / per + hsh(j, 2)) % 1), x = (hsh(j, 3) - .5) * 1900, z = 300 + hsh(j, 4) * 1150; if (hsh(j, 5) > moja) continue; const Q = poly3(Array.from({ length: 12 }, (_, k) => { const an = k / 12 * TAU; return [x + Math.cos(an) * u * 30, -.5, z + Math.sin(an) * u * 12]; })); if (Q) { ctx.strokeStyle = `rgba(230,236,250,${.45 * (1 - u) * moja})`; ctx.stroke(Q); } } });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  for (const x of [-700, 0, 700]) { const p = PJ(x, -HT + 30, 600); LGT(p[0], p[1] + 120, 600 * PS(600), '230,236,255', .1); }
  lightsComp(0);
  if (ll > .02 && typeof lluviaTN === 'function') lluviaTN(t, .25 * ll * es, { viento: .1, a: .35 });
  sitGrisDN(sitNDN(o.gris, .92));
  const P = typeof sitPitaDN === 'function' ? sitPitaDN(t, o.pita) : null, txts = o.textos || (typeof SIT_ARCO_DN !== 'undefined' ? SIT_ARCO_DN.textos : ['EXPULSADO', 'EXPULSADA']);
  sitColorDN(t, o, P && typeof sitArcoRojoDN === 'function' ? () => sitArcoRojoDN(t, P, txts[Math.min(P.i, txts.length - 1)] || '') : null);
  return R; }

/* ===================================================================== 5 · REJILLA, SOLA: LA SALIDA DE LA TORRE HACIA LA PARADA ===================================================================== */
/* la Torre de Sinergia en la calle: el portal (cristal, luz, el rótulo) y treinta plantas de ventanas; las encendidas van en `luces` (después del velo) */
function sit2TorreCalleDN(t, apaga) { const S = SIT2_DN.SAL, z = S.ZT, x0 = S.T0, x1 = S.T1, Ht = S.GH + S.NP * S.PL; if (z - CAM.z < 40) return;
  const nc = 9, cw = (x1 - x0) / nc, pl = f => clamp((apaga * (S.NP + 2) - (S.NP - 1 - f)) / 1.2);   /* lo apagada que está la planta f (0 la de abajo) */
  { sit2PDN([[x0, -Ht, z], [x1, -Ht, z], [x1, 0, z], [x0, 0, z]], [96, 100, 112]); if (CAM.x < x0) sit2PDN([[x0, -Ht, z + 300], [x0, -Ht, z], [x0, 0, z], [x0, 0, z + 300]], [70, 74, 84]); if (CAM.x > x1) sit2PDN([[x1, -Ht, z], [x1, -Ht, z + 300], [x1, 0, z + 300], [x1, 0, z]], [70, 74, 84]);
    /* las aristas: un filo de luz a la izquierda y la sombra a la derecha */
    sit2PDN([[x0, -Ht, z - .3], [x0 + 24, -Ht, z - .3], [x0 + 24, 0, z - .3], [x0, 0, z - .3]], [130, 134, 148]); sit2PDN([[x1 - 30, -Ht, z - .3], [x1, -Ht, z - .3], [x1, 0, z - .3], [x1 - 30, 0, z - .3]], [64, 68, 78]);
    /* la coronación: el pretil, la caseta y, arriba del todo, la silueta del Gran Escáner con su luz roja */
    sit2PDN([[x0 - 20, -Ht - 60, z - 10], [x1 + 20, -Ht - 60, z - 10], [x1 + 20, -Ht, z - 10], [x0 - 20, -Ht, z - 10]], [118, 122, 136]);
    sit2PDN([[x0 + 200, -Ht - 330, z + 120], [x0 + 520, -Ht - 330, z + 120], [x0 + 520, -Ht - 60, z + 120], [x0 + 200, -Ht - 60, z + 120]], [104, 108, 122]);
    for (const lx of [x0 + 640, x1 - 300]) sit2PDN([[lx, -Ht - 520, z + 200], [lx + 30, -Ht - 520, z + 200], [lx + 30, -Ht - 60, z + 200], [lx, -Ht - 60, z + 200]], [112, 116, 130]);
    sit2PDN([[x0 + 580, -Ht - 600, z + 200], [x1 - 240, -Ht - 600, z + 200], [x1 - 240, -Ht - 520, z + 200], [x0 + 580, -Ht - 520, z + 200]], [126, 130, 144]);
    if ((t % 1.6) < .8) { const rp = PJ(x1 - 260, -Ht - 640, z + 200); ctx.fillStyle = 'rgb(255,70,56)'; ctx.beginPath(); ctx.arc(rp[0], rp[1], Math.max(1.5 / U, 6 * PS(z)), 0, TAU); ctx.fill(); LGT(rp[0], rp[1], 200 * PS(z), '255,60,50', .5); }
    /* las ventanas apagadas (cristal oscuro) y los forjados */
    ctx.fillStyle = 'rgb(36,40,50)';
    for (let f = 0; f < S.NP; f++) { const yb = S.GH + f * S.PL; const a = PJ(x0, -yb - S.PL + 40, z - .5), b = PJ(x1, -yb - 30, z - .5); if (b[1] < -540 || a[1] > 540) continue; for (let c = 0; c < nc; c++) { const p = PJ(x0 + c * cw + 14, -yb - S.PL + 40, z - .5), q = PJ(x0 + (c + 1) * cw - 14, -yb - 30, z - .5); ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]); } }
    /* el portal: la marquesina, las puertas de cristal (con su luz cálida) y el rótulo */
    const po = 1 - clamp((apaga - .92) / .08), pa = PJ(-1960, -300, z - 1), pb = PJ(-1720, 0, z - 1), s = PS(z);
    ctx.fillStyle = cssc(mixc([40, 44, 52], [226, 220, 196], po)); ctx.fillRect(pa[0], pa[1], pb[0] - pa[0], pb[1] - pa[1]); ctx.fillStyle = 'rgb(60,62,70)'; for (const u of [0, .33, .66, 1]) ctx.fillRect(lerp(pa[0], pb[0], u) - 2 * s, pa[1], 4 * s, pb[1] - pa[1]);
    sit2PDN([[-2020, -320, z - 90], [-1660, -320, z - 90], [-1660, -306, z - 90], [-2020, -306, z - 90]], [80, 84, 94]); sit2PDN([[-2020, -320, z], [-1660, -320, z], [-1660, -320, z - 90], [-2020, -320, z - 90]], [96, 100, 110]);
    const q = PJ(-1840, -380, z - 1); ctx.fillStyle = 'rgb(200,204,214)'; ctx.font = `700 ${Math.max(3, 34 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SINERGIA S.A.', q[0], q[1]);
    if (po > .02) LGT((pa[0] + pb[0]) / 2, pb[1] - 60 * s, 380 * s, '255,236,200', .5 * po); }
  /* encendidas: blanco frío, planta por planta, con un parpadeo al apagarse (se pintan en la lista: lo que pasa por delante las tapa; el brillo va en LGT) */
  for (let f = 0; f < S.NP; f++) { const k = pl(f), on = k <= 0 ? 1 : k >= 1 ? 0 : (Math.floor(t * 14 + f) % 2 ? .25 : .9) * (1 - k); if (on < .02) continue; const yb = S.GH + f * S.PL, a = PJ(x0, -yb - S.PL + 40, z - .5), b = PJ(x1, -yb - 30, z - .5); if (b[1] < -540 || a[1] > 540) continue;
    for (let c = 0; c < nc; c++) { if (hsh(c, f * 7 + 3) < .18) continue; const p = PJ(x0 + c * cw + 14, -yb - S.PL + 40, z - .5), q = PJ(x0 + (c + 1) * cw - 14, -yb - 30, z - .5); ctx.fillStyle = `rgba(236,242,255,${on})`; ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]); ctx.fillStyle = `rgba(170,180,206,${.7 * on})`; ctx.fillRect(p[0], p[1] + (q[1] - p[1]) * .7, q[0] - p[0], (q[1] - p[1]) * .3); }
    LGT((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (x1 - x0) * .55 * PS(z), '200,214,255', .16 * on); } }
/* el camino de la fila: del portal por la acera de enfrente hasta el paso de cebra, lo cruza y sigue por la de acá hasta la marquesina */
function sit2SalidaCaminoDN() { const S = SIT2_DN.SAL, Pm = typeof MTV !== 'undefined' && MTV.PARADA ? MTV.PARADA.marquesina : [1400, 580];
  const pts = [[S.PUERTA[0], S.PUERTA[1]], [S.CRUCE - 60, 1150], [S.CRUCE, 1080], [S.CRUCE + 40, 720], [S.CRUCE + 300, 650], [Pm[0] - 180, 650], [Pm[0] - 40, 640]], segL = [], acc = [0];
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segL.push(l); acc.push(acc[i - 1] + l); }
  const largo = acc[acc.length - 1], en = u => { const d = clamp(u) * largo; let i = 1; while (i < acc.length - 1 && acc[i] < d) i++; const f = (d - acc[i - 1]) / (segL[i - 1] || 1), a = pts[i - 1], b = pts[i]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), b[0] >= a[0] ? 1 : -1]; };
  return { puerta: S.PUERTA.slice(), cruce: [S.CRUCE, 920], parada: [Pm[0], Pm[1]], fila: { pts, largo, en }, torre: { x0: S.T0, x1: S.T1, z: S.ZT, plantas: S.NP } }; }
function salidaRejillaDN(t, o = {}) {
  const S = SIT2_DN.SAL, ap = clamp(sitNDN(o.apaga, 0)), R = { ...sit2SalidaCaminoDN(), bus: null };
  if (typeof paradaMT !== 'function') { fill('#2a2e38'); if (o.items) { o.items(put, t); flush(); } return R; }
  const P = paradaMT(t, { bus: o.bus, letrero: o.letrero, lluvia: o.lluvia ?? 1, charcos: o.charcos ?? .8, gris: o.gris, color: o.color, fx: o.fx, items: (put_, tt) => {
    /* (la clave 1160: por delante de los toldos y escaleras de incendios de las fachadas de detrás, que van hasta z 1170) */
    put_(1160, () => sit2TorreCalleDN(tt, ap));
    if (o.items) o.items(put_, tt); } });
  R.bus = P ? P.bus : null; R.marquesina = P ? P.marquesina : null; R.escalon = P ? P.escalon : null;
  return R; }

/* ===================================================================== 6 · LA CALLE DE LA IMPRENTA: LOS BAJOS QUE SE OCUPAN ===================================================================== */
/* la calle de «De molde» con los bajos de al lado de la imprenta vaciados (sin tienda, sin toldo, sin escalinata): se pinta una vez */
function sit2ImpPaintDN() { const I = SIT2_DN.IMP; if (I.fac) return I; if (typeof CMX === 'undefined' || !CMX.molde || !CMX.molde.fac) return I;
  const L = CMX.molde.fac, ii = L.findIndex(B => B === CMX.molde.imp || (B.x <= CM.IMP.x + 5 && B.x + B.w >= CM.IMP.x + CM.IMP.w - 5)), elige = [ii - 2, ii - 1, ii + 1, ii + 2].filter(i => i >= 0 && i < L.length);
  I.fac = L.slice(); I.bajos = [];
  for (const i of elige) { const B = L[i], B2 = { ...B, S: { ...B.S, stoop: false, pediment: false }, shop: null, awn: false, signT: null, shopW: null }; delete B2.door; I.fac[i] = facadePaint(B2); I.bajos.push(I.fac[i]); }
  I.bajos.sort((a, b) => a.x - b.x);
  /* la persiana metálica ondulada (lamas horizontales, con su brillo y su suciedad) */
  I.persiana = (() => { const T = tex(300, 300, 1.4), g = T.g, r = mulberry32(3871); g.fillStyle = 'rgb(128,136,134)'; g.fillRect(0, 0, 300, 300);
    for (let y = 0; y < 300; y += 7) { const gr = g.createLinearGradient(0, y, 0, y + 7); gr.addColorStop(0, 'rgba(255,255,255,.28)'); gr.addColorStop(.45, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.3)'); g.fillStyle = gr; g.fillRect(0, y, 300, 7); }
    texDesgaste(T, { mugre: 60, mugreA: .4, regueros: 10, manchas: 4, grano: .2, seed: 3872 }); g.fillStyle = 'rgba(40,40,44,.6)'; g.font = '700 22px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('SE ALQUILA', 150, 110); g.font = '700 10px "Space Mono", monospace'; g.fillText('TLF. AYUNTAMIENTO', 150, 128); return T; })();
  return I; }
/* una caja de cartón con su cinta (x, z: el centro de la base; k el tamaño; h la altura a la que apoya) */
function sit2CajaDN(x, h, z, k = 1, rot = 0, sello) { const w = 52 * k, d = 38 * k, hh = 34 * k, c = [176, 136, 92]; if (z - CAM.z < 20) return; if (!h) sombraContacto(x - w / 2, x + w / 2, z - d / 2, z + d / 2, { r: 8, a: .4 });
  box3({ x0: x - w / 2, x1: x + w / 2, y0: -h - hh, y1: -h, z0: z - d / 2, z1: z + d / 2 }, { front: c, top: shc(c, .12), left: shc(c, -.15), right: shc(c, -.15) });
  sit2PDN([[x - 4 * k, -h - hh - .2, z + d / 2], [x + 4 * k, -h - hh - .2, z + d / 2], [x + 4 * k, -h - hh - .2, z - d / 2], [x - 4 * k, -h - hh - .2, z - d / 2]], [214, 196, 150]); sit2PDN([[x - 4 * k, -h - hh, z - d / 2 - .2], [x + 4 * k, -h - hh, z - d / 2 - .2], [x + 4 * k, -h - hh + 10 * k, z - d / 2 - .2], [x - 4 * k, -h - hh + 10 * k, z - d / 2 - .2]], [214, 196, 150]);
  if (sello) { const p = PJ(x, -h - hh * .45, z - d / 2 - .3), s = PS(z); ctx.fillStyle = 'rgba(60,40,30,.6)'; ctx.font = `700 ${Math.max(2, 7 * k * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sello, p[0], p[1]); } }
/* un bajo: el hueco con su interior (vacío o ya ocupado), el cristal con SE ALQUILA, la persiana que sube y el rótulo de cartón */
function sit2BajoDN(t, B, u, i, o) { const I = SIT2_DN.IMP, z = B.z - 1.2, x0 = B.x + 46, x1 = B.x + B.w - 46, ht = 300, s = PS(z); if (z - CAM.z < 30) return;
  const luz = sm(clamp((u - .55) / .3)), sube = sm(clamp(u / .5));
  /* el marco y el hueco */
  sit2PDN([[x0 - 12, -ht - 12, z], [x1 + 12, -ht - 12, z], [x1 + 12, 0, z], [x0 - 12, 0, z]], [62, 64, 70]);
  const Hq = poly3([[x0, -ht, z - .1], [x1, -ht, z - .1], [x1, 0, z - .1], [x0, 0, z - .1]]); if (!Hq) return;
  ctx.save(); ctx.clip(Hq);
  /* dentro: una nave de 4 m de fondo (suelo, paredes y techo en perspectiva de verdad) */
  const zd = z + 420, base = mixc([40, 40, 46], [236, 210, 168], luz);
  sit2PDN([[x0, 0, zd], [x1, 0, zd], [x1, 0, z], [x0, 0, z]], shc(base, -.25)); sit2PDN([[x0, -ht, z], [x1, -ht, z], [x1, -ht, zd], [x0, -ht, zd]], shc(base, -.35));
  sit2PDN([[x0, -ht, zd], [x0, -ht, z], [x0, 0, z], [x0, 0, zd]], shc(base, -.15)); sit2PDN([[x1, -ht, z], [x1, -ht, zd], [x1, 0, zd], [x1, 0, z]], shc(base, -.15)); sit2PDN([[x0, -ht, zd], [x1, -ht, zd], [x1, 0, zd], [x0, 0, zd]], base);
  /* la luz de la bombilla: un charco cálido en el fondo y en el suelo (encendida, poco a poco) */
  const cxm = (x0 + x1) / 2, zl = z + 210, pb = PJ(cxm, -ht + 60, zl);
  if (luz > .02) { const r = 300 * PS(zl), g = ctx.createRadialGradient(pb[0], pb[1] + 60 * PS(zl), 0, pb[0], pb[1] + 60 * PS(zl), r * 1.6); g.addColorStop(0, `rgba(255,236,190,${.55 * luz})`); g.addColorStop(1, 'rgba(255,236,190,0)'); ctx.fillStyle = g; ctx.fillRect(pb[0] - r * 2, pb[1] - r, r * 4, r * 3); }
  /* lo que ya hay dentro (sale según se ocupa): un tablón con carteles en el fondo, una estantería, cajas, la mesa de caballetes y una silla */
  if (luz > .05) { ctx.save(); ctx.globalAlpha = luz;
    { const q0 = PJ(cxm - 120, -230, zd - 1), q1 = PJ(cxm + 60, -140, zd - 1), sq = PS(zd); ctx.fillStyle = 'rgb(176,140,96)'; ctx.fillRect(q0[0], q0[1], q1[0] - q0[0], q1[1] - q0[1]); for (let k = 0; k < 5; k++) { ctx.fillStyle = ['rgb(246,242,226)', 'rgb(250,214,214)', 'rgb(226,236,250)', 'rgb(246,242,226)', 'rgb(250,240,190)'][k]; ctx.save(); ctx.translate(q0[0] + (14 + k * 34) * sq, q0[1] + (14 + (k % 2) * 30) * sq); ctx.rotate((hsh(k, i) - .5) * .3); ctx.fillRect(0, 0, 24 * sq, 30 * sq); ctx.restore(); } }
    box3({ x0: x1 - 90, x1: x1 - 6, y0: -190, y1: 0, z0: zd - 60, z1: zd - 6 }, { front: [130, 96, 64], left: [110, 80, 54] });
    for (const yy of [-60, -120, -180]) box3({ x0: x1 - 90, x1: x1 - 6, y0: yy - 3, y1: yy, z0: zd - 60, z1: zd - 6 }, { front: [160, 120, 80], top: [176, 136, 92] });
    for (let k = 0; k < 4; k++) sit2CajaDN(x0 + 60 + k * 60, (k % 2) * 31, zd - 60, .9, 0);
    const mx = cxm - 30, mz = z + 230; for (const [dx, dz] of [[-70, -20], [70, -20], [-70, 20], [70, 20]]) cil3([mx + dx, 0, mz + dz], [mx + dx, -72, mz + dz], 2.2, [90, 66, 44]);
    box3({ x0: mx - 85, x1: mx + 85, y0: -76, y1: -72, z0: mz - 34, z1: mz + 34 }, { front: [150, 110, 70], top: [184, 146, 100] });
    box3({ x0: mx - 40, x1: mx + 10, y0: -78, y1: -76, z0: mz - 20, z1: mz + 10 }, { top: [246, 242, 230], front: [230, 226, 214] });
    { const cx2 = mx + 120; box3({ x0: cx2 - 18, x1: cx2 + 18, y0: -44, y1: -40, z0: mz - 18, z1: mz + 18 }, { front: [70, 90, 120], top: [90, 110, 140] }); for (const [dx, dz] of [[-15, -15], [15, -15], [-15, 15], [15, 15]]) cil3([cx2 + dx, 0, mz + dz], [cx2 + dx, -40, mz + dz], 1.4, [50, 50, 56]); box3({ x0: cx2 - 18, x1: cx2 + 18, y0: -90, y1: -44, z0: mz + 15, z1: mz + 18 }, { front: [70, 90, 120] }); }
    /* la bombilla colgada de su cable */
    { const top = PJ(cxm, -ht, zl), sq = PS(zl); ctx.strokeStyle = 'rgb(40,36,34)'; ctx.lineWidth = Math.max(.6 / U, .8 * sq); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke(); ctx.fillStyle = 'rgb(255,246,214)'; ctx.beginPath(); ctx.arc(pb[0], pb[1] + 5 * sq, 5 * sq, 0, TAU); ctx.fill(); LGT(pb[0], pb[1], 260 * sq, '255,220,160', .45 * luz); }
    ctx.restore(); }
  ctx.restore();
  /* el cristal: el reflejo de la calle y, mientras está vacío, el papel de SE ALQUILA */
  if (typeof reflejoVidrio === 'function') reflejoVidrio([[x0, -ht, z - .2], [x1, -ht, z - .2], [x1, 0, z - .2], [x0, 0, z - .2]], { sky: [214, 222, 232], a: .7 - .3 * luz });
  if (u < .7) { const p = PJ((x0 + x1) / 2 + 40, -150, z - .3), a = 1 - clamp((u - .5) / .2); ctx.save(); ctx.globalAlpha = a; ctx.translate(p[0], p[1]); ctx.rotate(-.04 + .03 * i); ctx.fillStyle = 'rgb(246,242,226)'; ctx.fillRect(-22 * s, -28 * s, 44 * s, 56 * s); ctx.fillStyle = 'rgb(190,40,36)'; ctx.font = `700 ${Math.max(2, 9 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SE', 0, -12 * s); ctx.fillText('ALQUILA', 0, 0); ctx.fillStyle = 'rgb(60,60,70)'; ctx.font = `${Math.max(2, 4 * s)}px "Space Mono", monospace`; ctx.fillText('LIBRE · PARA TODOS', 0, 14 * s); ctx.restore(); }
  /* la persiana: baja del cajón y sube enrollándose (con el cierre y su candado abajo) */
  const yb = -ht * sube; if (sube < .995) { vplane(I.persiana, [x0 - 4, z - 2], [x1 + 4, z - 2], -ht, yb, { n: 1, v0: sube, v1: 1 });
    sit2PDN([[x0 - 4, yb - 6, z - 3], [x1 + 4, yb - 6, z - 3], [x1 + 4, yb, z - 3], [x0 - 4, yb, z - 3]], [70, 74, 76]); if (sube < .05) { const p = PJ((x0 + x1) / 2, -4, z - 4); ctx.fillStyle = 'rgb(160,140,70)'; ctx.fillRect(p[0] - 4 * s, p[1] - 9 * s, 8 * s, 8 * s); } }
  box3({ x0: x0 - 14, x1: x1 + 14, y0: -ht - 30, y1: -ht, z0: z - 16, z1: z }, { front: [92, 96, 98], bottom: [70, 72, 76] });
  /* el rótulo: un cartón colgado cuando ya está ocupado (el del cartel, se pinta) */
  const txt = (o.rotulos || ['TALLER DE AVIONES', 'PREGUNTAS · DE LA 445 EN ADELANTE', 'COPISTERÍA · SE ADMITEN CAMBIOS', 'LO QUE QUERÁIS'])[i % 4], esCartel = i === (o.cartelEn ?? 1);
  const cu = esCartel ? clamp(sitNDN(o.cartel, 0)) : sm(clamp((u - .85) / .15)); if (cu > .01 || esCartel) { const cy = -ht - 72, w = Math.min(x1 - x0 + 40, 30 + txt.length * 15), P = poly3([[(x0 + x1) / 2 - w / 2, cy - 30, z - 18], [(x0 + x1) / 2 + w / 2, cy - 30, z - 18], [(x0 + x1) / 2 + w / 2, cy + 30, z - 18], [(x0 + x1) / 2 - w / 2, cy + 30, z - 18]]);
    if (P) { ctx.save(); ctx.globalAlpha = esCartel ? 1 : cu; ctx.fillStyle = esCartel ? 'rgb(240,236,222)' : 'rgb(200,164,112)'; ctx.fill(P); ctx.strokeStyle = 'rgba(60,40,30,.6)'; ctx.lineWidth = Math.max(.6 / U, 1.4 * s); ctx.stroke(P);
      const c = PJ((x0 + x1) / 2, cy, z - 18.2), fz = Math.max(3, Math.min(26, (w - 30) / Math.max(6, txt.length) * 1.5) * s); ctx.font = `700 ${fz}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = esCartel ? 'rgb(176,40,40)' : 'rgb(40,30,30)';
      if (esCartel) { const tw = ctx.measureText(txt).width, xl = c[0] - tw / 2; ctx.save(); ctx.beginPath(); ctx.rect(xl - 4 * s, c[1] - fz, (tw + 8 * s) * cu, fz * 2); ctx.clip(); ctx.fillText(txt, c[0], c[1]); ctx.restore();
        if (cu > 0 && cu < 1) { const bx = xl + tw * cu, by = c[1] + Math.sin(t * 9) * fz * .25; ctx.fillStyle = 'rgb(150,110,60)'; ctx.fillRect(bx - 2 * s, by - 14 * s, 4 * s, 14 * s); ctx.fillStyle = 'rgb(176,40,40)'; ctx.fillRect(bx - 4 * s, by - 2 * s, 8 * s, 6 * s); } }
      else ctx.fillText(txt, c[0], c[1]); ctx.restore(); }
    for (const sd of [-1, 1]) { const a = PJ((x0 + x1) / 2 + sd * w * .4, -ht - 30, z - 17), b = PJ((x0 + x1) / 2 + sd * w * .4, cy - 30, z - 17); ctx.strokeStyle = 'rgba(60,50,40,.7)'; ctx.lineWidth = Math.max(.5 / U, .8 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } } }
function imprentaDN(t, o = {}) {
  const I = sit2ImpPaintDN(), oc = clamp(sitNDN(o.ocupa, 0)), N = I.bajos ? I.bajos.length : 0;
  const us = Array.from({ length: N }, (_, i) => clamp((oc - i * .22) / .34));
  const R = { bajos: (I.bajos || []).map((B, i) => ({ x0: B.x + 46, x1: B.x + B.w - 46, z: B.z, puerta: [B.x + B.w / 2, B.z - 70], cajas: [], u: us[i] })), cartel: null, imprenta: [typeof CM !== 'undefined' ? CM.IMP.x + CM.IMP.w * .3 : 0, 1440], acera: { z0: 1050, z1: 1500 } };
  R.bajos.forEach((b, i) => { const n = Math.round(7 * (1 - us[i])); for (let k = 0; k < n; k++) { const col = k % 4, piso = Math.floor(k / 4); b.cajas.push([b.x0 + 50 + col * 70 + (hsh(k, i) - .5) * 12, b.z - 110 - piso * 8, piso * 41]); } });
  { const ci = o.cartelEn ?? 1, b = R.bajos[ci]; if (b) R.cartel = [(b.x0 + b.x1) / 2, 372, b.z - 18]; }
  if (typeof drawCalleMO !== 'function' || !I.fac) { fill('#c8c0b0'); if (o.items) { o.items(put, t); flush(); } return R; }
  const f0 = CMX.molde.fac; CMX.molde.fac = I.fac;
  try { drawCalleMO(t, { lugar: 'molde', night: 0, vida: o.vida ?? false, fx: o.fx, items: (put_, tt) => {
      I.bajos.forEach((B, i) => { put_(B.z - 1.2, () => sit2BajoDN(tt, B, us[i], i, o));
        R.bajos[i].cajas.forEach(([x, z, h], k) => put_(z - h * .01, () => sit2CajaDN(x, h, z, 1.2, 0, ['REJILLA', '', 'FRÁGIL', 'MIS COSAS'][(k + i) % 4]))); });
      if (o.items) o.items(put_, tt); } }); }
  finally { CMX.molde.fac = f0; }
  return R; }

/* ===================================================================== LAS CÁMARAS PROBADAS Y LOS TONOS ===================================================================== */
/* argumentos de cEnc (x, z, ps, yc, sy, cz, cy); probadas a 1280 × 720 con los personajes en sus sitios (hojas dist/capturas/b2_*.jpg) */
const SITIOS2_DN = { cam: {
    /* EL ESTANQUE: el general (el arco en su claro, Ramiro en el agua, la Copia en la orilla), los dos, Ramiro flotando (con el arco detrás), la Copia
       en la orilla, la orilla con los dos y el arco a lo lejos (la plaza y los vecinos que se quedan grises) */
    estanque: [3000, 1100, 1.0, -150, 30, 300, -150], estanqueOrilla: [3030, 800, 2.0, -40, 130, 300, -100], estanqueRamiro: [3200, 900, 4.5, -10, 110, 500, -60], estanqueCopia: [2860, 700, 4.0, -40, 30, 380, -80],
    estanqueDos: [3030, 800, 2.6, -20, 150, 380, -90], estanqueArco: [3000, 2380, 1.2, -260, 10, 300, -170],
    /* LA CALLE QUE CORRE (el camión en x 0, z 700): el general, la caja de carga (la pelea), de cerca, el charco y las ruedas */
    calle: [0, 700, 1.0, -170, 60, -500, -170], calleCaja: [-100, 700, 2.0, -210, 60, 0, -230], calleCerca: [-60, 700, 3.0, -250, 30, 100, -240], calleCharco: [0, 700, 1.5, -80, 120, -100, -160],
    /* LA BÓVEDA: el general (la compuerta al fondo), la mesa de la Tetera con Ramiro y la Copia, el trío, la compuerta (Beige y Botones), los vecinos */
    boveda: [0, 900, .9, -180, 20, -250, -190], bovedaMesa: [0, 600, 2.6, -50, 60, 120, -110], bovedaTrio: [0, 580, 1.8, -60, 40, -80, -130], bovedaCompuerta: [0, 1400, 1.6, -150, 20, 600, -150],
    bovedaVecinos: [-380, 900, 1.4, -80, 40, 100, -130],
    /* EL VESTÍBULO DE LOS BECARIOS: el general (los tres pisos), el arco (con el ascensor del tejado detrás), los pisos, una ventana del piso 1, la escalera */
    vestibuloBecas: [0, 1000, .42, -560, 30, -900, -400], vestibuloArco: [0, 520, 1.6, -120, 60, -100, -140], vestibuloPisos: [0, 1300, .62, -700, 20, -400, -500], vestibuloVentana: [-420, 1500, 1.4, -570, 0, 800, -500],
    vestibuloEscalera: [-800, 600, 1.0, -260, 30, -200, -240],
    /* LA SALIDA DE REJILLA: el general (la Torre, el cruce, la parada), el portal, el cruce, la parada con el siete, la Torre entera (se apaga) */
    salida: [-300, 900, .42, -540, 60, 0, -250], salidaPortal: [-1750, 1150, 1.2, -150, 60, 300, -160], salidaFila: [-900, 900, .9, -150, 120, 200, -150], salidaParada: [1300, 650, 1.4, -100, 60, 0, -130],
    salidaTorre: [-1840, 1240, .12, -6000, 0, -1500, -200],
    /* LA CALLE DE LA IMPRENTA: el general (desde la calzada), un bajo, el cartel que se pinta */
    imprenta: [0, 1300, .6, -300, 40, 700, -170], imprentaBajo: [-850, 1300, 1.4, -170, 60, 800, -160], imprentaCartel: [-850, 1300, 2.0, -330, -20, 800, -260] },
  tono: { estanque: { tone: [250, 242, 240], vig: .42 }, calle: { tone: [255, 248, 236], vig: .36 }, boveda: { tone: [255, 240, 222], vig: .62 }, vestibulo: { tone: [222, 224, 232], vig: .52 },
    salida: { tone: [214, 220, 232], vig: .56 }, imprenta: { tone: [255, 248, 232], vig: .36 } },
  sitios: { ESTANQUE: { ramiro: SIT2_DN.EST.RAM.slice(), orilla: SIT2_DN.EST.ORILLA.slice(), salto: SIT2_DN.EST.SALTO.slice(), sendero: SIT2_DN.EST.SENDERO.map(p => p.slice()), arco: [SIT2_DN.EST.ARCO.x, 180, SIT2_DN.EST.ARCO.z], agua: -6,
      enAgua: (put_, z) => typeof enAguaCV === 'function' ? enAguaCV(put_, z) : put_ },
    CALLE: { camion: [0, 700], calzada: { y: 0, z0: SIT2_DN.CALLE.ZR, z1: SIT2_DN.CALLE.ZA }, acera: { h: SIT2_DN.CALLE.Y, z0: SIT2_DN.CALLE.ZA, z1: SIT2_DN.CALLE.ZF } },
    BOVEDA: { compuerta: [SIT2_DN.BV.DOOR.x, SIT2_DN.BV.DOOR.h, SIT2_DN.BV.DOOR.z], umbral: [0, SIT2_DN.BV.DOOR.z - 70], mesa: SIT2_DN.BV.MESA, sitios: SIT2_DN.BV.SITIOS, vecinos: SIT2_DN.BV.VECINOS, garrafas: SIT2_DN.BV.GARRAFAS },
    get VESTIBULO() { const S = sit2VbSitiosDN(); return { arco: [0, 0, 520], ascensor: [0, 0, SIT2_DN.VB.ZB - 30], mostrador: [-445, 60, 560], filas: S.filas, sitios: S.sitios, becarios: S.becarios }; },
    get SALIDA() { return sit2SalidaCaminoDN(); } },
  enc: n => cEnc(...SITIOS2_DN.cam[n]) };

LOAD_MO.push(['Levantando la calle Almagre que corre…', () => sit2CallePaintDN()], ['Echando hormigón al refugio de A.L.M.A.…', () => sit2BvPaintDN()], ['Plastificando las ventanas del vestíbulo…', () => sit2VbPaintDN()],
  ['Vaciando los bajos de la calle de la imprenta…', () => sit2ImpPaintDN()]);
