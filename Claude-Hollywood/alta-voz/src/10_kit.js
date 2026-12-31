/* =====================================================================
   ALTA VOZ · EL KIT (agente K): los personajes y la utilería nuevos que comparten las escenas
   Todo es función de t; lo que se pinta una vez vive en KIT_AV (caché perezosa, y lo grande se adelanta en LOAD_AV). Nunca ctx.filter
   por cuadro (solo una vez, en la carga). En el mundo, y es la altura en cm (hacia arriba). Quien lo usa lo llama con guarda
   (typeof copia3AV === 'function').

   · copia3AV(put_, t, x, z, o): LA COPIA 3. Un Ramiro de papel sin plastificar, gris oscuro, con el tóner negro y duro, el ojo pálido y fijo
       (no parpadea nunca) y las dobleces de haber estado arrugada: una cuadrícula de pliegues con sus facetas de luz y sombra. Se pinta a
       tres subpíxeles por píxel del sprite (los pliegues son más finos que el pixel art). Mira a la derecha (o.flip: a la izquierda).
       o.f: el cuadro de ELENCO.ramiro (por defecto { spy, feet, angry }: chop, kick, step, quack…) · o.p (o o.f como cadena): una pose de
         cuac-fu (ramiroKF: 'stand', 'walk0', 'reach', 'guard', 'kick', 'punchN', 'chopUp'…; o.eye) · o.k · o.y · o.a · o.rot · o.zs ·
         o.shadow / o.sombra (false) · o.hipo (false: quieta, sin el hipo de fotocopiadora que le da cada 3,7 s)
       o.anda: t0 del paso A SALTOS (como un vídeo al que le faltan cuadros: 7 cuadros por segundo, y a veces se queda uno o dos y luego salta
         de golpe, con un eco de tóner donde estaba). Para que la posición también salte, dale o.pos(t) → [x, z] | [x, y, z] (se muestrea en
         el tiempo retenido) o o.vel (cm/s en x, o [vx, vz]: lo que ha andado se le resta). o.fps (7) · o.para (t: deja de andar)
       o.firma: true (lleva el boli de la Copia en el ala, con su trozo de celo) | 0…1 (firma: de .15 a .85 garabatea)
       o.arde (0…1): prende por las dobleces y arde de dentro afuera (brasa, papel quemado, agujeros y ceniza que sube), sin un ruido
       o.luz: número (0…1, luz fría de fluorescente) | [r, g, b, k] (un tinte de luz) · o.contra (0…1): el filo de luz de un contraluz
       o.tumbada (0…1): tumbada boca arriba, plana (en el cajón del archivo) · o.glitch (0…1): franjas que se corren
       o.tiembla (0…1)
     Devuelve { x, y, z, cabeza, mano, boli (la punta, o null), th (el tiempo retenido del paso a saltos), quieta }.
   · ramiroGrisAV(put_, t, x, z, o): UN RAMIRO GRIS DE ATAQUE, hecho con la plantilla de la Copia 3: el mismo ojo fijo y el mismo tóner, pero
       en un papel más claro y sin dobleces. Con las opciones de copiaAtaqueDN (o.p pose de cuac-fu, por defecto 'guard'; o.eye, flip, rot,
       sx, sy, a, k, y, hat, tiembla, nace, imprime, final, who…) y además
       o.moja: t0 (se deshace en tinta que corre: ¡CHOF!, salpicadura y charco de tinta; queda un folio mojado)
       o.cae: t0 | { t0, dir, lejos (cm, 90), alto (cm, 34), dur (s, .55) }: sale despedido de espaldas y se queda tumbado (y si luego
         o.moja, se deshace en el charco)
       o.f: un cuadro de ELENCO.ramiro en vez de la pose de cuac-fu
       EL PAPEL SE ROMPE (la regla de las peleas): o.rasgas: [t…] (en cada golpe que le dan se le arranca un trozo: una tira, la fedora, una
         esquina, un trozo del ala, otra tira, el pico, una pata —nunca dos iguales seguidos—, que sale volando con su ¡RAS!, revolotea y se
         queda en el suelo; le queda el borde rasgado en blanco y, a los cuatro o cinco, está hecho jirones) · o.rasTipos (la lista de tipos)
       o.trozo: t0 (EL GAG: se le arranca un trozo, se queda con él en la mano, lo mira con los ojos muy abiertos y le sale un «?»; o.trozoTipo)
       o.tumbado: true | t0 | 0…1 (TUMBADO DE VERDAD: el papel plano en el suelo, boca arriba, con la cabeza un poco levantada; o.cae acaba así)
     Devuelve { x, y, z, cabeza, estado: 'antes' | 'nace' | 'de pie' | 'cae' | 'suelo' | 'moja' | 'folio' }.
     ramiroGrisPeleaAV(put_, t, S, E): el mismo, con el estado S de peleaDN (para pintarlo a mano con peleaDibujaDN(…, { sin: [id] })).
     NOTA: en esta película copiaAtaqueDN (y con él peleaDN, tipo 'ataque') pinta ya con esta plantilla. Para el de «Dr. No Consta»:
     o.plantilla: 'dn' (o KIT_AV.plantilla = 'dn').
   · kitCuecAV(t, t0, x, y, z, o): el «Cuec» de la Copia 3 escrito sobre el plano en LETRA DE TÓNER (granulada, negra, con sus motas), que
       aparece impreso de una pasada: la barra de luz del escáner cruza la palabra y la deja detrás. (x, y, z): la cabeza de quien lo dice.
       o.seco (el de la Copia 3: CUEC., más duro, más rápido, con un golpe seco) · o.txt · o.dur (1,6 s) · o.k · o.px (alto en px) ·
       o.lado (+1 a la derecha de la cabeza, −1 a la izquierda) · o.dx / o.dy (desplazamiento, en altos de letra) · o.halo (0…1: el resplandor
       claro que la separa de un fondo oscuro; por defecto .55) · o.a. Nunca se sale de la pantalla. Devuelve { x, y, w, h } (px) o null.
   · leonRecuerdoAV(t, t0, o): EL RECUERDO QUE NO ES SUYO. Inserto a pantalla completa en el estilo de «Archivos de A.G.U.A.», en píxel
       antiguo (320 × 180), sepia, apagado y tembloroso: la plaza de entonces (con el árbol, y con la campana en la torre), la fuente con el
       León del Caño (el sprite del juego, portado), un Ramiro novato y Severino con su farol, señalando la llave de paso delante del pilón
       (con su destello y su letrero del juego: E · CERRAR LA LLAVE DE PASO). Entra y sale con un barrido de cinta. Pónlo encima de la
       escena (al final de su dibujo). o.t1 (fin; por defecto AVPLZ.acuerdoE) · o.barrido (s, .55) · o.copia (t: el Ramiro del recuerdo
       parpadea a fotocopia; por defecto AVPLZ.novivi; false: no) · o.plano ('ancho' | 'corto' | 'llave'; por defecto, los cortes del
       guion: ancho; al corto de Severino y la llave a «delante del pilón»; ancho con el «...No lo viví»; la llave sola con «...Me acuerdo»).
       Pone POS.severino. Devuelve { a (lo que tapa: 0…1), plano } o null fuera de su tiempo.
   · nieblaAlarmaAV(put_, t, x, z, o): EL CAPITÁN NIEBLA TOCANDO TODO LO QUE ROBÓ A LA VEZ: el depósito de latón sobre el trípode (sprite
       capitan), iluminado, bajo un bastidor de remos atado con cabos del que cuelgan la campana del reloj del Ayuntamiento, la campanilla del
       farolero, el timbre de alarma de Botones, el timbre de bicicleta y la campanilla del pase de Brasa y Bruma; el silbato de Tito atado a
       la bocina y la cajita de música de Pipa a sus pies. Cada uno vibra con su ritmo; de la bocina salen las ondas del BUUUOOO.
       o.t0 (empieza: se encienden en cascada) · o.t1 (para) · o.k · o.y · o.rust (1) · o.f (su cara). Antes de t0: quieto, apagado.
       Cada cosa da su golpe EN LOS INSTANTES DE LA MÚSICA (SON_AV.AVPLZ: campana, silbato, cajita, campanilla, timbre, pase, bici, buuu, de C);
       sin ellos, con su propio ritmo. o.son: false (su ritmo propio siempre).
       Devuelve { boca: [x, y, z], cabeza }. Marca POS.capitan.
   · baronLanzaAV(put_, t, x, z, o): EL BARÓN EN SU POSTE (SECADOR PÚBLICO · GRATIS) con el sensor de movimiento y el chorro de aire caliente.
       x, z: el Barón (cuelga a 190 cm; el poste, detrás). o.t0 (salta el sensor: ¡BIP!, y a los .15 s el chorro: ¡FUUUSH!) · o.fuerza
       (0…1; sin darla, sube sola tras t0) · o.dir (±1: hacia dónde sopla; +1) · o.ang (rad que se inclina: .55) · o.hacia: [x, y, z] (adónde
       apunta el chorro) · o.f (su cara; sin darla, la suya según el momento) · o.k · o.poste (false: sin poste ni cartel).
       Devuelve { boca: [x, y, z], hacia: [x, y, z], fuerza, cabeza }. Marca POS.secamanos.
   · ramiroVuelaAV(put_, t, x, y, z, o): RAMIRO VOLANDO CON LA GABARDINA HECHA VELA: abierta por detrás y tensa encima de él, el lado cóncavo
       hinchado por el aire, las costuras tirantes, el bajo flameando y el cinturón colgando; él va colgado debajo agarrando las solapas, con
       la fedora, pataleando. Mira hacia donde vuela (derecha; o.flip). o.k · o.rot · o.a · o.estela (true: las rayas del viento) · o.sombra (y del
       suelo, para su sombra) · o.ojos ('w' sorpresa | 'f' ceño). Marca POS.ramiro.
   · llavePasoAV(t, x, y, z, o): LA LLAVE DE PASO DE LATÓN DELANTE DEL PILÓN, para el plano corto: la losa de granito con la arqueta, la tapa
       de registro de hierro fundido (AGUAS DE ALMAGRE · LLAVE · PASO, con su lagrimado) quitada y dejada al lado, el tubo, el cuerpo de la
       llave y el volante de cuatro radios. Con la cámara baja, la losa se inclina hacia la cámara para que el hueco se vea (o.inclina: 0…;
       por defecto, lo que haga falta) · o.tapaX, o.tapaGiro (dónde queda la tapa). o.gira (0…1: la
       vuelta entera) · o.vueltas (1) · o.copia: true | { opciones de copiaMT } (la Copia agachada al lado, con la esquina en el volante: lo
       gira a empujones, tac a tac) · o.pasos (4) · o.brillo (0…1: el destello del juego) · o.k · o.put_ (si va en la lista del decorado).
       Devuelve { rueda: [x, y, z], pomo: [x, y, z], copia }.
   · camionDestruAV(t, x, z, o): el camión de «Dr. No Consta» (camionDN, con todas sus opciones) con lo de aquí: la puerta de atrás con
       ARCHIVO GENERAL · REJILLA y, debajo, la letra pequeña DESTRUCCIÓN CERTIFICADA · PLANTA 60 · TRIZAS (también, muy pequeña, en el costado),
       y en la cabina TITULAR (al volante) y PORTADA, con su tarjeta de Sinergia colgada. o.tarjetas: t0 (se la quitan y la dejan en el
       salpicadero; primero Portada, Titular medio segundo después) · o.caras: { titular: {…}, portada: {…} } (sus caras: wide, blink…) ·
       o.letra (false: sin la letra del costado) · o.puerta (0…1: la puerta de atrás, de cerrada a abatida) · o.titular: false (sin ellos: el
       becario de DN) · o.cajas (por defecto, las de esta película: TEO CAZORLA, PIPA COPETE, LINA… ORIGINAL). Marca POS.titular y
       POS.portada. Devuelve lo de camionDN.
   · camionPuertaAV(t, o): EL INSERTO DE LA PUERTA: la puerta de atrás a pantalla completa, en marcha (vibra, pasan sombras de árboles, la
       carretera corre debajo), que se acerca despacio desde ARCHIVO GENERAL · REJILLA hasta la letra pequeña, con el foco pasando de una a
       otra. o.t0 (empieza el acercamiento; por defecto AVCAM.letra) · o.dur (5 s) · o.u (0…1: lo manda la escena) · o.lluvia (0…1) · o.a
   · vozBocinaAV(t, x, y, z, o): la bocina de megafonía (bocinaMN) con LA VOZ: el piloto verde que se pone rojo cuando habla, las ondas y el
       temblor con cada sílaba. o.habla (sin darla, lee DLG: una línea de `megafonia` en curso) · o.suena (0…1, manda) · o.off · o.k · o.marca
       (false: no toca POS.megafonia; por defecto marca ahí la boca de la bocina, para su bocadillo).
   ACTO II (bloque 2) · el detalle de cada una va encima de su función, más abajo:
   · altavozFeriaAV(t, x, y, z, o): los altavoces de feria de la plaza (corAltavozRR) cuando habla la voz: vibran, su guirnalda pasa de cálida a
       fría, ondas frías; o.lado, o.habla / o.suena, o.frio, o.bombillas, o.poste, o.k, o.marca (POS.megafonia).
   · radioLolaAV(put_, t, x, z, o): Lola con su equipo de emisión; o.voz (t0: la voz entra POR ELLA: chispas, luz fría, ojos abiertos),
       o.arranca (t0: arranca el micro y se lo pega a la rejilla: ¡TOC!), o.musica (t0: su música a tope: la rejilla bombea, notas, agujas al rojo).
   · clavijaRojaAV(put_, t, x, z, o): Clavija entera en rojo de golpe en o.t0 (pilotos, todos los jacks, un fogonazo) y el teléfono de A.L.M.A.
       sonando a su lado (o.ring, o.descuelga, o.telefono).
   · espejosAV(put_, t, x, z, o): un espejo levantado; o.tipo 'bar' | 'barberia' | 'polvera' | 'cuchara' | 'retrovisor', o.brilla (el reflejo
       del barrido: destello y rayo), o.hacia, o.ang, o.y, o.k.
   · duplexAtrasAV(put_, t, x, z, o): Dúplex dándose la vuelta (o.gira) hasta BANDEJA 2; la cara de atrás se ablanda (o.culpa): ojos que se
       abren cansados mirando al suelo, cejas arriba, mejillas encendidas, boca que tiembla, lágrima (o.llora); o.folio (le sale la copia de pato).
   · pilotoFarolAV(t, x, y, z, o): el farol de latón con Piloto; o.salta (el salto desde la ventanita del horno, o.desde), o.tapa (la tapa de
       cristal de horno: ¡CLIC!), o.lluvia (bloque 3), o.cuelga, o.rot, o.miedo, o.entra.
   · corchoVozAV(t, x, y, z, o): el corcho de A.L.M.A. con los ocho expedientes; o.clava (LA VOZ en el centro), o.hilos (todos acaban en ella),
       o.resalta (un expediente, para los insertos).
   ===================================================================== */
const KIT_AV = { S: 3, plantilla: 'copia3', jnt: new Map(), tex: new Map(), arde: new Map(), gris: new Map(), vuela: new Map(), cuec: {}, rec: {}, pta: {}, pli: null,
  /* la Copia 3: el papel gris oscuro y frío, el tóner casi negro; el ojo, lo más claro */
  C3: { tono: { K: 10, k: 18, f: 22, F: 40, g: 56, G: 76, s: 78, c: 86, B: 92, S: 106, C: 112, O: 124, Y: 146, W: 164, T: 206, w: 150 }, bajo: 30, alto: 120, valle: -30, cresta: 26, faceta: 14, filo: [120, 124, 136] },
  /* los Ramiros grises: el mismo tóner en papel más claro */
  GR: { negro: 18, ojo: 228, bajo: 50, alto: 148 },
  /* las cajas de esta película, para el camión */
  CAJAS: [[-290, 52, 0, 'TEO CAZORLA (ORIGINAL)'], [-290, 52, 1, 'LINA (ORIGINAL)'], [-228, 54, 0, 'PIPA COPETE (ORIGINAL)'], [-300, -44, 0, 'FERMÍN ARRIETA (ORIGINAL)'],
    [-166, 58, 0, 'D. PRÓSPERO COPETE (ORIGINAL)'], [-104, 60, 0, 'CARMEN OLAIZOLA (ORIGINAL)'], [-104, 60, 1, 'SEVERINO MANSILLA (ORIGINAL)'], [-40, 56, 0, 'VALERIA OCAMPO (ORIGINAL)'], [56, 56, 0, 'TITO MIMBRE (ORIGINAL)']] };
const kitMarcaAV = (S, k, def) => (S && S[k] != null ? S[k] : def);
const kitEscenaAV = n => (typeof globalThis[n] !== 'undefined' ? globalThis[n] : null);
function kitSonAV(esc, k, def) { const Z = typeof SON_AV !== 'undefined' && SON_AV ? SON_AV[esc] : null; return Z && Z[k] != null ? Z[k] : def; }
/* el último instante de una lista (los golpes de la música) que ya ha pasado: { k, dt, sig (lo que falta para el siguiente) } o null */
function kitUltAV(L, t) { if (!Array.isArray(L) || !L.length) return null; let k = -1; for (let i = 0; i < L.length; i++) { const v = Array.isArray(L[i]) ? L[i][0] : L[i]; if (v <= t) k = i; else break; } if (k < 0) return null; const v = Array.isArray(L[k]) ? L[k][0] : L[k], n = L[k + 1] != null ? (Array.isArray(L[k + 1]) ? L[k + 1][0] : L[k + 1]) : null; return { k, dt: t - v, sig: n != null ? n - t : 1e9, per: n != null ? n - v : 1.5 }; }
/* un lienzo desde una cuadrícula de letras y una paleta */
function kitGridCanvasAV(G, pal) { const h = G.length, w = G[0].length, c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const col = pal[G[y][x]]; if (!col) continue; const q = (y * w + x) * 4; im.data[q] = col[0]; im.data[q + 1] = col[1]; im.data[q + 2] = col[2]; im.data[q + 3] = col[3] ?? 255; }
  g.putImageData(im, 0, 0); c.grid = G; return c; }
/* el cuadro de Ramiro que copian: o.p → ramiroKF (pose de cuac-fu con gabardina y fedora); si no, ELENCO.ramiro con o.f */
function kitCuadroAV(o, def = {}) { if (typeof o.f === 'string') o = { ...o, p: o.p ?? o.f, f: undefined };
  if (o.p && ELENCO.ramiroKF) { const fr = { p: o.p, coat: 1, hat: o.hat === 0 ? 0 : 1, eye: o.eye ?? 'f' }; if (o.beak) fr.beak = 1; return { id: 'ramiroKF', fr }; }
  return { id: 'ramiro', fr: { spy: true, feet: true, angry: true, ...def, ...(o.f || {}) } }; }

/* =========================== LA COPIA 3 =========================== */
/* las dobleces: rectas (la cuadrícula de pliegues) y tramos sueltos (lo arrugado), en píxeles del sprite con el origen en el centro de la
   columna de los pies y la altura desde abajo (y hacia arriba). Las mismas en todas las poses: es la misma hoja */
function kitPliegosAV() { if (KIT_AV.pli) return KIT_AV.pli; const L = [];
  const recta = (px, py, ang, tipo) => L.push({ px, py, nx: -Math.sin(ang), ny: Math.cos(ang), dx: Math.cos(ang), dy: Math.sin(ang), tipo, seg: null });
  const tramo = (ax, ay, bx, by, tipo) => { const ang = Math.atan2(by - ay, bx - ax), l = Math.hypot(bx - ax, by - ay); L.push({ px: ax, py: ay, nx: -Math.sin(ang), ny: Math.cos(ang), dx: Math.cos(ang), dy: Math.sin(ang), tipo, seg: l }); };
  recta(-3.3, 10, PI / 2 + .07, -1); recta(2.3, 10, PI / 2 - .11, 1); recta(6.9, 12, PI / 2 + .16, -1);
  recta(0, 6.1, .05, 1); recta(0, 11.3, -.08, -1); recta(0, 15.4, .1, 1);
  tramo(-6.5, 2.6, -1.8, 7.6, -1); tramo(3.4, 17.6, 8.2, 13.6, 1); tramo(4.2, 2.8, 8.6, 7.2, 1);
  return KIT_AV.pli = L; }
/* LA HOJA DE LA COPIA 3 (en caché por cuadro): el tóner, las facetas de lo arrugado, los pliegues (valle oscuro y cresta clara), las motas,
   las rayas, el filo del papel recortado y el tóner que se sale. c.M: 0 fuera · 1 impreso · 2 contorno · 3 filo; c.D: distancia al pliegue */
function kitC3HojaAV(id, fr) { const key = id + JSON.stringify(fr); let c = KIT_AV.tex.get(key); if (c) return c; if (KIT_AV.tex.size > 260) KIT_AV.tex.clear();
  const E = ELENCO[id], G = E.frame(fr), gh = G.length, gw = G[0].length, S = KIT_AV.S, Pd = 1, w = (gw + 2 * Pd) * S, h = (gh + Pd) * S, C = KIT_AV.C3;
  c = mk(w, h); const g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data, M = new Uint8Array(w * h), V = new Float32Array(w * h), D = new Float32Array(w * h).fill(99);
  /* 1 · el tóner: la luz de cada color de Ramiro, a gris oscuro y duro */
  for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) { const ch = G[gy][gx]; if (ch === '.') continue; const col = E.pal[ch]; if (!col) continue;
    const l = (col[0] * .3 + col[1] * .59 + col[2] * .11) / 255, v = C.tono[ch] ?? C.bajo + Math.pow(l, .9) * C.alto;
    for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) { const q = ((gy + Pd) * S + sy) * w + (gx + Pd) * S + sx; M[q] = ch === 'K' ? 2 : 1; V[q] = v; } }
  /* el ojo: un punto de luz en el centro, la cuenca más oscura alrededor y un churrete de tóner que le baja (como una lágrima seca) */
  const OJOS = []; for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) if (G[gy][gx] === 'T') OJOS.push([(gx + Pd + .5) * S, (gy + Pd + .5) * S]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = y * w + x; if (M[q] !== 1) continue; let dmin = 99; for (const [ex, ey] of OJOS) dmin = Math.min(dmin, Math.hypot(x + .5 - ex, (y + .5 - ey) * 1.2) / S);
    if (dmin < .3) V[q] = 240; else if (V[q] > 180) V[q] = 176; else if (dmin < 1.75) V[q] *= .55 + .25 * clamp((dmin - .9) / .85); }
  for (const [ex, ey] of OJOS) for (let i = 0; i < 3.2 * S; i++) { const xx = Math.round(ex - S * .3 + Math.sin(i * .9) * .6), yy = Math.round(ey + S * .7 + i); if (yy < h && M[yy * w + xx] === 1) V[yy * w + xx] *= .42; }
  /* 2 · las dobleces: facetas (cada lado de cada recta cambia la luz) y las líneas */
  const PL = kitPliegosAV(), fc = E.foot + Pd + .5;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = y * w + x; if (M[q] !== 2) continue; const X = (x + .5) / S - fc, Y = h / S - (y + .5) / S; let b = 99;
    for (const P of PL) { const ex = X - P.px, ey = Y - P.py; if (P.seg != null) { const al = ex * P.dx + ey * P.dy; if (al < -.2 || al > P.seg + .2) continue; } b = Math.min(b, Math.abs(ex * P.nx + ey * P.ny) * S); } D[q] = b; }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = y * w + x; if (M[q] !== 1) continue; const X = (x + .5) / S - fc, Y = h / S - (y + .5) / S;
    let code = 0, best = 99, sh = 0; PL.forEach((P, i) => { const ex = X - P.px, ey = Y - P.py, dd = ex * P.nx + ey * P.ny;
      if (P.seg == null) { if (dd > 0) code |= 1 << i; }
      else { const along = ex * P.dx + ey * P.dy; if (along < -.2 || along > P.seg + .2) return; if (Math.abs(dd) < 2.2) sh += (dd > 0 ? 1 : -1) * P.tipo * 5 * (1 - Math.abs(dd) / 2.2) * Math.sin(clamp(along / P.seg) * PI); }
      const ad = Math.abs(dd) * S; if (ad < best) best = ad;
      if (ad < .75) sh += C.valle * (P.seg == null ? 1 : .8); else if (ad < 1.75 && dd * P.tipo > 0) sh += C.cresta * (P.seg == null ? 1 : .75); });
    const fac = (hsh(code * 1.37 + 3.1, 8.8) * 2 - 1) * C.faceta + ((X * Math.cos(code) + Y * Math.sin(code * 1.7)) * .9);
    V[q] = clamp(V[q] + (V[q] > 200 ? 0 : V[q] > 150 ? .3 : 1) * (sh + fac), 6, 240); D[q] = best; }
  /* 3 · motas de tóner, las rayas del rodillo y los huecos; el filo del papel y el tóner que se sale */
  const en = (x, y) => x >= 0 && y >= 0 && x < w && y < h && M[y * w + x] > 0 && M[y * w + x] < 3;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = y * w + x, hh = hsh(x * 13.1 + y * 7.3, 9.1);
    if (M[q] === 1) { if (hh < .045) V[q] *= .45; else if (hh > .975) V[q] = Math.min(236, V[q] + 26); if (y % (4 * S) === S) V[q] *= .82; }
    else if (M[q] === 0) { const n1 = en(x - 1, y) || en(x + 1, y) || en(x, y - 1) || en(x, y + 1), n2 = !n1 && (en(x - 2, y) || en(x + 2, y) || en(x, y - 2) || en(x - 2, y - 2) || en(x + 2, y - 2));
      if (n1 && hh < .88 && y < h - 1) { M[q] = 3; V[q] = 0; } else if ((n1 || n2) && hh > .955) { M[q] = 4; V[q] = 0; } } }
  for (let q = 0; q < w * h; q++) { if (!M[q]) continue; const p = q * 4;
    if (M[q] === 3) { d[p] = C.filo[0]; d[p + 1] = C.filo[1]; d[p + 2] = C.filo[2]; d[p + 3] = 235; continue; }
    if (M[q] === 4) { d[p] = 14; d[p + 1] = 14; d[p + 2] = 18; d[p + 3] = 200; continue; }
    const v = V[q]; d[p] = v * .93; d[p + 1] = v * .97; d[p + 2] = Math.min(255, v * 1.06 + 4); d[p + 3] = 255; }
  g.putImageData(im, 0, 0); c.S = S; c.foot = fc * S; c.M = M; c.D = D; c.gw = gw; c.gh = gh; c.pd = Pd; c.cell = E.cell; c.id = id;
  KIT_AV.tex.set(key, c); return c; }
/* la silueta en un color (para el contraluz y el eco de tóner) */
function kitSiluetaAV(c, col) { const k = 'sil' + col; if (c[k]) return c[k]; const s = mk(c.width, c.height), g = s.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, s.width, s.height); s.S = c.S; s.foot = c.foot; return c[k] = s; }
/* el orden en que arde cada subpíxel: primero las dobleces de dentro, luego hacia fuera */
function kitArdeOrdenAV(c) { if (c.T) return c.T; const w = c.width, h = c.height, M = c.M, D = c.D, T = new Float32Array(w * h).fill(9); let sx = 0, sy = 0, n = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y * w + x] === 1 || M[y * w + x] === 2) { sx += x; sy += y; n++; }
  const cx = sx / Math.max(1, n), cy = sy / Math.max(1, n); let mx = 0, mr = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = y * w + x; if (!M[q]) continue; mx = Math.max(mx, Math.min(D[q], 12)); mr = Math.max(mr, Math.hypot(x - cx, (y - cy) * .9)); }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = y * w + x; if (!M[q]) continue; T[q] = .5 * Math.min(D[q], 12) / Math.max(1, mx) + .5 * Math.hypot(x - cx, (y - cy) * .9) / Math.max(1, mr) + (hsh(x * 3.7 + y * 9.1, 2.2) - .5) * .16 + (M[q] === 1 ? 0 : .07); }
  return c.T = T; }
/* la hoja ardiendo en el nivel u (0…1, en 40 escalones): lo quemado desaparece, en el borde la brasa, detrás el papel chamuscado. c.brasa: solo la brasa (para el brillo) */
function kitC3ArdeAV(c, u) { const lv = Math.round(clamp(u) * 40); if (!lv) return c; let L = KIT_AV.arde.get(c); if (!L) { if (KIT_AV.arde.size > 40) KIT_AV.arde.clear(); KIT_AV.arde.set(c, L = []); } if (L[lv]) return L[lv];
  const w = c.width, h = c.height, T = kitArdeOrdenAV(c), U_ = lv / 40 * 1.25 - .08, o = mk(w, h), g = o.getContext('2d'); g.drawImage(c, 0, 0); const im = g.getImageData(0, 0, w, h), d = im.data;
  const b = mk(w, h), gb = b.getContext('2d'), ib = gb.createImageData(w, h), db = ib.data;
  for (let q = 0; q < w * h; q++) { const p = q * 4; if (!d[p + 3]) continue; const e = T[q] - U_;
    if (e < 0) { d[p + 3] = e > -.03 && hsh(q, 4.4) < .5 ? 160 : 0; if (d[p + 3]) { d[p] = 70; d[p + 1] = 64; d[p + 2] = 62; } continue; }
    if (e < .07) { const f = e / .07; d[p] = 255; d[p + 1] = lerp(246, 128, f); d[p + 2] = lerp(170, 30, f); db[p] = 255; db[p + 1] = lerp(220, 120, f); db[p + 2] = 60; db[p + 3] = 255; continue; }
    if (e < .16) { const f = (e - .07) / .09; d[p] = lerp(58, d[p], f * f) ; d[p + 1] = lerp(30, d[p + 1], f * f); d[p + 2] = lerp(20, d[p + 2], f * f); continue; }
    if (e < .28) { const f = (e - .16) / .12; d[p] *= lerp(.8, 1, f); d[p + 1] *= lerp(.76, 1, f); d[p + 2] *= lerp(.7, 1, f); } }
  g.putImageData(im, 0, 0); gb.putImageData(ib, 0, 0); o.S = c.S; o.foot = c.foot; o.brasa = b; b.S = c.S; b.foot = c.foot; return L[lv] = o; }
/* pinta una hoja con subpíxeles (c.S por píxel del sprite) con el pie en (fx, fy) px: cell = px por píxel del sprite */
function kitBlitAV(c, fx, fy, cell, o = {}) { const S = c.S || 1, sc = cell / S, sx = o.flip ? -1 : 1, w = c.width * sc, h = c.height * sc;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; if (o.comp) ctx.globalCompositeOperation = o.comp;
  if (o.rot) { const py = fy - h * (o.piv ?? .45); ctx.translate(fx, py); ctx.rotate(o.rot); ctx.translate(-fx, -py); }
  ctx.translate(Math.round(fx - c.foot * sc * sx), Math.round(fy - h * (o.sy ?? 1))); ctx.scale(sx, o.sy ?? 1);
  if (o.bandas) { const n = o.bandas.length; for (let i = 0; i < n; i++) { const y0 = Math.floor(c.height * i / n), y1 = Math.floor(c.height * (i + 1) / n); ctx.drawImage(c, 0, y0, c.width, y1 - y0, Math.round(o.bandas[i] * sc), y0 * sc, w, (y1 - y0) * sc); } }
  else ctx.drawImage(c, 0, 0, c.width, c.height, 0, 0, w, h);
  ctx.restore(); T0(); }
/* el tiempo retenido del paso a saltos: 7 cuadros por segundo; a veces se queda el anterior (uno o dos) y luego salta de golpe */
function kitSaltoAV(t, t0, fps = 7) { const u = Math.max(0, t - t0), n = Math.floor(u * fps), ver = i => { let j = i; while (j > 0 && i - j < 2 && hsh(j, 5.37) < .34) j--; return j; };
  const j = ver(n), jp = n > 0 ? ver(n - 1) : 0, fr = u * fps - n; return { th: t0 + j / fps, n, j, salta: j === n && n - jp >= 2, prev: t0 + jp / fps, fr }; }
/* el boli de la Copia, en pantalla: de la punta del ala, hacia abajo y hacia delante; con su trozo de celo arrancado */
function kitBoliAV(tip, dir, u, ang, t) { const L = 15 * u, an = Math.max(1.4, 1.5 * u), x = tip[0], y = tip[1];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, y); ctx.scale(dir, 1); ctx.rotate(ang);
  ctx.fillStyle = 'rgba(10,12,20,.35)'; ctx.fillRect(-an * .3, an * .4, L, an);
  ctx.fillStyle = 'rgb(236,240,246)'; ctx.fillRect(-L * .25, -an / 2, L, an); ctx.fillStyle = 'rgb(44,74,176)'; ctx.fillRect(-L * .22, -an * .14, L * .9, an * .28);
  ctx.fillStyle = 'rgb(206,170,84)'; ctx.beginPath(); ctx.moveTo(L * .75, -an / 2); ctx.lineTo(L * .75, an / 2); ctx.lineTo(L * .86, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(36,62,160)'; ctx.fillRect(-L * .3, -an * .62, L * .2, an * 1.24); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-L * .2, -an * .42, L * .8, an * .2);
  /* el celo, arrancado: un trozo que cuelga y se mueve */
  ctx.save(); ctx.translate(L * .1, an * .4); ctx.rotate(.5 + .25 * Math.sin(t * 6.3)); ctx.fillStyle = 'rgba(214,222,232,.62)'; ctx.fillRect(-1.6 * u, 0, 3.2 * u, 4.4 * u); ctx.strokeStyle = 'rgba(90,100,120,.5)'; ctx.lineWidth = Math.max(.6, .18 * u); ctx.strokeRect(-1.6 * u, 0, 3.2 * u, 4.4 * u);
  ctx.beginPath(); ctx.moveTo(-1.6 * u, 4.4 * u); for (let i = 0; i <= 4; i++) ctx.lineTo(-1.6 * u + i * .8 * u, 4.4 * u + (i % 2 ? .9 : 0) * u); ctx.stroke(); ctx.restore();
  ctx.restore(); T0(); return [x + dir * Math.cos(ang) * L * .86, y + Math.sin(ang) * L * .86]; }
/* LA COPIA 3 */
function copia3AV(put_, t, x, z, o = {}) { const k = o.k ?? 1, flip = !!o.flip, dir = flip ? -1 : 1, A = o.a ?? 1;
  /* el paso a saltos: el tiempo retenido, y la posición en ese tiempo */
  const anda = o.anda != null && t >= o.anda && (o.para == null || t < o.para); let th = t, Q = null;
  if (anda) { Q = kitSaltoAV(t, o.anda, o.fps ?? 7); th = Q.th; }
  const enT = tt => { if (o.pos) { const p = o.pos(tt); return p.length > 2 ? [p[0], p[1], p[2]] : [p[0], o.y ?? 0, p[1]]; } if (anda && o.vel != null) { const v = Array.isArray(o.vel) ? o.vel : [o.vel, 0]; return [x - v[0] * (t - tt), o.y ?? 0, z - v[1] * (t - tt)]; } return [x, o.y ?? 0, z]; };
  let [X, Y, Z] = enT(th); const paso = anda ? Q.j % 2 : 0; if (anda) Y += paso ? 1.4 * k : 0;
  /* el cuadro: el paso, la firma (el ala delante con el boli) */
  const fi = o.firma === true ? .5 : o.firma ? clamp(o.firma) : 0, gar = fi > .15 && fi < .85, def = {};
  if (fi > 0) def.chop = true; if (anda) def.step = paso ? 1 : 0;
  const C = kitCuadroAV(anda && (o.p || typeof o.f === 'string') ? { ...o, f: undefined, p: paso ? 'walk1' : 'walk0' } : o, def), c0 = kitC3HojaAV(C.id, C.fr), hoja = o.arde > 0 ? kitC3ArdeAV(c0, o.arde) : c0;
  const cellCm = c0.cell * k, hC = c0.height / c0.S * cellCm, R = { x: X, y: Y, z: Z, cabeza: [X, Y + hC * .82, Z], mano: [X + dir * 20 * k, Y + 24 * k, Z], boli: null, th, quieta: !anda };
  let rot = o.rot ?? 0; if (anda) rot += (hsh(Q.j, 2.9) - .5) * .05; if (gar) rot += dir * .05 * Math.sin(t * 23);
  const tumb = clamp(o.tumbada ?? 0); if (tumb > 0) rot += -dir * PI / 2 * sm(tumb);
  /* la mano: la punta del ala de delante (la de la pose de cuac-fu, la de chop o, si no, el ala en reposo) */
  let tip = null; if (C.id === 'ramiroKF' && typeof kfJoints === 'function') { const jk = JSON.stringify(C.fr); let JJ = KIT_AV.jnt.get(jk); if (!JJ) KIT_AV.jnt.set(jk, JJ = kfJoints(C.fr)); const J = JJ.tipN; if (J) tip = [J[0] + c0.pd, J[1] + c0.pd]; }
  if (!tip) tip = C.fr.chop ? [17 + c0.pd, 13 + c0.pd] : [13 + c0.pd, 15 + c0.pd];
  { R.mano = [X + dir * ((tip[0] + .5) - c0.foot / c0.S) * cellCm, Y + (c0.height / c0.S - (tip[1] + .5)) * cellCm, Z]; }
  if (Z - CAM.z < 15) return R;
  const zs = o.zs ?? Z - .3;
  put_(zs, () => { const cell = pxCell('ramiro', Z, k), [fx, fy] = pxFoot(X, Y, Z), vib = (o.tiembla ?? 0) > 0 ? Math.round(Math.sin(t * 53) * 1.2 * o.tiembla) : 0, gl = clamp(o.glitch ?? 0);
    if (o.shadow !== false && o.sombra !== false && tumb < .5) pxShadow('ramiro', X, Z, Y, { a: .4 * A });
    /* el eco de tóner: al saltar de golpe, un cuadro de su silueta donde estaba */
    if (anda && Q.salta && Q.fr < .55 && (o.pos || o.vel != null)) { const P = enT(Q.prev), [ex, ey] = pxFoot(P[0], P[1], P[2]); kitBlitAV(kitSiluetaAV(c0, 'rgb(20,20,26)'), ex, ey, cell, { flip, a: A * .32 * (1 - Q.fr / .55), rot }); }
    /* el contraluz: el filo de luz alrededor */
    const ct = clamp(o.contra ?? 0); if (ct > 0) { const s = kitSiluetaAV(c0, 'rgb(226,236,255)'), dd = Math.max(1, Math.round(cell / 3)); for (const [ox, oy] of [[-dd, 0], [dd, 0], [0, -dd]]) kitBlitAV(s, fx + ox, fy + oy, cell, { flip, a: A * ct * .55, rot }); }
    const hipo = !anda && o.hipo !== false && (t % 3.7) < .07 && hsh(Math.floor(t / 3.7), 1.3) < .7 ? .45 : 0, gl2 = Math.max(gl, hipo);
    const ban = gl2 > 0 && (hipo > 0 || hsh(Math.floor(t * 14), 6.1) < .25 + .6 * gl) ? Array.from({ length: 7 }, (_, i) => (hsh(i + Math.floor(t * 14) * 7, 3.3) > .6 ? (hsh(i, Math.floor(t * 14)) - .5) * 6 * gl2 * c0.S : 0)) : null;
    kitBlitAV(hoja, fx + vib, fy, cell, { flip, a: A, rot, bandas: ban, piv: tumb > 0 ? .1 : .45 });
    /* la luz: un tinte por encima, solo en sus píxeles */
    if (o.luz) { const L = Array.isArray(o.luz) ? o.luz : [214, 232, 255, o.luz]; kitBlitAV(kitSiluetaAV(c0, `rgb(${L[0]},${L[1]},${L[2]})`), fx + vib, fy, cell, { flip, a: A * clamp(L[3]) * .35, rot, comp: 'screen' }); }
    /* la brasa: brilla y alumbra */
    if (o.arde > 0 && hoja.brasa) { const fl2 = .7 + .3 * Math.sin(t * 31), dd = Math.max(1, cell / 3); kitBlitAV(hoja.brasa, fx + vib, fy, cell, { flip, a: A * fl2, rot, comp: 'lighter' }); for (const [ox, oy] of [[-dd, 0], [dd, 0], [0, -dd], [0, -2 * dd]]) kitBlitAV(hoja.brasa, fx + vib + ox, fy + oy, cell, { flip, a: A * fl2 * .35, rot, comp: 'lighter' }); const pu = PJ(X, -(Y + hC * .45), Z), su = PS(Z); LGT(pu[0], pu[1], 150 * su * k, '255,170,80', .55 * Math.sin(PI * clamp(o.arde)) * A); LGF(pu[0], pu[1], 50 * su * k, '255,220,150', .4 * Math.sin(PI * clamp(o.arde)) * A); const s = PS(Z) * U;
      /* las pavesas y la ceniza que sube */
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 18; i++) { const ph = (t * (.35 + hsh(i, 2) * .4) + hsh(i, 3)) % 1, q = toPx(PJ(X + (hsh(i, 4) - .5) * 40 * k + Math.sin(t * 2 + i) * 6 * k, -(Y + hC * (.2 + hsh(i, 5) * .7) + ph * 90 * k), Z - 1)), r = Math.max(1, (1.2 + hsh(i, 6) * 1.8) * s * k);
        ctx.fillStyle = ph < .35 ? `rgba(255,${190 + 60 * hsh(i, 7) | 0},110,${A * clamp(o.arde * 3) * (1 - ph)})` : `rgba(70,66,64,${A * .7 * clamp(o.arde * 3) * (1 - ph)})`; ctx.fillRect(Math.round(q[0]), Math.round(q[1]), Math.round(r * (ph < .35 ? 1 : 1.8)), Math.round(r)); } ctx.restore(); T0(); }
    /* el boli */
    if (fi > 0 && hoja === c0) { const S = c0.S, sc = cell / S, w = c0.width * sc, h = c0.height * sc, tx = fx + vib + dir * ((tip[0] + .5) * S - c0.foot) * sc, ty = fy - h + (tip[1] + .5) * S * sc, jx = gar ? Math.sin(t * 31) * 1.6 * PS(Z) * U * k : 0, jy = gar ? Math.sin(t * 47) * .8 * PS(Z) * U * k : 0;
      const pt = kitBoliAV([tx + jx, ty + jy], dir, PS(Z) * U * k, gar ? .95 : .7, t); R.boli = [X + dir * (pt[0] - fx) / (PS(Z) * U), Y + (fy - pt[1]) / (PS(Z) * U), Z]; }
    if (o.after) o.after(); });
  return R; }

/* =========================== LOS RAMIROS GRISES DE ATAQUE =========================== */
/* el cuadro pasado a la plantilla de la Copia 3, en claro (a la resolución del sprite, con el margen de GRIS_DN: así le sirven
   grisBlitDN, grisMojaLienzoDN, pelBlitDN y pelFinalDN) */
function kitGrisLienzoAV(id, fr) { const key = id + JSON.stringify(fr); let c = KIT_AV.gris.get(key); if (c) return c; if (KIT_AV.gris.size > 500) KIT_AV.gris.clear();
  const src = elencoCanvas(id, fr), M = typeof GRIS_DN !== 'undefined' ? GRIS_DN.M : 2, w0 = src.width, h0 = src.height, w = w0 + 2 * M, h = h0 + M, C = KIT_AV.GR; c = mk(w, h); const g = c.getContext('2d'); g.drawImage(src, M, M);
  const im = g.getImageData(0, 0, w, h), d = im.data, A = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) A[i] = d[i * 4 + 3] > 10 ? 1 : 0;
  const en = (x, y) => x >= 0 && y >= 0 && x < w && y < h && A[y * w + x] === 1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, q = i * 4, hh = hsh(x * 13.1 + y * 7.3 + 41, 9.1);
    if (A[i]) { const r = d[q], gg = d[q + 1], b = d[q + 2], l = (r * .3 + gg * .59 + b * .11) / 255; let v = l < .16 ? C.negro : r > 250 && gg > 250 && b > 250 ? C.ojo : C.bajo + Math.pow(l, .85) * C.alto;
      if ((y - M) % 4 === 2 && v > 40) v *= .84; if (hh < .05) v *= .62; else if (hh > .97) v = Math.min(244, v + 30);
      d[q] = v * .94; d[q + 1] = v * .98; d[q + 2] = Math.min(255, v * 1.05 + 4); d[q + 3] = 255; }
    else if (y < h - 1) { const n1 = en(x - 1, y) || en(x + 1, y) || en(x, y - 1) || en(x, y + 1); if (n1 && hh < .16) { d[q] = d[q + 1] = 30 + hh * 90; d[q + 2] = 36 + hh * 90; d[q + 3] = 220; } } }
  g.putImageData(im, 0, 0); c.foot = (src.foot ?? w0 / 2) + M; c.src = src; KIT_AV.gris.set(key, c); return c; }
/* ---------- EL PAPEL SE ROMPE: los rasgones de los grises ----------
   cada rasgón quita una región del lienzo (una tira, una esquina, la fedora, un trozo del ala, el pico…) y deja el borde rasgado en blanco
   (las fibras del papel); el trozo arrancado sale volando, revolotea como un papel y se queda en el suelo. Se acumulan: a los cuatro o cinco,
   el gris está hecho jirones. Todo en caché por lienzo y número de rasgones */
const KIT_RAS_AV = { TIPOS: ['tira', 'fedora', 'esquina', 'ala', 'tira2', 'pico', 'pata'], L: new Map(), T: new Map() };
function kitRasRegionAV(tipo, c) { const B = cajaTP(c.src || c), M = typeof GRIS_DN !== 'undefined' ? GRIS_DN.M : 2, top = B.top + M, l = B.l + M, r = B.r + M, cx = (l + r) / 2, by = c.height - 1, fo = c.foot, cy = (top + by) / 2;
  switch (tipo) {
    case 'fedora': return (x, y) => y <= top + 4 + (hsh(x, 6.6) > .7 ? 1 : 0);
    case 'ala': return (x, y) => Math.hypot(x - (fo + 5.5), (y - (by - 10)) * 1.1) < 3.6 + hsh(x + y * 7, 1.1) * .9;
    case 'esquina': return (x, y) => y > top + 6 && (x - l) + (by - y) * .9 < 7.5 + hsh(x * 3 + y, 2.2) * 1.4;
    case 'pico': return (x, y) => y > top + 4 && (r - x) + Math.abs(y - (top + 9)) * .8 < 5 + hsh(x + y * 5, 3.3);
    case 'pata': return (x, y) => y > by - 3.5 && x > fo - 1 && x < fo + 6;
    case 'tira': return (x, y) => y > top + 3 && Math.abs((x - cx) * .55 + (y - cy) * .84 - 1) < .95 + hsh(y * 3.1 + x, 4.4) * .9;
    case 'tira2': return (x, y) => y > top + 3 && Math.abs((y - cy - 2) - (x - cx) * .25) < .85 + hsh(x * 2.3 + y, 5.5) * .9;
  } return () => false; }
/* el lienzo con n rasgones (de la lista de tipos L) y, aparte, cada trozo arrancado (con su borde blanco y su centro) */
function kitRasAV(c, L, n) { const key = L.slice(0, n).join(','); let Mm = KIT_RAS_AV.L.get(c); if (!Mm) { if (KIT_RAS_AV.L.size > 160) KIT_RAS_AV.L.clear(); KIT_RAS_AV.L.set(c, Mm = new Map()); } let R = Mm.get(key); if (R) return R;
  const w = c.width, h = c.height, src = c.getContext('2d').getImageData(0, 0, w, h).data, quien = new Int8Array(w * h).fill(-1), F = L.slice(0, n).map(tp => kitRasRegionAV(tp, c));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = y * w + x; if (src[q * 4 + 3] < 10) continue; for (let i = 0; i < F.length; i++) if (F[i](x, y)) { quien[q] = i; break; } }
  const fibra = (d, p, x, y) => { const v = 236 + hsh(x * 7.7 + y * 3.1, 8.2) * 18; d[p] = v; d[p + 1] = v; d[p + 2] = v - 4; d[p + 3] = 255; }, vecino = (x, y, f) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const X = x + dx, Y = y + dy; return X >= 0 && Y >= 0 && X < w && Y < h && f(Y * w + X); });
  const cuerpo = mk(w, h), gc = cuerpo.getContext('2d'), ic = gc.createImageData(w, h), dc = ic.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = y * w + x, p = q * 4; if (src[p + 3] < 10 || quien[q] >= 0) continue; if (vecino(x, y, Q => quien[Q] >= 0) && hsh(x * 1.3 + y * 2.9, 6.1) < .8) { fibra(dc, p, x, y); continue; } dc[p] = src[p]; dc[p + 1] = src[p + 1]; dc[p + 2] = src[p + 2]; dc[p + 3] = src[p + 3]; }
  gc.putImageData(ic, 0, 0); cuerpo.foot = c.foot; cuerpo.src = c.src;
  const trozos = F.map((_, i) => { let x0 = w, x1 = 0, y0 = h, y1 = 0, n2 = 0, sx = 0, sy = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (quien[y * w + x] === i) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); sx += x; sy += y; n2++; }
    if (!n2) return null; const tw = x1 - x0 + 1, th = y1 - y0 + 1, tc = mk(tw, th), gt = tc.getContext('2d'), it = gt.createImageData(tw, th), dt = it.data;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const q = y * w + x; if (quien[q] !== i) continue; const p = ((y - y0) * tw + (x - x0)) * 4; if (vecino(x, y, Q => quien[Q] !== i && src[Q * 4 + 3] > 10) && hsh(x * 2.1 + y, 7.3) < .85) fibra(dt, p, x, y); else { dt[p] = src[q * 4]; dt[p + 1] = src[q * 4 + 1]; dt[p + 2] = src[q * 4 + 2]; dt[p + 3] = 255; } }
    gt.putImageData(it, 0, 0); tc.foot = (sx / n2) - x0; tc.cx = sx / n2; tc.cy = sy / n2; tc.ch = th; return tc; });
  R = { cuerpo, trozos }; Mm.set(key, R); return R; }
/* un papel tumbado en el suelo, boca arriba: el lienzo pegado al plano del suelo, con los pies hacia la cámara y la cabeza hacia el fondo (se lee
   como un cartel en el suelo), la cabeza un poco levantada (curva, cm) y su sombra. Con la cámara baja se inclina un poco hacia ella para que
   se lea. lado: hacia dónde cayó (se corre un poco hacia allí) */
function kitTumbadoAV(c, X, y, z, cell, lado, A = 1, curva = 2, flip = false) { const cm = cell / (PS(z) * U), L = c.height * cm, wx = c.width * cm, n = 8, fo = ((c.foot ?? c.width / 2) + .5) * cm, nat = (-CAM.y - y) / Math.max(1, z - CAM.z), ex = Math.max(0, .45 - nat);
  const X0 = X + lado * 4, zz = v => z + L * (.55 - v), yy = v => y + .4 + (1 - v) * (1 - v) * curva + (zz(v) - z) * ex, xl = flip ? X0 + fo : X0 - fo, xr = flip ? xl - wx : xl + wx;
  if (zz(1) - CAM.z < 12) return;
  const sil = kitSiluetaAV(c, 'rgb(26,26,36)'), tira = (C, a, dx, dy) => { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < n; i++) { const v0 = i / n, v1 = (i + 1) / n, p0 = PJ(xl + dx, -(yy(v0) - dy * (1 - v0)), zz(v0)), p1 = PJ(xr + dx, -(yy(v0) - dy * (1 - v0)), zz(v0)), p2 = PJ(xl + dx, -(yy(v1) - dy * (1 - v1)), zz(v1)); texStrip({ c: C }, 0, 1, v0, v1, p0, p1, p2, .35); } ctx.restore(); };
  { const sm1 = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = false; tira(sil, .22 * A, 2.5, curva * .8 + .4); ctx.imageSmoothingEnabled = sm1; }
  const T = { c }; ctx.save(); ctx.globalAlpha = A; const sm0 = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = false;
  for (let i = 0; i < n; i++) { const v0 = i / n, v1 = (i + 1) / n, p0 = PJ(xl, -yy(v0), zz(v0)), p1 = PJ(xr, -yy(v0), zz(v0)), p2 = PJ(xl, -yy(v1), zz(v1)); texStrip(T, 0, 1, v0, v1, p0, p1, p2, .35); }
  ctx.imageSmoothingEnabled = sm0; ctx.restore(); }
function ramiroGrisAV(put_, t, x, z, o = {}) { const k = o.k ?? 1, fl = !!o.flip, dir = fl ? -1 : 1, A = o.a ?? 1, y = o.y ?? 0;
  /* el trozo de sí mismo en la mano: desde o.trozo, la pose de alcanzar y los ojos muy abiertos */
  const tz = o.trozo != null && t >= o.trozo, C = kitCuadroAV(tz ? { ...o, p: 'reach', eye: 'w', f: undefined } : o.p || !o.f ? { ...o, p: o.p ?? 'guard' } : o);
  const R = { x, y, z, cabeza: [x, y + 46 * k, z], estado: 'de pie' }, CAE = typeof GRIS_DN !== 'undefined' ? GRIS_DN.CAE : .55, SUBE = typeof GRIS_DN !== 'undefined' ? GRIS_DN.SUBE : .8;
  if ((o.nace != null && t < o.nace) || (o.imprime != null && t < o.imprime)) { R.estado = 'antes'; return R; }
  /* sale despedido de espaldas y se queda tumbado (de verdad: plano en el suelo) */
  let X = x, Y = y, rot = o.rot ?? 0, tumbado = false, tumbaLado = -dir; const cae = o.cae == null ? null : typeof o.cae === 'number' ? { t0: o.cae } : o.cae;
  if (cae && t >= cae.t0) { const dur = cae.dur ?? .55, u = clamp((t - cae.t0) / dur), cd = cae.dir ?? -dir, L = (cae.lejos ?? 90) * k, alto = (cae.alto ?? 34) * k; tumbaLado = cd;
    X = x + cd * L * u; Y = y + alto * 4 * u * (1 - u); rot += cd * (PI / 2) * sm(u) + (u < 1 ? cd * Math.sin(u * PI) * .6 : 0); tumbado = u >= 1; R.estado = tumbado ? 'suelo' : 'cae'; }
  const tb = o.tumbado == null || o.tumbado === false ? 0 : o.tumbado === true ? 1 : o.tumbado > 2 ? (t >= o.tumbado ? 1 : 0) : clamp(o.tumbado); if (tb >= .5) { tumbado = true; R.estado = 'suelo'; }
  R.x = X; R.y = Y; R.cabeza = [X, Y + 46 * k, z];
  if (z - CAM.z < 15) return R;
  /* los rasgones: cuántos lleva, de qué tipo (nunca dos iguales seguidos) */
  const ras = (o.rasgas || []).filter(v => v <= t), tiposR = o.rasTipos || KIT_RAS_AV.TIPOS.map((_, i) => KIT_RAS_AV.TIPOS[(i + Math.floor(hsh(x * .37 + z * .11, 3.3) * 7)) % 7]);
  const tiposT = tz ? [o.trozoTipo ?? 'esquina', ...tiposR.filter(v => v !== (o.trozoTipo ?? 'esquina'))] : tiposR, nR = Math.min(tiposT.length, ras.length + (tz ? 1 : 0)), t0s = tz ? [o.trozo, ...ras] : ras;
  const c0 = kitGrisLienzoAV(C.id, C.fr), RS = nR > 0 ? kitRasAV(c0, tiposT, nR) : null, c = RS ? RS.cuerpo : c0, F = o.final, ys = o.ys ?? (cae ? y : Y);
  put_(o.zs ?? z - .3, () => { const cell = pxCell(C.id, z, k), [fx, fy] = pxFoot(X, Y, z), cm = cell / (PS(z) * U);
    /* los trozos arrancados: vuelan, revolotean y se quedan en el suelo (el del trozo en la mano no) */
    if (RS) RS.trozos.forEach((tc, i) => { if (!tc || (tz && i === 0)) return; const a = t - t0s[i], sem = hsh(i * 3.7 + x, 2.2), x0 = x + dir * (tc.cx - c0.foot) * cm, y0 = y + (c0.height - tc.cy) * cm;
      const vu = a < .3 ? Math.sin(a / .3 * PI / 2) : 1, yy = Math.max(0, a < .3 ? y0 + 30 * k * vu : y0 + 30 * k - 48 * k * (a - .3)), suelo = yy <= 0, dx = -dir * (45 + sem * 70) * k * (1 - Math.exp(-a * 2.4)) + Math.sin(a * 3.3 + i) * 9 * k * Math.min(1, a) * (suelo ? 0 : 1);
      const rr = suelo ? (sem - .5) * .5 : (sem - .5) * 9 * a + Math.sin(a * 6 + i) * .4;
      pelBlitDN(tc, x0 + dx, Math.max(0, yy), z - .4 - i * .01, cell, { rot: rr, sy: suelo ? .32 : .75 + .25 * Math.cos(a * 7 + i), a: A, flip: fl });
      if (typeof onoDN === 'function') onoDN(i % 2 ? '¡RAS!' : '¡RRAS!', t, t0s[i], x0, y0 + 14 * k, z - 1, { col: '#fff3dc', k: .95, dur: .55 }); });
    /* nace de un folio que cae planeando, y se levanta con la barra de luz */
    if (o.nace != null && t < o.nace + CAE + SUBE) { const a = t - o.nace; R.estado = 'nace';
      if (a < CAE) { if (typeof grisPlaneaDN === 'function' && typeof grisFolioDN === 'function') { const w = a / CAE, g = grisPlaneaDN(w, o.naceAlto ?? 150, 1.5, hsh(x, 4)); grisFolioDN(X + g.dx * .6 * (1 - w), g.y, z, g.ph, g.th, g.ps, { a: A }); } return; }
      const v = (a - CAE) / SUBE, sq = .05 + .95 * sm(clamp(v / .75)); if (typeof pelFolioDN === 'function') pelFolioDN(X, .7, z, hsh(x, 4) * 2.6 + .8, { a: A * (1 - sm(clamp(v / .6))) });
      grisBlitDN(c, fx, fy, cell, { flip: fl, a: A * clamp(v * 3), sq, tope: GRIS_DN.M, luz: 1 - sm(clamp((v - .7) / .3)) }); return; }
    /* se imprime desde el suelo, de abajo arriba, con la barra de luz */
    if (o.imprime != null && t < o.imprime + .9) { const v = (t - o.imprime) / .9; R.estado = 'nace'; grisBlitDN(c, fx, fy, cell, { flip: fl, a: A, hasta: sm(v), luz: 1 - sm(clamp((v - .8) / .2)) }); return; }
    /* se moja: la tinta le chorrea, salpica, y queda un folio mojado en su charco */
    if (o.moja != null && t >= o.moja) { const u = (t - o.moja) / 1; R.estado = u < 1 ? 'moja' : 'folio'; const px = X, pz = z;
      const P = poly3(Array.from({ length: 18 }, (_, i) => { const an = i / 18 * TAU, rr = 1 + .16 * Math.sin(an * 3 + x); return [px + Math.cos(an) * (12 + clamp(u) * 30) * rr * k, -ys - .6, pz + Math.sin(an) * (6 + clamp(u) * 12) * rr * k]; }));
      if (P) { ctx.fillStyle = `rgba(52,56,70,${.55 * clamp(u * 2) * A})`; ctx.fill(P); }
      if (u < 1) { const q = Math.max(1, Math.min(8, Math.ceil(u * 8))), m = grisMojaLienzoDN(c, q); if (u > .7) pelFolioDN(px, ys + .8, pz, hsh(x, 4) * 2.6, { a: A * sm((u - .7) / .3), arruga: .9, moja: 1 });
        if (tumbado) kitTumbadoAV(m, px, ys, pz, cell, tumbaLado, A * (1 - sm(clamp((u - .6) / .4))), .5, fl); else pelBlitDN(m, px, Y, pz, cell, { flip: fl, sy: 1 - .78 * sm(clamp((u - .15) / .85)), a: A * (1 - sm(clamp((u - .8) / .2))) }); }
      else pelFolioDN(px, ys + .8, pz, hsh(x, 4) * 2.6, { arruga: .9, moja: 1, a: A });
      if (typeof pelSalpicaDN === 'function') pelSalpicaDN(t, o.moja, px, ys + 4, pz, k); if (typeof onoDN === 'function') onoDN('¡CHOF!', t, o.moja, px, Y + 40 * k, pz, { col: '#cfeaff', k: 1.1 });
      return; }
    if (F && t >= F.t0) { R.estado = 'folio'; pelFinalDN(t, c, X, Y, z, cell, F, fl, rot, k, A); return; }
    /* tumbado de verdad: el papel plano en el suelo, boca arriba */
    if (tumbado) { const e = cae ? t - cae.t0 - (cae.dur ?? .55) : 1; kitTumbadoAV(c, X, ys, z, cell, tumbaLado, A, 2 + 6 * Math.exp(-Math.max(0, e) * 6) * Math.abs(Math.sin(Math.max(0, e) * 14)), fl); if (cae && e < .6 && typeof pelPolvoDN === 'function') pelPolvoDN(t, cae.t0 + (cae.dur ?? .55), X, ys, z, k); if (o.who) posMark(o.who, X, ys, z, 10); return; }
    if (o.shadow !== false) pelSombraDN(X, z, ys, Y - ys, cell, A);
    const jx = o.tiembla ? Math.round(Math.sin(t * 52) * 1.2 * o.tiembla) : 0; pelBlitDN(c, X + jx * .5, Y, z, cell, { flip: fl, rot, sx: o.sx, sy: o.sy, a: A });
    /* el trozo en la mano: lo mira (y le tiembla) */
    if (tz && RS && RS.trozos[0]) { const tc = RS.trozos[0], jj = typeof kfJoints === 'function' && C.id === 'ramiroKF' ? kfJoints(C.fr).tipN : null, hx = X + dir * ((jj ? jj[0] : c0.foot + 7) + (typeof GRIS_DN !== 'undefined' ? GRIS_DN.M : 2) - c0.foot + 2) * cm, hy = Y + (c0.height - (jj ? jj[1] + (typeof GRIS_DN !== 'undefined' ? GRIS_DN.M : 2) : 14) - 2) * cm, a = t - o.trozo;
      pelBlitDN(tc, hx + Math.sin(t * 31) * .4 * k, hy - tc.ch * cm * .5, z - .5, cell, { rot: -.3 * dir + Math.sin(t * 5) * .06, flip: fl, a: A });
      if (a > .5 && a < 2.6 && typeof onoDN === 'function') onoDN('?', t, o.trozo + .5, X - dir * 6 * k, Y + 62 * k, z - 1, { col: '#ffffff', k: 1.2, dur: 2, sube: 4 }); }
    if (cae && t >= cae.t0 && t < cae.t0 + .9 && typeof pelPolvoDN === 'function') pelPolvoDN(t, cae.t0 + (cae.dur ?? .55), X, ys, z, k);
    if (o.who) posMark(o.who, X, Y, z, 46 * k); });
  return R; }
/* el de una pelea (peleaDN): S, el estado; E, su entrada en quienes */
function ramiroGrisPeleaAV(put_, t, S, E = {}) { const o = E.o || {}; return ramiroGrisAV(put_, t, S.x, S.z, { ...o, y: S.y, p: S.p, eye: S.eye, flip: S.dir < 0, rot: (o.rot ?? 0) + (S.rot || 0), sx: S.sx, sy: S.sy, final: S.final, tiembla: S.tiembla, ys: S.ys, nace: E.nace ?? o.nace, imprime: E.imprime ?? o.imprime, moja: S.moja ?? o.moja }); }
/* en esta película, los Ramiros grises de ataque de peleaDN salen con la plantilla de la Copia 3 */
const kitAtaqueBaseAV = copiaAtaqueDN;
copiaAtaqueDN = function (put_, t, x, y, z, o = {}) { if ((o.plantilla ?? KIT_AV.plantilla) !== 'copia3') return kitAtaqueBaseAV(put_, t, x, y, z, o); return ramiroGrisAV(put_, t, x, z, { ...o, y }); };

/* =========================== EL «CUEC» EN LETRA DE TÓNER =========================== */
/* la palabra, impresa una vez: negro de tóner con huecos, el borde comido, las motas que se salen y las rayas del rodillo; y su resplandor */
function kitCuecTexAV(txt, seco) { const key = txt + (seco ? '|s' : '|b'); if (KIT_AV.cuec[key]) return KIT_AV.cuec[key];
  const fs = 240, font = `${fs}px "Bebas Neue", sans-serif`, m = mk(8, 8).getContext('2d'); m.font = font; const tw = Math.ceil(m.measureText(txt).width), pad = 34, w = tw + 2 * pad, h = Math.ceil(fs * .74) + 2 * pad;
  const c = mk(w, h), g = c.getContext('2d'); g.font = font; g.textBaseline = 'alphabetic'; g.fillStyle = '#000';
  if (seco) g.fillText(txt, pad, pad + fs * .72); else { g.save(); g.translate(pad, pad + fs * .72); g.transform(1, 0, -.04, 1, 0, 0); g.fillText(txt, 0, 0); g.restore(); }
  const im = g.getImageData(0, 0, w, h), d = im.data, A = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) A[i] = d[i * 4 + 3] > 110 ? 1 : 0;
  const cerca = (x, y, r) => { for (const [dx, dy] of [[r, 0], [-r, 0], [0, r], [0, -r], [r * .7, r * .7], [-r * .7, r * .7], [r * .7, -r * .7], [-r * .7, -r * .7]]) { const X = Math.round(x + dx), Y = Math.round(y + dy); if (X >= 0 && Y >= 0 && X < w && Y < h && A[Y * w + X]) return true; } return false; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, q = i * 4, a = d[q + 3] / 255, n = hsh(x * .731 + y * 1.317, 7.7), n2 = N2(x * .09, y * .09);
    if (a > .43) { let v = seco ? 8 : 26, al = 1; if (n < (seco ? .04 : .1) + Math.max(0, n2) * (seco ? .1 : .3)) { al = seco ? .55 : .3; v += 30; } if (y % 13 < (seco ? 1 : 2)) v += seco ? 22 : 40; if (n > .985) v += 70;
      d[q] = v; d[q + 1] = v; d[q + 2] = v + 6; d[q + 3] = 255 * al; }
    else if (a > .04) { const keep = hsh(x * 2.1 + y * 3.3, 1.1) < a * (seco ? 1.5 : 1.1); d[q] = d[q + 1] = seco ? 10 : 30; d[q + 2] = d[q + 1] + 6; d[q + 3] = keep ? 235 : 0; }
    else { const r1 = cerca(x, y, 5), r2 = !r1 && cerca(x, y, 11); if ((r1 && n < (seco ? .05 : .08)) || (r2 && n < (seco ? .012 : .03))) { d[q] = d[q + 1] = 16; d[q + 2] = 22; d[q + 3] = 200; } else d[q + 3] = 0; } }
  g.putImageData(im, 0, 0);
  /* el resplandor claro (una vez: aquí sí se puede desenfocar) */
  const hl = mk(w, h), gh = hl.getContext('2d'); gh.filter = 'blur(10px)'; gh.drawImage(c, 0, 0); gh.drawImage(c, 0, 0); gh.filter = 'none'; gh.globalCompositeOperation = 'source-in'; gh.fillStyle = 'rgb(232,238,246)'; gh.fillRect(0, 0, w, h);
  return KIT_AV.cuec[key] = { c, hl, w, h, pad, tw, fs }; }
function kitCuecAV(t, t0, x, y, z, o = {}) { const a = t - t0, seco = !!o.seco, dur = o.dur ?? 1.6, pasa = seco ? .15 : .32; if (a < 0 || a > dur || z - CAM.z < 10) return null;
  const txt = o.txt ?? (seco ? 'CUEC.' : 'CUEC'), T = kitCuecTexAV(txt, seco), p = toPx(PJ(x, -y, z)), px = o.px ?? clamp(PS(z) * U * 30 * (o.k ?? 1), H * .075, H * .2), sc = px / (T.fs * .74), w = T.w * sc, h = T.h * sc;
  const lado = o.lado ?? 1, mg = H * .03, cx = clamp(p[0] + lado * (w * .5 - T.pad * sc + px * .25) + (o.dx ?? 0) * px, w / 2 - T.pad * sc + mg, W - w / 2 + T.pad * sc - mg), cy = clamp(p[1] - px * 1.05 + (o.dy ?? 0) * px, h / 2 - T.pad * sc + mg, H - h / 2 + T.pad * sc - mg), A = (o.a ?? 1) * (1 - sm((a - (dur - .4)) / .4));
  const u = clamp(a / pasa), golpe = seco ? 1 + .09 * Math.exp(-Math.max(0, a - pasa) * 30) * (a > pasa ? 1 : 0) : 1, rot = seco ? -.045 : .035;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Math.round(cx), Math.round(cy)); ctx.rotate(rot); ctx.scale(golpe, golpe); ctx.translate(-w / 2, -h / 2);
  /* lo que ya ha pasado la barra */
  const xr = T.pad * sc + (T.tw * sc + T.pad * sc * .6) * u, hal = (o.halo ?? .55) * (.55 + .45 * Math.exp(-a * 2.2));
  ctx.save(); ctx.beginPath(); ctx.rect(-2, -2, xr + 2, h + 4); ctx.clip();
  ctx.globalAlpha = A * hal; ctx.drawImage(T.hl, 0, 0, w, h);
  ctx.globalAlpha = A; if (!seco) { ctx.globalAlpha = A * .22; ctx.drawImage(T.c, 3 * sc * 4, 1.5 * sc * 4, w, h); ctx.globalAlpha = A; } ctx.drawImage(T.c, 0, 0, w, h);
  ctx.restore();
  /* la barra de luz del escáner que la imprime */
  if (u < 1 || a < pasa + .18) { const f = u < 1 ? 1 : 1 - (a - pasa) / .18, bx = xr, hb = h * 1.08; ctx.globalCompositeOperation = 'lighter';
    const gr = ctx.createLinearGradient(bx - h * .5, 0, bx + h * .12, 0); gr.addColorStop(0, 'rgba(120,255,190,0)'); gr.addColorStop(.8, `rgba(150,255,200,${.35 * f * A})`); gr.addColorStop(1, 'rgba(150,255,200,0)'); ctx.fillStyle = gr; ctx.fillRect(bx - h * .5, -h * .04, h * .62, hb);
    ctx.fillStyle = `rgba(236,255,244,${.95 * f * A})`; ctx.fillRect(bx - Math.max(1.5, px * .03), -h * .04, Math.max(3, px * .06), hb); ctx.globalCompositeOperation = 'source-over'; }
  ctx.restore(); T0(); return { x: cx, y: cy, w: w * golpe, h: h * golpe }; }

/* =========================== EL RECUERDO DEL LEÓN DEL CAÑO =========================== */
/* el León del Caño, portado de «Archivos de A.G.U.A.» (archivos-agua/src/35_jefes.js: leonCanvas): el caño de latón con cara de león sobre
   su pedestal de piedra, pintado a mano en una cuadrícula con contorno */
const KIT_LEON_PAL_AV = { K: PXK, Y: [214, 170, 70], y: [170, 128, 48], L: [246, 214, 130], M: [150, 104, 40], m: [112, 74, 30], P: [206, 200, 188], p: [156, 150, 140], k: [34, 26, 22], W: [252, 250, 240], B: [130, 200, 240] };
function kitPintaAV(W_, H_, fn) { const g = gridBlank(W_, H_), set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
  const elip = (cx, cy, rx, ry, c) => { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) set(x, y, typeof c === 'function' ? c(x, y) : c); };
  const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, typeof c === 'function' ? c(x, y) : c); };
  const ojo = (x, y, f, r = 1) => { if (f.x) { set(x - 1, y - 1, 'k'); set(x + 1, y - 1, 'k'); set(x, y, 'k'); set(x - 1, y + 1, 'k'); set(x + 1, y + 1, 'k'); return; } rect(x - r, y - r, x + r, y + r, 'W'); if (!f.wide) { set(x, y, 'k'); set(x, y + r, 'k'); } else set(x, y, 'k'); };
  fn({ set, elip, rect, ojo }); return gridOutline(g); }
function kitLeonAV(f = {}) { const key = 'leon' + JSON.stringify(f); if (KIT_AV.rec[key]) return KIT_AV.rec[key];
  const G = kitPintaAV(36, 41, ({ set, elip, rect, ojo }) => {
    rect(8, 31, 27, 32, 'P'); rect(10, 33, 25, 40, (x, y) => x > 22 || y > 38 ? 'p' : 'P');
    elip(9, 5, 3.5, 3.5, 'M'); elip(27, 5, 3.5, 3.5, 'M');
    for (let k = 0; k < 22; k++) { const a = k / 22 * TAU; for (let r = 14; r < 18; r++) set(18 + Math.cos(a) * r, 16 + Math.sin(a) * r * .95, 'M'); }
    elip(18, 16, 15, 14, 'M'); elip(18, 16.5, 12.5, 12, 'm');
    const rf = f.carrillos ? 11.5 : 10; elip(18, 17, rf, rf, (x, y) => x > 24 ? 'y' : 'Y'); elip(14.5, 13, 3.5, 2.5, 'L');
    ojo(14, 14, { x: f.x, wide: f.wide }, 1); ojo(22, 14, { x: f.x, wide: f.wide }, 1);
    if (!f.x && !f.wide) { set(12, 11, 'k'); set(13, 11, 'k'); set(14, 12, 'k'); set(24, 11, 'k'); set(23, 11, 'k'); set(22, 12, 'k'); }
    rect(16, 18, 20, 19, 'k'); set(18, 20, 'k');
    for (const [a, b] of [[[12, 21], [8, 20]], [[12, 23], [8, 24]], [[24, 21], [28, 20]], [[24, 23], [28, 24]]]) for (let i = 0; i <= 4; i++) set(lerp(a[0], b[0], i / 4), lerp(a[1], b[1], i / 4), 'k');
    const rb = f.boca ? 4 : 3; elip(18, 24.5, rb, rb, 'y'); elip(18, 24.5, rb - 1, rb - 1, 'k'); if (f.boca) elip(18, 24.5, 2, 2, 'B'); });
  return KIT_AV.rec[key] = kitGridCanvasAV(G, KIT_LEON_PAL_AV); }
/* sepia apagado y posterizado (la paleta de un juego viejo): una vez por lienzo */
const KIT_SEPIA_AV = [[34, 24, 18], [70, 50, 34], [112, 82, 54], [152, 116, 78], [190, 154, 108], [222, 194, 148], [244, 226, 190]];
function kitSepiaColAV(r, g, b, gris = false) { let l = (r * .3 + g * .59 + b * .11) / 255; l = clamp(.06 + l * .9); const f = l * (KIT_SEPIA_AV.length - 1), i = Math.min(KIT_SEPIA_AV.length - 2, Math.floor(f)), u = f - i, q = Math.round(u * 3) / 3;
  const c = mixc(KIT_SEPIA_AV[i], KIT_SEPIA_AV[i + 1], q); if (gris) { const v = c[0] * .3 + c[1] * .59 + c[2] * .11; return [v * .96, v, v * 1.06]; } return mixc(c, [r, g, b], .1); }
function kitSepiaAV(src, gris = false) { const k = gris ? 'sepG' : 'sep'; if (src[k]) return src[k]; const w = src.width, h = src.height, c = mk(w, h), g = c.getContext('2d'); g.drawImage(src, 0, 0); const im = g.getImageData(0, 0, w, h), d = im.data;
  for (let p = 0; p < d.length; p += 4) { if (!d[p + 3]) continue; const s = kitSepiaColAV(d[p], d[p + 1], d[p + 2], gris); d[p] = s[0]; d[p + 1] = s[1]; d[p + 2] = s[2]; }
  g.putImageData(im, 0, 0); c.foot = src.foot; return src[k] = c; }
const kitSepCssAV = (col, a = 1) => { const s = kitSepiaColAV(col[0], col[1], col[2]); return `rgba(${s[0] | 0},${s[1] | 0},${s[2] | 0},${a})`; };
/* LA PLAZA DE ENTONCES (320 × 180), pintada una vez en los colores del juego y pasada a sepia */
const KIT_REC_AV = { W: 320, H: 180, FUENTE: [160, 124, 64, 10], LEON: [142, 86], LLAVE: [160, 161], RAM: [86, 168], SEV: [242, 170], PALOMA: [204, 121], CORTE: [198, 128, 2] };
function kitRecFondoAV() { if (KIT_AV.rec.fondo) return KIT_AV.rec.fondo; const R_ = KIT_REC_AV, c = mk(R_.W, R_.H), g = c.getContext('2d'), r = mulberry32(220);
  const px = (x, y, w, h, col) => { g.fillStyle = typeof col === 'string' ? col : cssc(col); g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  /* el cielo, la tarde */
  for (let y = 0; y < 112; y++) px(0, y, R_.W, 1, mixc([150, 176, 200], [236, 214, 176], Math.pow(y / 112, .8)));
  for (const [cx, cy, n] of [[46, 14, 5], [250, 22, 4], [120, 9, 3]]) for (let i = 0; i < n; i++) px(cx + i * 7 - n * 3, cy - (i % 2) * 2, 12, 4, [246, 238, 224]);
  /* casas de la izquierda: ocre con postigos verdes, y la rosa con el toldo de la floristería */
  px(0, 34, 58, 78, [214, 162, 98]); px(0, 28, 60, 6, [168, 86, 58]); for (let i = 0; i < 6; i++) px(i * 10, 26, 6, 2, [140, 68, 46]);
  for (const [wx, wy] of [[8, 44], [26, 44], [44, 44], [8, 66], [26, 66], [44, 66]]) { px(wx, wy, 8, 12, [60, 46, 40]); px(wx - 2, wy, 2, 12, [70, 128, 84]); px(wx + 8, wy, 2, 12, [70, 128, 84]); px(wx - 1, wy + 12, 10, 1, [120, 96, 70]); }
  px(14, 92, 12, 20, [80, 56, 44]); px(58, 48, 48, 64, [214, 150, 140]); px(56, 44, 52, 4, [150, 80, 70]);
  for (const wx of [64, 80, 94]) px(wx, 56, 7, 11, [64, 46, 46]); for (let i = 0; i < 8; i++) px(58 + i * 6, 88, 6, 6, i % 2 ? [244, 236, 220] : [200, 60, 60]); px(58, 94, 48, 1, [120, 70, 60]); px(70, 96, 22, 16, [70, 50, 44]);
  /* el Ayuntamiento, con la torre, el reloj (que atrasa) y la campana en su sitio */
  px(106, 42, 108, 70, [206, 178, 140]); px(104, 39, 112, 4, [150, 120, 92]); px(104, 74, 112, 2, [168, 138, 104]);
  for (let i = 0; i < 5; i++) { const ax = 112 + i * 20; px(ax, 88, 14, 24, [86, 66, 54]); px(ax + 2, 86, 10, 2, [86, 66, 54]); px(ax + 4, 85, 6, 1, [86, 66, 54]); px(ax + 5, 54, 6, 14, [70, 56, 50]); px(ax + 3, 67, 10, 2, [110, 90, 70]); }
  px(146, 10, 28, 30, [196, 168, 130]); px(144, 8, 32, 3, [150, 120, 92]); px(150, 0, 20, 9, [170, 140, 104]); px(154, 1, 12, 7, [60, 44, 36]); px(157, 3, 6, 4, [190, 140, 60]); px(159, 7, 2, 1, [190, 140, 60]);
  for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) { const d = Math.hypot(x, y); if (d <= 8.4) px(160 + x, 25 + y, 1, 1, d > 7 ? [110, 86, 60] : [246, 240, 222]); }
  for (let i = 0; i <= 5; i++) px(160, 25 - i, 1, 1, [40, 30, 26]); for (let i = 0; i <= 4; i++) px(160 + Math.round(i * .8), 25 + Math.round(i * .7), 1, 1, [40, 30, 26]);
  /* casas de la derecha y el árbol viejo de la plaza (el de antes del incendio) */
  px(214, 46, 56, 66, [226, 206, 160]); px(212, 42, 60, 4, [168, 140, 100]); for (const wx of [222, 240, 258]) { px(wx, 54, 7, 12, [70, 60, 52]); px(wx - 1, 66, 9, 2, [110, 90, 70]); } px(218, 78, 50, 2, [60, 50, 46]); for (let i = 0; i < 12; i++) px(219 + i * 4, 72, 1, 6, [60, 50, 46]);
  px(270, 30, 50, 82, [150, 168, 178]); px(268, 26, 52, 4, [110, 120, 130]); for (const [wx, wy] of [[278, 40], [300, 40], [278, 64], [300, 64]]) px(wx, wy, 8, 12, [56, 60, 70]);
  px(284, 64, 6, 52, [92, 66, 46]); px(282, 112, 10, 3, [80, 58, 40]);
  for (let i = 0; i < 260; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 25, x = 287 + Math.cos(a) * d * 1.1, y = 52 + Math.sin(a) * d * .82; px(x, y, 3, 2, r() < .5 ? [96, 140, 78] : r() < .5 ? [70, 112, 62] : [130, 170, 96]); }
  /* el suelo de la plaza: adoquines, cada fila más alta */
  px(0, 112, R_.W, 68, [184, 166, 138]); let y = 112, hh = 2, fila = 0;
  while (y < R_.H) { const bw = 6 + hh * 2, off = (fila % 2) * bw / 2; for (let x = -off; x < R_.W; x += bw) { const tono = .9 + r() * .2; px(x + 1, y + 1, bw - 1, hh - 1, [196 * tono, 178 * tono, 148 * tono]); px(x + 1, y + 1, bw - 1, 1, [214 * tono, 198 * tono, 168 * tono]); }
    px(0, y, R_.W, 1, [130, 114, 92]); y += hh; hh = Math.min(10, hh + (fila % 2)); fila++; }
  /* la fuente: el pretil de piedra, el agua y la pared de delante */
  const [cx, cy, rx, ry] = R_.FUENTE, en = (x, y, a, b) => ((x - cx) / a) ** 2 + ((y - cy) / b) ** 2 <= 1;
  for (let yy = cy - ry - 1; yy <= cy + ry + 20; yy++) for (let x = cx - rx - 1; x <= cx + rx + 1; x++) {
    const dentroO = en(x, yy, rx, ry), dentroI = en(x, yy, rx - 6, ry - 2.2), bajo = Math.abs(x - cx) <= rx && yy > cy && yy <= cy + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2)) + 18;
    if (dentroI) px(x, yy, 1, 1, yy < cy - ry * .4 ? [120, 150, 166] : [100, 136, 156]);
    else if (dentroO) px(x, yy, 1, 1, yy < cy ? [222, 214, 198] : [210, 200, 184]);
    else if (bajo) { const yb = yy - (cy + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2))), junta = Math.round(yb) % 7 === 0 || (Math.round(x + (Math.floor(yb / 7) % 2) * 6) % 13 === 0); px(x, yy, 1, 1, junta ? [140, 130, 116] : x > cx + rx * .6 ? [160, 150, 134] : [182, 172, 156]); } }
  for (let x = cx - rx + 8; x < cx + rx - 8; x += 9) px(x, cy - 3 + Math.round(Math.sin(x) * 1.2), 4, 1, [176, 206, 220]);
  /* la llave de paso delante del pilón: la arqueta de hierro, la tapa levantada y el volante de latón */
  const [lx, ly] = R_.LLAVE; px(lx - 9, ly - 2, 18, 6, [70, 64, 58]); px(lx - 7, ly - 1, 14, 4, [30, 24, 22]); px(lx - 8, ly - 9, 16, 7, [96, 90, 84]); px(lx - 7, ly - 8, 14, 1, [124, 118, 110]); px(lx - 5, ly - 6, 10, 1, [76, 70, 64]);
  px(lx - 4, ly, 9, 2, [214, 172, 72]); px(lx - 2, ly, 5, 1, [246, 214, 130]); px(lx, ly - 1, 1, 3, [120, 90, 40]);
  g.imageSmoothingEnabled = false; return KIT_AV.rec.fondo = kitSepiaAV(c); }
/* la textura de la cinta (para el barrido): rayas de ruido horizontales */
function kitRecCintaAV() { if (KIT_AV.rec.cinta) return KIT_AV.rec.cinta; const w = 512, h = 96, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(17);
  for (let y = 0; y < h; y++) { const f = Math.sin(y / h * PI); for (let x = 0; x < w;) { const l = 2 + r() * 40 * f, v = 120 + r() * 135; g.fillStyle = `rgba(${v | 0},${v * .94 | 0},${v * .82 | 0},${.25 + r() * .7 * f})`; g.fillRect(x, y, l, 1); x += l + r() * 18; } }
  return KIT_AV.rec.cinta = c; }
/* el grano y las rayas de barrido, a la medida de la pantalla (una vez por tamaño) */
function kitRecVelosAV() { const key = W + 'x' + H; if (KIT_AV.rec.velos && KIT_AV.rec.velos.key === key) return KIT_AV.rec.velos;
  const v = mk(W, H), g = v.getContext('2d'), gr = g.createRadialGradient(W / 2, H * .5, H * .25, W / 2, H / 2, H * .95); gr.addColorStop(0, 'rgba(30,18,8,0)'); gr.addColorStop(1, 'rgba(30,18,8,.72)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(20,12,4,.1)'; const st = Math.max(2, Math.round(H / 180)); for (let y = 0; y < H; y += st * 2) g.fillRect(0, y, W, Math.max(1, st * .7));
  const n = mk(256, 256), gn = n.getContext('2d'), im = gn.createImageData(256, 256), r = mulberry32(5); for (let p = 0; p < im.data.length; p += 4) { const q = r(); im.data[p] = 255; im.data[p + 1] = 236; im.data[p + 2] = 200; im.data[p + 3] = q > .9 ? (q - .9) * 900 : 0; } gn.putImageData(im, 0, 0);
  return KIT_AV.rec.velos = { key, v, n }; }
/* el cuadro del recuerdo en t (en su lienzo de 320 × 180) */
function kitRecCuadroAV(t, t0, o) { const R_ = KIT_REC_AV; let F = KIT_AV.rec.cuadro; if (!F) F = KIT_AV.rec.cuadro = mk(R_.W, R_.H); const g = F.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, R_.W, R_.H); g.drawImage(kitRecFondoAV(), 0, 0);
  const a = t - t0;
  /* el León: el agua que le cae de la boca, «lo justo», y los anillos en el pilón */
  const boca = Math.floor(a * 2.2) % 9 === 4, L = kitSepiaAV(kitLeonAV({ boca })), [lx, ly] = R_.LEON; g.drawImage(L, lx, ly);
  for (let i = 0; i < 6; i++) { const u = (a * 1.6 + i / 6) % 1, yy = ly + 27 + u * 12, xx = lx + 18 + Math.round(u * 3); g.fillStyle = `rgba(206,222,226,${.9 - u * .4})`; g.fillRect(xx, Math.round(yy), 1, 2); }
  for (let i = 0; i < 2; i++) { const u = (a * .7 + i / 2) % 1, r = 1 + u * 7; g.strokeStyle = `rgba(226,226,214,${.6 * (1 - u)})`; g.lineWidth = 1; g.beginPath(); g.ellipse(lx + 21.5, ly + 40.5, r, r * .3, 0, 0, TAU); g.stroke(); }
  /* la paloma en el pretil (al León, ni agua) */
  { const [px_, py_] = R_.PALOMA, pi = Math.floor(a * 3 + .5) % 4 === 0; g.fillStyle = kitSepCssAV([120, 124, 134]); g.fillRect(px_, py_ - 3, 5, 3); g.fillRect(pi ? px_ + 5 : px_ + 4, pi ? py_ - 2 : py_ - 5, 2, 2); g.fillStyle = kitSepCssAV([60, 60, 70]); g.fillRect(px_ - 1, py_ - 2, 1, 1); g.fillRect(px_ + 1, py_, 1, 1); g.fillRect(px_ + 3, py_, 1, 1); }
  /* el Ramiro novato (y, cuando la Copia dice que no lo vivió, parpadea a fotocopia) */
  const gris = o.copia != null && t >= o.copia && t < o.copia + 1.6 && hsh(Math.floor(t * 11), 3.3) < .55, rf = { spy: true, feet: true, blink: blinkAt(t, 21) && !gris };
  { const c = elencoCanvas('ramiro', rf), s = gris ? (typeof copiaCanvas === 'function' ? kitSepiaAV(copiaCanvas({}, 0), true) : kitSepiaAV(c, true)) : kitSepiaAV(c), [rx, ry] = R_.RAM; g.drawImage(s, rx - Math.round(c.foot + .5), ry - s.height); }
  /* Severino con su farol, señalando la llave */
  { const habla = typeof hablaTP === 'function' && hablaTP('severino', t), f = { lantern: true, blink: blinkAt(t, 33), mouthO: habla && Math.floor(t * 8) % 2 === 0 }, c = elencoCanvas('severino', f), s = kitSepiaAV(c), [sx, sy] = R_.SEV;
    g.save(); g.translate(sx + Math.round(c.foot + .5), sy - s.height); g.scale(-1, 1); g.drawImage(s, 0, 0); g.restore();
    const lx2 = sx + Math.round(c.foot + .5) - 28, ly2 = sy - s.height + 25, fl = .85 + .15 * Math.sin(t * 13) * Math.sin(t * 4.1); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(lx2, ly2, 0, lx2, ly2, 30 * fl); gr.addColorStop(0, 'rgba(255,214,140,.5)'); gr.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = gr; g.fillRect(lx2 - 32, ly2 - 32, 64, 64);
    g.fillStyle = 'rgba(255,236,190,.9)'; g.fillRect(lx2 - 1, ly2 - 1, 2, 2); g.globalCompositeOperation = 'source-over'; }
  /* el destello de la llave (el del juego, para lo que hay que tocar) */
  { const [lx3, ly3] = R_.LLAVE, k = .6 + .4 * Math.sin(t * 5), rr = 5 + 3 * k; g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(lx3, ly3, 0, lx3, ly3, rr * 2); gr.addColorStop(0, `rgba(255,236,180,${.7 * k})`); gr.addColorStop(1, 'rgba(255,236,180,0)'); g.fillStyle = gr; g.fillRect(lx3 - rr * 2, ly3 - rr * 2, rr * 4, rr * 4);
    g.fillStyle = `rgba(255,240,200,${.85 * k})`; for (let i = 0; i < 4; i++) { const an = i * PI / 2 + t * 2; for (let j = 2; j < rr; j++) g.fillRect(Math.round(lx3 + Math.cos(an) * j), Math.round(ly3 - 1 + Math.sin(an) * j), 1, 1); } g.globalCompositeOperation = 'source-over'; }
  return F; }
function leonRecuerdoAV(t, t0, o = {}) { const S = kitEscenaAV('AVPLZ'), t1 = o.t1 ?? kitMarcaAV(S, 'acuerdoE', t0 + 10), B = o.barrido ?? .55; if (t < t0 || t > t1) return null; const R_ = KIT_REC_AV;
  const cp = o.copia === false ? null : o.copia ?? kitMarcaAV(S, 'novivi', null), F = kitRecCuadroAV(t, t0, { copia: cp });
  /* el plano: ancho; al decir «delante del pilón», al corto (el doble, en píxeles enteros); al «No lo viví», otra vez ancho */
  const tl = kitMarcaAV(S, 'llavepaso', t0 + 2), ta = kitMarcaAV(S, 'acuerdo', t1 - 1.7), plano = o.plano ?? (t >= ta ? 'llave' : t > tl + 1.3 && t < (cp ?? tl + 4.4) - .1 ? 'corto' : 'ancho');
  const z = plano === 'ancho' ? 1 : 2, vw = R_.W / z, vh = R_.H / z, [ccx, ccy] = plano === 'corto' ? [R_.CORTE[0], R_.CORTE[1]] : plano === 'llave' ? [R_.LLAVE[0] - 6, R_.LLAVE[1] - 30] : [R_.W / 2, R_.H / 2], sx0 = clamp(Math.round(ccx - vw / 2), 0, R_.W - vw), sy0 = clamp(Math.round(ccy - vh / 2), 0, R_.H - vh);
  /* el barrido de cinta: entra de arriba abajo y sale de abajo arriba */
  const e = t - t0, s = t1 - t, bh = H * .13; let yb = H + bh, entra = true;
  if (e < B) yb = -bh + (H + 2 * bh) * sm(e / B); else if (s < B) { yb = -bh + (H + 2 * bh) * sm(s / B); entra = false; }
  const sc = Math.max(W / vw, H / vh), dw = vw * sc, dh = vh * sc, ox = (W - dw) / 2, oy = (H - dh) / 2, tick = Math.floor(t * 9), tj = hsh(tick, 2.2), jx = (tj < .3 ? -1 : tj > .78 ? 1 : 0) * Math.round(sc * .5), jy = hsh(tick, 5.1) > .86 ? Math.round(sc * .5) : 0;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, Math.max(0, Math.min(H, yb))); ctx.clip(); ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = 'rgb(24,16,10)'; ctx.fillRect(0, 0, W, H);
  /* el temblor: todo el cuadro, y una franja que se corre (el seguimiento de la cinta) */
  const nb = 18, wb = hsh(Math.floor(t * 2.3), 8.8) < .45, wy = (t * .31 % 1) * nb;
  for (let i = 0; i < nb; i++) { const y0 = sy0 + vh * i / nb, y1 = sy0 + vh * (i + 1) / nb, d = wb && Math.abs(i - wy) < 1.2 ? Math.round((1.2 - Math.abs(i - wy)) * 3 * sc * .5) : 0, near = Math.abs(i * dh / nb + oy - yb) < bh * 1.4 ? Math.round((1 - Math.abs(i * dh / nb + oy - yb) / (bh * 1.4)) * 18 * (entra ? 1 : -1)) : 0;
    ctx.drawImage(F, sx0, y0, vw, y1 - y0, Math.round(ox + jx + d + near), Math.round(oy + jy + (y0 - sy0) * sc), Math.ceil(dw), Math.ceil((y1 - y0) * sc) + 1); }
  /* el letrero del juego encima de la llave (en la pantalla, como el HUD) */
  { const p = Math.max(2, Math.round(H / 300)), lx = ox + (R_.LLAVE[0] - sx0) * sc, ly = oy + (R_.LLAVE[1] - 20 - sy0) * sc, s1 = 'E · CERRAR LA LLAVE DE PASO', tw = s1.length * 6 * p, xx = clamp(lx - tw / 2, 8, W - tw - 8), yy = clamp(ly - 14 * p, 8, H * .8), al = .55 + .45 * Math.sin(t * 4);
    if (lx > -W * .1 && lx < W * 1.1) { ctx.globalAlpha = .9; ctx.fillStyle = 'rgba(30,20,12,.72)'; ctx.fillRect(xx - 3 * p, yy - 2 * p, tw + 6 * p, 14 * p); ctx.globalAlpha = .75 + .25 * al; pxText(ctx, s1, xx, yy, p, 'rgb(240,206,128)'); ctx.globalAlpha = 1; } }
  /* el recuerdo es viejo: grano, rayas de barrido, viñeta, parpadeo y alguna raya de película */
  const V = kitRecVelosAV(); ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(V.v, 0, 0);
  ctx.globalAlpha = .55; ctx.imageSmoothingEnabled = true; const gx = -hsh(tick, 7) * 256, gy = -hsh(tick, 9) * 256, gs = Math.max(2, Math.round(H / 270)); for (let y = gy; y < H; y += 256 * gs) for (let x = gx; x < W; x += 256 * gs) ctx.drawImage(V.n, x, y, 256 * gs, 256 * gs); ctx.globalAlpha = 1;
  ctx.fillStyle = `rgba(40,24,8,${.05 + .08 * hsh(tick, 4.4)})`; ctx.fillRect(0, 0, W, H);
  if (hsh(Math.floor(t * 5), 1.9) > .7) { const rx = hsh(Math.floor(t * 5), 3.9) * W; ctx.fillStyle = 'rgba(250,236,200,.22)'; ctx.fillRect(rx, 0, Math.max(1, H / 540), H); }
  ctx.restore();
  /* la banda de la cinta */
  if (yb > -bh && yb < H + bh) { const C = kitRecCintaAV(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .95; const off = hsh(Math.floor(t * 30), 1.1) * 256; ctx.drawImage(C, off, 0, 256, 96, 0, yb - bh / 2, W, bh);
    ctx.fillStyle = 'rgba(255,246,220,.7)'; ctx.fillRect(0, yb + (entra ? bh * .42 : -bh * .45), W, Math.max(1, H / 360)); ctx.restore(); T0(); }
  T0();
  /* el bocadillo de Severino, encima de su cabeza */
  if (typeof POS !== 'undefined') POS.severino = oy + (R_.SEV[1] - 34 - sy0) * sc;
  return { a: clamp(yb / H), plano }; }

/* =========================== EL CAPITÁN NIEBLA, LA ALARMA =========================== */
/* la campana: su cuerpo de bronce (en pantalla, centrado en el yugo, girada ang) con el badajo */
function kitCampanaAV(p, s, ang, alto, col, golpe) { ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(ang); const h = alto * s, w = h * .9, dk = shc(col, -.35), lt = shc(col, .35);
  ctx.fillStyle = cssc(dk); ctx.fillRect(-w * .14, -h * .06, w * .28, h * .12);
  ctx.fillStyle = cssc(col); ctx.beginPath(); ctx.moveTo(-w * .2, h * .04); ctx.bezierCurveTo(-w * .26, h * .3, -w * .3, h * .6, -w * .5, h * .9); ctx.lineTo(w * .5, h * .9); ctx.bezierCurveTo(w * .3, h * .6, w * .26, h * .3, w * .2, h * .04); ctx.closePath(); ctx.fill();
  ctx.fillStyle = cssc(dk); ctx.fillRect(-w * .52, h * .86, w * 1.04, h * .07); ctx.fillStyle = cssc(lt, .85); ctx.fillRect(-w * .14, h * .12, w * .06, h * .62); ctx.fillStyle = cssc(dk, .5); ctx.fillRect(-w * .36, h * .62, w * .72, h * .03);
  const ba = Math.sin((golpe ?? 0) * PI) * .35; ctx.save(); ctx.translate(0, h * .1); ctx.rotate(-ang * 1.6 + ba); ctx.fillStyle = 'rgb(60,48,36)'; ctx.fillRect(-w * .025, 0, w * .05, h * .78); ctx.beginPath(); ctx.arc(0, h * .82, w * .07, 0, TAU); ctx.fill(); ctx.restore();
  ctx.restore(); }
/* las rayitas del sonido alrededor de algo que suena (en pantalla) */
function kitSuenaAV(p, r, f, a, n = 3, col = '255,246,214') { if (a <= .01) return; ctx.strokeStyle = `rgba(${col},${a})`; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1, r * .08);
  for (const sd of [-1, 1]) for (let i = 0; i < n; i++) { const rr = r * (1 + i * .45 + f * .35); ctx.beginPath(); ctx.arc(p[0], p[1], rr, sd > 0 ? -.5 : PI - .5, sd > 0 ? .5 : PI + .5); ctx.stroke(); } }
function nieblaAlarmaAV(put_, t, x, z, o = {}) { const k = o.k ?? 1, y = o.y ?? 0, t0 = o.t0 ?? 1e9, t1 = o.t1 ?? 1e9, on = t >= t0 && t < t1, a = t - t0, cas = i => on ? clamp((a - i * .12) / .25) : 0;
  const E = ELENCO.capitan, cm = E.cell * k, R = { boca: [x + 37 * k, y + 28 * k, z], cabeza: [x, y + 57 * k, z] }; if (z - CAM.z < 20) return R;
  const P3 = (dx, dy, dz = 0) => PJ(x + dx * k, -(y + dy * k), z + dz), hab = typeof hablaTP === 'function' && hablaTP('capitan', t), SN = o.son === false ? {} : (kitSonAV('AVPLZ', 'campana', null) ? SON_AV.AVPLZ : {});
  const golpe = (n, per, off = 0) => { const L = SN[n]; if (Array.isArray(L) && L.length) { const g = kitUltAV(L, t); return g && g.dt < (g.per ?? 1.5) + .6 ? g : null; } if (!on) return null; const u = a - off; if (u < 0) return null; return { k: Math.floor(u / per), dt: u % per, per, sig: per - u % per }; };
  const tramo = n => { const L = SN[n]; if (Array.isArray(L) && L.length) { if (Array.isArray(L[0])) return L.some(([p, q]) => t >= p && t < q); return t >= L[0] && t < (L[1] ?? 1e9); } return on; };
  put_(z - .3, () => { const s = PS(z) * k, ilu = on ? sm(clamp(a / .4)) : 0, yA = 168;
    /* el bastidor: dos remos clavados y un palo atravesado, atados con cabos */
    const madera = [128, 96, 64], mosc = shc(madera, -.3), poste = (dx) => { const b = P3(dx, 0, 12), tp = P3(dx, yA + 8, 12); ctx.fillStyle = cssc(mosc); ctx.fillRect(b[0] - 3.6 * s, tp[1], 7.2 * s, b[1] - tp[1]); ctx.fillStyle = cssc(madera); ctx.fillRect(b[0] - 2.4 * s, tp[1], 3.6 * s, b[1] - tp[1]);
      const pa = P3(dx, 26, 12); ctx.fillStyle = cssc(shc(madera, .1)); ctx.beginPath(); ctx.ellipse(pa[0], pa[1], 7 * s, 22 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(mosc, .6); ctx.fillRect(pa[0] - .8 * s, pa[1] - 20 * s, 1.6 * s, 40 * s); };
    poste(-80); poste(88); { const a0 = P3(-90, yA, 12), b0 = P3(98, yA - 4, 12); ctx.strokeStyle = cssc(mosc); ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(b0[0], b0[1]); ctx.stroke(); ctx.strokeStyle = cssc(madera); ctx.lineWidth = 2.6 * s; ctx.stroke(); }
    ctx.strokeStyle = 'rgb(196,170,120)'; ctx.lineWidth = Math.max(1, 1.2 * s); for (const dx of [-80, 88]) { const c0 = P3(dx, yA - 2, 12); ctx.beginPath(); for (let i = 0; i < 4; i++) { ctx.moveTo(c0[0] - 5 * s, c0[1] - 4 * s + i * 2.5 * s); ctx.lineTo(c0[0] + 5 * s, c0[1] + 2 * s + i * 2.5 * s); } ctx.stroke(); }
    const cuerda = (dx, dy0, q) => { const a0 = P3(dx, yA - (dx + 90) / 188 * 4, 6); ctx.strokeStyle = 'rgba(190,166,118,.95)'; ctx.lineWidth = Math.max(1, .9 * s); ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); };
    /* 1 · la campana del reloj del Ayuntamiento (la grande): se mece y da con el badajo en cada lado */
    { const G = golpe('campana', 1.62, .05), ang = G ? .34 * Math.cos(PI * clamp(G.dt / G.per) + G.k * PI) * Math.max(cas(0), 1 - clamp(G.dt / 2)) : 0, yugo = P3(-28, yA - 24, 4); cuerda(-28, 0, yugo); kitCampanaAV(yugo, s, ang, 44, [176, 128, 56], G && G.dt < .12 ? 1 - G.dt / .12 : 0);
      if (G && G.dt < .9) { const c = P3(-28 + Math.sin(ang) * 30, yA - 24 - 34 * Math.cos(ang), 3); kitSuenaAV(c, 22 * s, G.dt / .9, .7 * (1 - G.dt / .9) * Math.max(ilu, .6), 3); } }
    /* 2 · la campanilla del farolero: tiembla deprisa */
    { const G = golpe('campanilla', .9, .6), fu = G ? Math.exp(-G.dt * 3.2) : 0, ang = Math.sin(t * 2 * PI * 7.5) * .3 * fu, q = P3(24, yA - 34, 4); cuerda(24, 0, q); ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(ang); ctx.fillStyle = 'rgb(110,74,44)'; ctx.fillRect(-1.6 * s, -9 * s, 3.2 * s, 9 * s); ctx.restore(); kitCampanaAV([q[0] + Math.sin(ang) * 2 * s, q[1]], s, ang, 14, [214, 170, 70], 0); if (fu > .15) kitSuenaAV([q[0], q[1] + 8 * s], 9 * s, (t * 3) % 1, .6 * fu, 2); }
    /* 3 · el timbre de alarma de Botones: la cúpula roja en el remo de la izquierda, con el martillo zumbando */
    { const G = golpe('timbre', 2.2, .9), zu = G && G.dt < .9 ? 1 : 0, q = P3(-80, 120, 8), hz = Math.sin(t * 2 * PI * 22) * zu; ctx.fillStyle = 'rgb(60,56,60)'; ctx.fillRect(q[0] - 2 * s, q[1] - 3 * s, 12 * s, 6 * s); ctx.fillStyle = 'rgb(200,40,44)'; ctx.beginPath(); ctx.arc(q[0] + 12 * s, q[1], 8 * s, -PI / 2, PI / 2); ctx.fill(); ctx.fillStyle = 'rgba(255,200,190,.7)'; ctx.fillRect(q[0] + 14 * s, q[1] - 5 * s, 2 * s, 4 * s);
      ctx.strokeStyle = 'rgb(214,190,120)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); ctx.moveTo(q[0] + 4 * s, q[1] + 4 * s); ctx.lineTo(q[0] + 10 * s + hz * 3 * s, q[1] + 10 * s); ctx.stroke(); if (zu) kitSuenaAV([q[0] + 14 * s, q[1]], 11 * s, (t * 5) % 1, .65, 2, '255,210,200'); }
    /* 4 · el timbre de bicicleta: en el remo de la derecha, ring-ring */
    { const G = golpe('bici', 1.7, 1.2), q = P3(88, 94, 8), ph = G ? G.dt : 9, pal = ph < .12 || (ph > .2 && ph < .32) ? 1 : 0; ctx.fillStyle = 'rgb(70,72,80)'; ctx.fillRect(q[0] - 9 * s, q[1] - 2 * s, 9 * s, 4 * s);
      const gr = ctx.createRadialGradient(q[0] - 12 * s, q[1] - 3 * s, 0, q[0] - 12 * s, q[1], 7 * s); gr.addColorStop(0, 'rgb(250,252,255)'); gr.addColorStop(1, 'rgb(150,156,170)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(q[0] - 12 * s, q[1], 6.5 * s, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgb(40,42,50)'; ctx.lineWidth = Math.max(1, 1.3 * s); ctx.beginPath(); ctx.moveTo(q[0] - 12 * s, q[1] + 6 * s); ctx.lineTo(q[0] - 12 * s + (pal ? -7 : -2) * s, q[1] + 11 * s); ctx.stroke(); if (ph < .6) kitSuenaAV([q[0] - 12 * s, q[1]], 9 * s, ph / .6, .7 * (1 - ph / .6), 2); }
    /* 5 · la campanilla del pase de Brasa y Bruma: en una caja de pescado, a la derecha; el botón baja y da su ding */
    { const b = P3(66, 0, -6), tp = P3(66, 34, -6); ctx.fillStyle = 'rgb(150,120,84)'; ctx.fillRect(b[0] - 16 * s, tp[1], 32 * s, b[1] - tp[1]); ctx.fillStyle = 'rgb(118,92,62)'; for (let i = 1; i < 4; i++) ctx.fillRect(b[0] - 16 * s, tp[1] + i * 8.5 * s, 32 * s, 1.2 * s);
      const G = golpe('pase', 1.3, .45), ph = G ? G.dt : 9, baja = ph < .12 ? 1 : 0, q = P3(66, 34, -6); ctx.fillStyle = 'rgb(30,30,34)'; ctx.fillRect(q[0] - 8 * s, q[1] - 2.5 * s, 16 * s, 2.5 * s);
      const gr = ctx.createLinearGradient(q[0] - 7 * s, 0, q[0] + 7 * s, 0); gr.addColorStop(0, 'rgb(150,156,168)'); gr.addColorStop(.4, 'rgb(250,252,255)'); gr.addColorStop(1, 'rgb(130,136,150)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(q[0], q[1] - 2.5 * s, 7 * s, 6 * s, 0, PI, TAU); ctx.fill();
      ctx.fillStyle = 'rgb(200,204,214)'; ctx.fillRect(q[0] - 1 * s, q[1] - (11 - baja * 2.5) * s, 2 * s, 3.5 * s); if (ph < 1) kitSuenaAV([q[0], q[1] - 6 * s], 9 * s, ph, .7 * (1 - ph), 2); }
    /* 6 · la cajita de música de Pipa, a sus pies: la tapa abierta, la manivela que gira y las notas */
    { const q = P3(-48, 0, -8), op = tramo('cajita') ? Math.max(cas(5), SN.cajita ? 1 : 0) : 0, s2 = s; ctx.fillStyle = 'rgb(150,90,50)'; ctx.fillRect(q[0] - 12 * s2, q[1] - 11 * s2, 24 * s2, 11 * s2); ctx.fillStyle = 'rgb(120,70,40)'; ctx.fillRect(q[0] - 12 * s2, q[1] - 2.5 * s2, 24 * s2, 2.5 * s2); ctx.fillStyle = 'rgb(236,150,180)'; ctx.fillRect(q[0] - 3 * s2, q[1] - 8 * s2, 6 * s2, 3 * s2);
      ctx.save(); ctx.translate(q[0] - 12 * s2, q[1] - 11 * s2); ctx.rotate(-op * 1.9); ctx.fillStyle = 'rgb(170,104,60)'; ctx.fillRect(0, -3 * s2, 24 * s2, 3 * s2); ctx.restore();
      const an = t * 8 * op; ctx.strokeStyle = 'rgb(214,180,100)'; ctx.lineWidth = Math.max(1, 1.5 * s2); ctx.beginPath(); ctx.moveTo(q[0] + 12 * s2, q[1] - 6 * s2); ctx.lineTo(q[0] + 12 * s2 + Math.cos(an) * 5 * s2, q[1] - 6 * s2 + Math.sin(an) * 5 * s2); ctx.stroke();
      if (op > .5) { ctx.font = `${Math.max(6, 11 * s2) | 0}px serif`; ctx.textAlign = 'center'; for (let i = 0; i < 4; i++) { const u = (t * .6 + i / 4) % 1; ctx.fillStyle = `rgba(255,236,206,${(1 - u) * ilu})`; ctx.fillText(i % 2 ? '♪' : '♫', q[0] + Math.sin(i * 2.3 + u * 5) * 10 * s2, q[1] - 14 * s2 - u * 40 * s2); } } }
    /* el Capitán, encendido */
    { const f = { rust: o.rust ?? 1, dim: !on, talk: (on && tramo('buuu')) || hab, happy: on && !hab && Math.floor(a / 2.4) % 2 === 1, wide: on && a < 1, ...(o.f || {}) }, c = elencoCanvas('capitan', f), cell = pxCell('capitan', z, k), [fx, fy] = pxFoot(x + (on ? Math.sin(t * 61) * .6 * k : 0), y, z);
      pxShadow('capitan', x, z, y, { w: 20 }); pxBlit(c, fx, fy, cell, {}); posMark('capitan', x, y, z, 57 * k);
      if (ilu > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; for (const [dx, dy, r, a] of [[10.5, 8.5, 30, .16], [25, 11, 18, .28]]) { const e = toPx(PJ(x + (dx - E.foot + .5) * cm, -(y + (22 - dy) * cm), z)), R2 = r * s * U * (1 + .08 * Math.sin(t * 9)), gr = ctx.createRadialGradient(e[0], e[1], 0, e[0], e[1], R2); gr.addColorStop(0, `rgba(255,214,130,${a * ilu})`); gr.addColorStop(1, 'rgba(255,214,130,0)'); ctx.fillStyle = gr; ctx.fillRect(e[0] - R2, e[1] - R2, 2 * R2, 2 * R2); } ctx.restore(); T0();
        for (const dx of [7, 14]) { const e = PJ(x + (dx - E.foot + .5) * cm, -(y + (22 - 8.5) * cm), z); LGF(e[0], e[1], 12 * s, '255,226,140', .35 * ilu); } const c0 = P3(0, 30); LGT(c0[0], c0[1], 150 * s, '255,206,120', .32 * ilu); } }
    /* 7 · el silbato de Tito, atado a la bocina: el BUUU le hace silbar */
    { const G = golpe('silbato', 1.08, .3), sop = G && G.dt < .5 ? 1 : 0, q = P3(38, 30, -2), vb = sop ? Math.sin(t * 90) * .8 * s : 0; ctx.strokeStyle = 'rgb(214,60,60)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.moveTo(q[0] - 4 * s, q[1] - 6 * s); ctx.quadraticCurveTo(q[0] - 2 * s, q[1] - 1 * s, q[0], q[1]); ctx.stroke();
      ctx.fillStyle = 'rgb(210,214,222)'; ctx.fillRect(q[0] + vb, q[1] - 2 * s, 8 * s, 4.4 * s); ctx.beginPath(); ctx.arc(q[0] + 8 * s + vb, q[1] + .2 * s, 3 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(40,40,48)'; ctx.fillRect(q[0] + 2 * s + vb, q[1] - 2 * s, 2 * s, 1.4 * s); if (sop) kitSuenaAV([q[0] + 10 * s, q[1] - 4 * s], 6 * s, (t * 7) % 1, .6, 2); }
    /* el BUUUOOO: las ondas que salen de la bocina, grandes y lentas, y el vaho */
    if (on && tramo('buuu')) { const m = toPx(P3(36, 28)), ss = s * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
      for (let i = 0; i < 4; i++) { const f = (a * .55 + i / 4) % 1, r = (14 + f * 320) * ss; ctx.strokeStyle = `rgba(255,236,200,${.55 * (1 - f) * ilu})`; ctx.lineWidth = Math.max(1, (6 - f * 4) * ss); ctx.beginPath(); ctx.arc(m[0], m[1], r, -.55, .55); ctx.stroke(); }
      for (let i = 0; i < 10; i++) { const f = (a * .5 + hsh(i, 2)) % 1, q = [m[0] + (8 + f * 190) * ss, m[1] - (f * 50 + hsh(i, 3) * 20) * ss + Math.sin(t * 2 + i) * 4 * ss], r = (8 + f * 46) * ss, gr = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); gr.addColorStop(0, `rgba(226,230,236,${.3 * Math.sin(f * PI) * ilu})`); gr.addColorStop(1, 'rgba(226,230,236,0)'); ctx.fillStyle = gr; ctx.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r); }
      ctx.restore(); T0(); } });
  return R; }

/* =========================== EL BARÓN QUE FUNCIONA =========================== */
/* el chorro de aire caliente, en pantalla (de A a B, px; u = px por cm): el cono, el núcleo que quema, las ondas de calor que corren y las
   rayas de velocidad (oscuras: que se lea también sobre la plaza a pleno sol) */
function kitChorroAV(t, A, B, f, u) { const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), an = Math.atan2(dy, dx), w0 = 7 * u, w1 = Math.max(30 * u, L * .36); if (L < 2) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(A[0], A[1]); ctx.rotate(an); ctx.lineCap = 'round';
  const g = ctx.createLinearGradient(0, 0, L, 0); g.addColorStop(0, `rgba(255,170,90,${.62 * f})`); g.addColorStop(.55, `rgba(255,206,150,${.34 * f})`); g.addColorStop(1, 'rgba(255,236,210,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -w0); ctx.quadraticCurveTo(L * .5, -w1 * .55, L, -w1); ctx.lineTo(L, w1); ctx.quadraticCurveTo(L * .5, w1 * .55, 0, w0); ctx.closePath(); ctx.fill();
  ctx.globalCompositeOperation = 'lighter'; const g2 = ctx.createLinearGradient(0, 0, L * .6, 0); g2.addColorStop(0, `rgba(255,226,170,${.75 * f})`); g2.addColorStop(1, 'rgba(255,226,170,0)'); ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(0, -w0 * .55); ctx.lineTo(L * .6, -w1 * .22); ctx.lineTo(L * .6, w1 * .22); ctx.lineTo(0, w0 * .55); ctx.closePath(); ctx.fill(); ctx.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 10; i++) { const ph = (t * 3.1 + i / 10) % 1, x = ph * L, hw = lerp(w0, w1, ph); ctx.strokeStyle = `rgba(255,250,236,${.8 * f * Math.sin(ph * PI)})`; ctx.lineWidth = Math.max(1, 1.5 * u); ctx.beginPath(); ctx.moveTo(x - hw * .15, -hw * .8); ctx.quadraticCurveTo(x + hw * .28 + Math.sin(t * 20 + i) * hw * .05, 0, x - hw * .15, hw * .8); ctx.stroke(); }
  for (let i = 0; i < 9; i++) { const ph = (t * 4.4 + hsh(i, 3)) % 1, x = ph * L, yy = (hsh(i, 4) - .5) * 1.6 * lerp(w0, w1, ph); ctx.strokeStyle = `rgba(120,84,50,${.38 * f * Math.sin(ph * PI)})`; ctx.lineWidth = Math.max(1, 1.1 * u); ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + L * .2, yy * 1.12); ctx.stroke(); }
  ctx.restore(); T0(); }
function baronLanzaAV(put_, t, x, z, o = {}) { const k = o.k ?? 1, t0 = o.t0 ?? 1e9, a = t - t0, dir = o.dir ?? 1, yB = 190 * k;
  const fu = o.fuerza ?? (a < .15 ? 0 : sm(clamp((a - .15) / .28)) * (1 - .12 * sm(clamp((a - 4) / 2)))), rot = -dir * (o.ang ?? .55) * sm(clamp(fu * 1.3)), sacude = a > 0 && a < .5 ? (1 - a / .5) : 0;
  const boca = [x, yB, z], L = 190 * (.4 + .6 * fu) * k, hacia = o.hacia || [x + dir * L * Math.sin(-rot) * 1.6 + dir * 40 * k, Math.max(10, yB - L * Math.cos(rot)), z], R = { boca, hacia, fuerza: fu, cabeza: [x, yB + 90 * k, z] };
  if (z - CAM.z < 20) return R;
  put_(z - .2, () => { const s = PS(z);
    /* el poste y el cartel */
    if (o.poste !== false) { const px = x + 34 * k, p0 = PJ(px, 0, z + 4), p1 = PJ(px, -300 * k, z + 4), tb = sacude * Math.sin(t * 40) * 1.2 * s; ctx.fillStyle = 'rgb(84,88,98)'; ctx.fillRect(p0[0] - 4.5 * s * k + tb, p1[1], 9 * s * k, p0[1] - p1[1]); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(p0[0] - 3 * s * k + tb, p1[1], 2 * s * k, p0[1] - p1[1]);
      const a0 = PJ(x - 70 * k, -348 * k, z + 4), b0 = PJ(x + 140 * k, -300 * k, z + 4); ctx.save(); ctx.translate((a0[0] + b0[0]) / 2 + tb, (a0[1] + b0[1]) / 2); ctx.rotate(sacude * Math.sin(t * 33) * .03); const ww = b0[0] - a0[0], hh = b0[1] - a0[1];
      ctx.fillStyle = 'rgb(250,246,230)'; ctx.fillRect(-ww / 2, -hh / 2, ww, hh); ctx.strokeStyle = 'rgb(60,90,150)'; ctx.lineWidth = Math.max(1, 3 * s * k); ctx.strokeRect(-ww / 2 + 2 * s, -hh / 2 + 2 * s, ww - 4 * s, hh - 4 * s);
      ctx.fillStyle = 'rgb(60,90,150)'; ctx.font = `${Math.max(4, 26 * s * k)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SECADOR PÚBLICO · GRATIS', 0, 1 * s, ww * .9); ctx.restore();
      const br = PJ(px, -(yB + 26 * k), z + 2), bl = PJ(x + 8 * k, -(yB + 26 * k), z + 2); ctx.strokeStyle = 'rgb(70,74,84)'; ctx.lineWidth = Math.max(1, 4 * s * k); ctx.beginPath(); ctx.moveTo(br[0], br[1]); ctx.lineTo(bl[0], bl[1]); ctx.stroke(); }
    /* el chorro: un cono de aire caliente, con ondas y lo que arrastra */
    if (fu > .02) { const A = toPx(PJ(boca[0], -boca[1], z)), B = toPx(PJ(hacia[0], -hacia[1], z)); kitChorroAV(t, A, B, fu, PS(z) * U * k);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 12; i++) { const ph = (t * (1.6 + hsh(i, 2)) + hsh(i, 3)) % 1, q = [lerp(A[0], B[0], ph) + (hsh(i, 4) - .5) * 60 * U * ph * s + Math.sin(t * 9 + i) * 8 * U * s, lerp(A[1], B[1], ph) + (hsh(i, 5) - .5) * 50 * U * ph * s]; ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(t * (6 + i) + i);
        ctx.fillStyle = i % 3 === 0 ? `rgba(250,248,240,${.9 * fu * (1 - ph)})` : i % 3 === 1 ? `rgba(196,150,70,${.9 * fu * (1 - ph)})` : `rgba(120,160,80,${.85 * fu * (1 - ph)})`; const r = (2 + hsh(i, 6) * 3) * U * s * k; ctx.fillRect(-r, -r * .6, 2 * r, 1.2 * r); ctx.restore(); }
      ctx.restore(); T0(); if (typeof steamPuffs === 'function') { const g = toPx(PJ(hacia[0], -Math.max(0, hacia[1] - 20), z)); steamPuffs(t, g[0], g[1], 40 * U * s * k, .35 * fu, { n: 8, rise: 1.4 }); } }
    /* el Barón, con su sensor */
    const hab = typeof hablaTP === 'function' && hablaTP('secamanos', t), f = o.f || (a < 0 ? { sad: true, blink: blinkAt(t, 40) } : a < .5 ? { wide: true, blow: true } : hab ? { laugh: true, happy: true, blow: true } : { happy: true, blow: true });
    const jx = sacude * Math.sin(t * 57) * 2 * k;
    if (typeof baronDraw === 'function') baronDraw(t, x + jx, yB, z - 1, f, { still: true, shadow: false, jet: 0, rot }); else pxDraw('secamanos', f, x + jx, yB, z - 1, { rot });
    const sn = toPx(PJ(x + jx - 12 * k * Math.cos(rot), -(yB + 26 * k), z - 1.5)), u = s * U * k, bip = a > 0 && a < .3; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(34,32,40)'; ctx.beginPath(); ctx.ellipse(sn[0], sn[1], 3.4 * u, 2 * u, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = bip ? 'rgb(255,70,60)' : a >= 0 ? 'rgb(255,190,80)' : 'rgb(120,40,44)'; ctx.beginPath(); ctx.ellipse(sn[0], sn[1], 2 * u, 1.1 * u, 0, 0, TAU); ctx.fill(); if (bip) { const su = PJ(x + jx - 12 * k * Math.cos(rot), -(yB + 26 * k), z - 1.5); LGF(su[0], su[1], 18 * s * k, '255,90,70', .8); kitSuenaAV(sn, 6 * u, a / .3, .8 * (1 - a / .3), 2, '255,120,100'); } ctx.restore(); T0();
    if (typeof onoDN === 'function') { onoDN('¡BIP!', t, t0, x - 30 * k, yB + 40 * k, z - 2, { col: '#ff8a7a', k: .8, dur: .5 }); onoDN('¡FUUUSH!', t, t0 + .18, hacia[0], hacia[1] + 50 * k, z - 2, { col: '#ffd9a0', k: 1.5, dur: 1.4, tiembla: true }); }
    posMark('secamanos', x, yB, z, 90 * k); });
  return R; }

/* =========================== RAMIRO VUELA =========================== */
/* el cuadro: LA GABARDINA HECHA VELA. Se le ha abierto por detrás y el aire del Barón la hincha: una media luna tensa encima de él, con el
   lado cóncavo (abajo, por donde entra el aire) en sombra, las costuras tirantes, el bajo flameando por detrás y el cinturón suelto colgando.
   Ramiro va colgado debajo, con su cuerpo de pato de siempre y la fedora, agarrando con las dos alas las solapas (las puntas de la vela), y
   pataleando. ph (0…3) */
function kitVuelaCuadroAV(ph, quack, ojo) { const key = 'vela|' + ph + '|' + (quack ? 1 : 0) + ojo; let c = KIT_AV.vuela.get(key); if (c) return c;
  const Wg = 42, Hg = 40, G = gridBlank(Wg, Hg), set = (x, y, ch) => { x = Math.round(x); y = Math.round(y); if (G[y] && G[y][x] !== undefined) G[y][x] = ch; }, get = (x, y) => (G[y] && G[y][x]) || '.';
  /* la vela: entre dos arcos (el de fuera, convexo, y el de dentro, más bajo: el hueco que llena el aire) */
  const cx = 21, cyO = 25, rO = 19.5 + (ph % 2) * .3, cyI = 29.5, rI = 17 - (ph % 2) * .4, yTip = 20;
  for (let y = 0; y <= yTip + 2; y++) for (let x = 0; x < Wg; x++) { const dO = Math.hypot(x - cx, (y - cyO) * 1.18), dI = Math.hypot(x - cx, (y - cyI) * 1.18); if (dO > rO || dI <= rI || y > yTip + (x < cx ? 1 : 2)) continue;
    const an = Math.atan2(y - cyO, x - cx), hond = dO - rO; let ch = hond > -1.4 ? 'W' : dI < rI + 1.6 ? 'c' : 'C'; for (const s0 of [-2.45, -2.05, -1.6, -1.15, -.72]) if (Math.abs(an - s0) < .045) ch = 'c'; if (ch === 'W' && (x + y) % 3) ch = 'C'; set(x, y, ch); }
  /* el bajo, por detrás (a la izquierda): flamea en dientes que cambian con ph */
  for (let i = 0; i < 6; i++) { const x = 2 + i, y = yTip - 3 + Math.round(Math.sin(i * 1.4 + ph * 1.6) * 1.2) + i % 2; set(x, y, 'C'); set(x, y + 1, (i + ph) % 2 ? 'c' : '.'); }
  /* la solapa (la punta de delante, más oscura, con su pespunte) y los tres botones: es la gabardina */
  for (let y = yTip - 5; y <= yTip + 1; y++) for (let x = 33; x <= 39; x++) if (get(x, y) !== '.' && x - 33 > (yTip + 1 - y) * .6) set(x, y, 'c');
  for (const [bx, by] of [[27, 9], [30, 12], [32, 15]]) set(bx, by, 'f');
  /* el cinturón suelto: cuelga de la punta de delante y se balancea, con su hebilla */
  for (let i = 0; i < 6; i++) set(36 + Math.round(Math.sin(i * .6 + ph * 1.3) * (i * .25)), yTip + 1 + i, 'f'); set(36 + Math.round(Math.sin(3.6 + ph * 1.3) * 1.5), yTip + 7, 'Y');
  /* Ramiro debajo: su cuerpo de pato con la fedora (la gabardina es la vela) */
  const F = ELENCO.ramiro.frame({ fedora: true, feet: true, quack, angry: ojo === 'f' }), ox = cx - 8, oy = 19;
  for (let y = 0; y < F.length; y++) for (let x = 0; x < F[y].length; x++) { const ch = F[y][x]; if (ch !== '.' && ch !== 'K') set(x + ox, y + oy, ch); }
  if (ojo === 'w') { set(ox + 9, oy + 7, 'T'); set(ox + 10, oy + 7, 'T'); }
  /* las alas, arriba, agarrando las solapas: desde los hombros hasta las dos puntas de la vela */
  const ala = (x0, y0, x1, y1) => { for (let i = 0; i <= 12; i++) { const u = i / 12, x = lerp(x0, x1, u), y = lerp(y0, y1, u); set(x, y, u > .85 ? 's' : 'S'); set(x + 1, y, u > .85 ? 's' : 'S'); } };
  ala(ox + 5, oy + 13, 4.5, yTip + 1); ala(ox + 12, oy + 13, 37.5, yTip + 1); set(3, yTip + 1, 'c'); set(38, yTip + 1, 'c');
  /* las patas: una sube y la otra baja */
  const by = oy + F.length; for (let y = by - 2; y < by + 2; y++) for (let x = ox; x < ox + 18; x++) if ('Y'.includes(get(x, y))) set(x, y, '.');
  const pata = (x, y0, L) => { for (let i = 0; i < L; i++) set(x, y0 + i, 'Y'); set(x - 1, y0 + L, 'Y'); set(x + 1, y0 + L, 'Y'); };
  if (ph % 2) { pata(ox + 7, by - 2, 2); pata(ox + 11, by - 2, 4); } else { pata(ox + 7, by - 2, 4); pata(ox + 11, by - 2, 2); }
  c = kitGridCanvasAV(gridOutline(G), ELENCO.ramiro.pal); c.foot = cx; KIT_AV.vuela.set(key, c); return c; }
function ramiroVuelaAV(put_, t, x, y, z, o = {}) { const k = o.k ?? 1, flip = !!o.flip, dir = flip ? -1 : 1; if (z - CAM.z < 15) return { x, y, z };
  const hab = typeof hablaTP === 'function' && hablaTP('ramiro', t), ph = Math.floor(t * 9) % 4, c = kitVuelaCuadroAV(ph, hab, o.ojos ?? 'w'), bob = Math.sin(t * 3.1) * 4 * k, rot = (o.rot ?? 0) - .12 * dir + Math.sin(t * 2.3) * .06 * dir;
  put_(z - .3, () => { const cell = pxCell('ramiro', z, k), [fx, fy] = pxFoot(x, y + bob, z);
    if (o.sombra != null) { const [sx, sy] = pxFoot(x, o.sombra, z), hgt = clamp(1 - (y - o.sombra) / 900); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(40,30,40,${.25 * hgt})`; ctx.beginPath(); ctx.ellipse(sx, sy, 18 * cell / 2.6 * hgt, 4 * cell / 2.6 * hgt, 0, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
    if (o.estela !== false) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { const ph2 = (t * 1.8 + i / 6) % 1, yy = fy - c.height * cell * (.25 + hsh(i, 3) * .55), x0 = fx - dir * c.width * cell * (.3 + ph2 * 1.3), L = c.width * cell * (.25 + hsh(i, 4) * .4);
      ctx.strokeStyle = `rgba(255,255,255,${.5 * Math.sin(ph2 * PI)})`; ctx.lineWidth = Math.max(1, cell * .45); ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x0 - dir * L, yy + Math.sin(t * 6 + i) * cell); ctx.stroke(); } ctx.restore(); T0(); }
    pxBlit(c, fx, fy, cell, { flip, rot, a: o.a ?? 1 }); posMark('ramiro', x, y + bob, z, 70 * k); });
  return { x, y: y + bob, z }; }

/* =========================== LA LLAVE DE PASO =========================== */
const KIT_LLAVE_AV = { R: 8.6, LOSA: 23, HUECO: 13, FONDO: 20, TUBO: 7.5, TZ: 4 };
function kitTapaTexAV() { if (KIT_AV.tapa) return KIT_AV.tapa; const T = tex(28, 28, 12), g = T.g; g.fillStyle = 'rgb(54,52,52)'; g.fillRect(0, 0, 28, 28);
  /* el lagrimado del hierro fundido: rombos en relieve, luz arriba a la izquierda */
  for (let y = 2; y < 27; y += 2.6) for (let x = 2 + ((y / 2.6) % 2) * 1.3; x < 27; x += 2.6) { g.fillStyle = 'rgb(84,82,80)'; g.beginPath(); g.moveTo(x, y - .9); g.lineTo(x + .55, y); g.lineTo(x, y + .9); g.lineTo(x - .55, y); g.closePath(); g.fill(); g.fillStyle = 'rgba(150,146,140,.7)'; g.fillRect(x - .3, y - .6, .3, .3); }
  /* el marco, el círculo del escudo y las letras en relieve (sombra abajo a la derecha, luz arriba) */
  g.strokeStyle = 'rgb(34,32,32)'; g.lineWidth = 1.2; g.strokeRect(.6, .6, 26.8, 26.8); g.strokeStyle = 'rgba(140,136,130,.6)'; g.lineWidth = .3; g.strokeRect(1.3, 1.3, 25.4, 25.4);
  g.fillStyle = 'rgb(60,58,58)'; g.beginPath(); g.arc(14, 14, 7.6, 0, TAU); g.fill(); g.strokeStyle = 'rgb(30,28,28)'; g.lineWidth = .6; g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [dx, col] of [[.3, 'rgba(18,16,16,.9)'], [-.12, 'rgba(176,170,160,.8)'], [0, 'rgb(112,108,102)']]) { g.fillStyle = col; g.font = '700 2.6px "Space Mono", monospace'; g.fillText('AGUAS DE', 14 + dx, 11.6 + dx); g.fillText('ALMAGRE', 14 + dx, 14.4 + dx); g.font = '700 1.8px "Space Mono", monospace'; g.fillText('LLAVE · PASO', 14 + dx, 17.2 + dx); }
  /* la ranura para levantarla, y el óxido */
  g.fillStyle = 'rgb(20,18,18)'; g.fillRect(12, 24.4, 4, 1.1); g.fillStyle = 'rgba(150,84,44,.45)'; for (let i = 0; i < 22; i++) { g.beginPath(); g.arc(hsh(i, 1) * 28, hsh(i, 2) * 28, .4 + hsh(i, 3) * 1.4, 0, TAU); g.fill(); }
  return KIT_AV.tapa = T; }
function llavePasoAV(t, x, y, z, o = {}) { const k = o.k ?? 1, K = KIT_LLAVE_AV, ext = o.put_, lista = ext ? null : [], put_ = ext || ((zz, f) => lista.push([zz, f]));
  /* con la cámara baja el hueco no se ve: se inclina la losa hacia la cámara (lo de atrás, un poco más alto), como si se mirara desde arriba */
  const nat = (-CAM.y - y) / Math.max(1, z - CAM.z), ex = o.inclina ?? Math.max(0, .55 - nat);
  const P3 = (dx, dy, dz) => PJ(x + dx * k, -(y + (dy + dz * ex) * k), z + dz * k), poly = pts => poly3(pts.map(([a, b, c]) => [x + a * k, -(y + (b + c * ex) * k), z + c * k]));
  /* a empujones: n pasos por vuelta; en cada uno, la esquina empuja (.25–.75) y luego tac */
  const n = o.pasos ?? 4, gi = clamp(o.gira ?? 0), cop = !!o.copia; let gv = gi, tac = 0, emp = 0; if (cop) { const g4 = gi * n, i = Math.min(n - 1, Math.floor(g4)), f = gi >= 1 ? 1 : g4 - i; gv = (i + sm(clamp((f - .25) / .5))) / n; emp = Math.sin(clamp(f / .8) * PI); tac = f > .74 && f < .86 ? 1 - Math.abs(f - .8) / .06 : 0; }
  const phi = gv * TAU * (o.vueltas ?? 1) + .4, presion = sm(clamp((gv - .6) / .4)), tiem = presion * Math.sin(t * 70) * .35, R = { rueda: [x, y - 1.5 * k, z], pomo: [x + Math.cos(phi) * K.R * k, y + (-1.5 + Math.sin(phi) * K.R * ex) * k, z + Math.sin(phi) * K.R * k], copia: null };
  put_(z + 30 * k, () => { if (z - CAM.z < 15) return; const s = PS(z) * k;
    /* la losa de granito alrededor, con su chaflán */
    const L = K.LOSA, h0 = K.HUECO; { const Pl = poly([[-L, 0, -L], [L, 0, -L], [L, 0, L], [-L, 0, L]]); if (Pl) { ctx.fillStyle = 'rgb(150,144,136)'; ctx.fill(Pl); } const Ch = poly([[-L, 0, -L], [L, 0, -L], [L + 3, -2, -L - 3], [-L - 3, -2, -L - 3]]); if (Ch) { ctx.fillStyle = 'rgb(118,112,104)'; ctx.fill(Ch); }
      ctx.fillStyle = 'rgba(80,76,70,.35)'; for (let i = 0; i < 40; i++) { const p = P3((hsh(i, 1) - .5) * 2 * L, .05, (hsh(i, 2) - .5) * 2 * L), r = (.4 + hsh(i, 3) * .9) * s; if (Math.abs(p[0]) < 1e5) { ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } }
      const Mo = poly([[-h0 - 2.4, .1, -h0 - 2.4], [h0 + 2.4, .1, -h0 - 2.4], [h0 + 2.4, .1, h0 + 2.4], [-h0 - 2.4, .1, h0 + 2.4]]); if (Mo) { ctx.fillStyle = 'rgb(58,56,54)'; ctx.fill(Mo); } }
    /* el hueco: las paredes de dentro, el fondo con su charquito, el tubo y la llave (recortado a la boca: se ve desde arriba) */
    ctx.save(); { const Bo = poly([[-h0, .05, -h0], [h0, .05, -h0], [h0, .05, h0], [-h0, .05, h0]]); if (Bo) { ctx.fillStyle = 'rgb(20,18,18)'; ctx.fill(Bo); ctx.clip(Bo); } }
    { const F_ = K.FONDO; for (const [pts, col] of [[[[-h0, 0, h0], [h0, 0, h0], [h0, -F_, h0], [-h0, -F_, h0]], 'rgb(46,42,40)'], [[[-h0, 0, -h0], [-h0, 0, h0], [-h0, -F_, h0], [-h0, -F_, -h0]], 'rgb(34,32,30)'], [[[h0, 0, -h0], [h0, 0, h0], [h0, -F_, h0], [h0, -F_, -h0]], 'rgb(56,52,48)'], [[[-h0, -F_, -h0], [h0, -F_, -h0], [h0, -F_, h0], [-h0, -F_, h0]], 'rgb(26,26,28)']]) { const Pp = poly(pts); if (Pp) { ctx.fillStyle = col; ctx.fill(Pp); } }
      const ag = poly(Array.from({ length: 14 }, (_, i) => { const an = i / 14 * TAU; return [Math.cos(an) * 8, -F_ + .2, Math.sin(an) * 6 + 2]; })); if (ag) { ctx.fillStyle = `rgba(90,130,150,${.45 + .3 * presion})`; ctx.fill(ag); }
      if (presion > .05) { ctx.strokeStyle = `rgba(200,230,240,${.5 * presion})`; ctx.lineWidth = Math.max(1, .5 * s); for (let i = 0; i < 2; i++) { const u = (t * 1.3 + i / 2) % 1, Pr = poly(Array.from({ length: 12 }, (_, j) => { const an = j / 12 * TAU; return [Math.cos(an) * u * 7, -F_ + .3, Math.sin(an) * u * 5 + 2]; })); if (Pr) ctx.stroke(Pr); } } }
    /* el tubo de latón que cruza, con sus bridas, y el cuerpo de la llave */
    { const ty = -K.TUBO, rr = 3.2, tz = K.TZ, tb = (x0, x1, col, hi) => { const Pa = poly([[x0, ty + rr, tz - 1], [x1, ty + rr, tz - 1], [x1, ty - rr, tz - 1], [x0, ty - rr, tz - 1]]); if (Pa) { ctx.fillStyle = col; ctx.fill(Pa); } const Pc = poly([[x0, ty + rr, tz - 1], [x1, ty + rr, tz - 1], [x1, ty + rr * .9, tz + 2], [x0, ty + rr * .9, tz + 2]]); if (Pc) { ctx.fillStyle = hi; ctx.fill(Pc); } const Pb = poly([[x0, ty + rr * .55, tz - 1.2], [x1, ty + rr * .55, tz - 1.2], [x1, ty + rr * .15, tz - 1.2], [x0, ty + rr * .15, tz - 1.2]]); if (Pb) { ctx.fillStyle = hi; ctx.fill(Pb); } };
      tb(-h0 - 1, h0 + 1, 'rgb(160,118,50)', 'rgba(250,214,130,.7)'); for (const bx of [-7, 7]) tb(bx - 1.1, bx + 1.1, 'rgb(130,92,36)', 'rgba(240,200,120,.6)');
      const cb = P3(tiem * .3, ty + 1.5, 1.5), gr = ctx.createRadialGradient(cb[0] - 1.5 * s, cb[1] - 2 * s, .5 * s, cb[0], cb[1], 6 * s); gr.addColorStop(0, 'rgb(252,226,150)'); gr.addColorStop(.5, 'rgb(196,150,62)'); gr.addColorStop(1, 'rgb(110,78,30)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(cb[0], cb[1], 5.6 * s, 4.8 * s, 0, 0, TAU); ctx.fill();
      const st0 = P3(tiem * .3, ty + 4, .5), st1 = P3(tiem * .3, -1.5, 0); ctx.strokeStyle = 'rgb(150,110,46)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); ctx.moveTo(st0[0], st0[1]); ctx.lineTo(st1[0], st1[1]); ctx.stroke();
      /* el goteo de la empaquetadura, cuando ya hay presión */
      if (presion > .05) { ctx.fillStyle = `rgba(200,230,250,${.8 * presion})`; for (let i = 0; i < 6; i++) { const u = (t * 2.2 + i / 6) % 1, p = P3(Math.cos(i * 2.1) * (2 + u * 7), ty + 4.5 + u * 4 - u * u * 12, Math.sin(i * 2.1) * (1 + u * 4) - 1.5); ctx.fillRect(p[0], p[1], Math.max(1, .8 * s), Math.max(1, 1.2 * s)); } } }
    ctx.restore();
    /* la tapa de hierro, abierta hacia atrás */
    /* la tapa de registro, de hierro: quitada y dejada en el suelo, a un lado del hueco, con un canto apoyado en la losa */
    { const T = kitTapaTexAV(), cxL = o.tapaX ?? 34, yaw = o.tapaGiro ?? .32, cy_ = Math.cos(yaw), sy_ = Math.sin(yaw), W3 = (lx, lz, ly = 0) => { const rx = lx * cy_ - lz * sy_, rz = lx * sy_ + lz * cy_, yy = .5 + (14 - lx) / 28 * 2.6 + ly; return [x + (cxL + rx) * k, -(y + (yy + rz * ex) * k), z + rz * k]; };
      const can = poly3([W3(-14, -14), W3(14, -14), W3(14, -14, -2.2), W3(-14, -14, -2.2)]); if (can) { ctx.fillStyle = 'rgb(28,26,26)'; ctx.fill(can); }
      const can2 = poly3([W3(14, -14), W3(14, 14), W3(14, 14, -2.2), W3(14, -14, -2.2)]); if (can2) { ctx.fillStyle = 'rgb(40,38,38)'; ctx.fill(can2); }
      const sh = poly3([W3(-15, -12, -2.4), W3(16, -12, -2.4), W3(16, 16, -2.4), W3(-15, 16, -2.4)].map(p => [p[0] + 2, p[1], p[2] + 1])); if (sh) { ctx.fillStyle = 'rgba(30,26,22,.3)'; ctx.fill(sh); }
      const n = 6; for (let i = 0; i < n; i++) { const v0 = i / n, v1 = (i + 1) / n, a0 = PJ(...W3(-14, lerp(14, -14, v0))), a1 = PJ(...W3(14, lerp(14, -14, v0))), a2 = PJ(...W3(-14, lerp(14, -14, v1))); texStrip(T, 0, 1, v0, v1, a0, a1, a2); } }
    /* el volante: el aro, los cuatro radios, el cubo y el pomo (gira con phi) */
    { const yy = -1.5 + tiem * .2, rr = K.R, rim = Array.from({ length: 33 }, (_, i) => { const an = i / 32 * TAU; return P3(Math.cos(an) * rr, yy, Math.sin(an) * rr); }), hub = P3(0, yy, 0);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const radios = () => { for (let i = 0; i < 4; i++) { const an = phi + i * PI / 2, e = P3(Math.cos(an) * rr, yy, Math.sin(an) * rr); ctx.beginPath(); ctx.moveTo(hub[0], hub[1]); ctx.lineTo(e[0], e[1]); ctx.stroke(); } };
      ctx.strokeStyle = 'rgba(20,16,10,.45)'; ctx.lineWidth = 2.6 * s; ctx.save(); ctx.translate(0, 1.4 * s); ctx.beginPath(); rim.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); radios(); ctx.restore();
      ctx.strokeStyle = 'rgb(150,108,40)'; ctx.lineWidth = 2.4 * s; ctx.beginPath(); rim.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); radios();
      ctx.strokeStyle = 'rgb(232,194,104)'; ctx.lineWidth = 1.3 * s; ctx.beginPath(); rim.forEach((p, i) => i ? ctx.lineTo(p[0], p[1] - .4 * s) : ctx.moveTo(p[0], p[1] - .4 * s)); ctx.stroke(); radios();
      ctx.strokeStyle = 'rgba(255,244,200,.85)'; ctx.lineWidth = .6 * s; ctx.beginPath(); for (let i = 18; i < 27; i++) { const p = rim[i]; i === 18 ? ctx.moveTo(p[0], p[1] - .7 * s) : ctx.lineTo(p[0], p[1] - .7 * s); } ctx.stroke();
      const gr = ctx.createRadialGradient(hub[0] - .6 * s, hub[1] - .8 * s, .2 * s, hub[0], hub[1], 2.4 * s); gr.addColorStop(0, 'rgb(255,236,170)'); gr.addColorStop(1, 'rgb(130,92,36)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(hub[0], hub[1], 2.3 * s, 1.5 * s, 0, 0, TAU); ctx.fill();
      const pm = P3(Math.cos(phi) * rr, yy + 1.6, Math.sin(phi) * rr); ctx.fillStyle = 'rgb(176,40,40)'; ctx.beginPath(); ctx.ellipse(pm[0], pm[1], 1.5 * s, 1.9 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,180,170,.8)'; ctx.fillRect(pm[0] - .5 * s, pm[1] - 1.3 * s, .6 * s, .9 * s);
      const fl = P3(-K.HUECO - 7, .2, -K.HUECO - 4); ctx.fillStyle = 'rgba(70,64,56,.8)'; ctx.font = `700 ${Math.max(5, 1.6 * s) | 0}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('ABRIR ↺', fl[0], fl[1]); }
    /* el destello del juego */
    const br = clamp(o.brillo ?? 0); if (br > 0) { const p = toPx(P3(0, 2, 0)), r = 15 * s * U * (.8 + .2 * Math.sin(t * 5)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); gr.addColorStop(0, `rgba(255,240,180,${.7 * br})`); gr.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = gr; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r);
      ctx.strokeStyle = `rgba(255,244,200,${.85 * br})`; ctx.lineWidth = Math.max(1, 1.6 * s * U); for (let i = 0; i < 4; i++) { const an = i * PI / 2 + t * 2; ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(an) * r * .35, p[1] + Math.sin(an) * r * .35); ctx.lineTo(p[0] + Math.cos(an) * r, p[1] + Math.sin(an) * r); ctx.stroke(); } ctx.restore(); T0(); }
    if (typeof onoDN === 'function' && cop && tac > .9) onoDN('tac', t, t - .02, R.pomo[0], R.pomo[1] + 14 * k, z, { col: '#f4f0e6', k: .7, dur: .4 }); });
  /* la Copia agachada: la esquina de arriba en el pomo del volante */
  if (cop && typeof copiaMT === 'function') { const C = o.copia === true ? {} : o.copia, lado = C.lado ?? -1, cx = x + lado * (C.dx ?? 46) * k, cz = z + (C.dz ?? 14) * k;
    R.copia = copiaMT(put_, t, cx, cz, { flip: lado > 0, endereza: .5 + .05 * emp, hasta: [R.pomo[0], R.pomo[1] + 3 * k, cz], vibra: tac * .6, ...C }); }
  if (!ext) { lista.sort((a, b) => b[0] - a[0]); for (const [, f] of lista) { f(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; } }
  return R; }

/* =========================== EL CAMIÓN DE LA DESTRUCCIÓN CERTIFICADA =========================== */
/* las texturas: la puerta de atrás (220 × 60 cm) y la tira de letra pequeña del costado */
function kitCamTexAV() { if (KIT_AV.cam) return KIT_AV.cam; const X = {};
  { const w = 220, h = 60, T = tex(w, h, 5), g = T.g; g.fillStyle = 'rgb(128,132,142)'; g.fillRect(0, 0, w, h); for (let y = 6; y < h; y += 9) { g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(0, y, w, 1.4); g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(0, y + 1.4, w, 1); }
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, h - 3, w, 3); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(0, 0, w, 1.5); for (let i = 0; i < 11; i++) { g.fillStyle = 'rgba(30,30,36,.5)'; g.beginPath(); g.arc(6 + i * 20.8, 4, .9, 0, TAU); g.fill(); g.beginPath(); g.arc(6 + i * 20.8, h - 5, .9, 0, TAU); g.fill(); }
    g.fillStyle = 'rgb(236,238,242)'; g.fillRect(22, 10, 176, 24); g.strokeStyle = 'rgb(54,56,66)'; g.lineWidth = 1; g.strokeRect(23, 11, 174, 22); g.fillStyle = 'rgb(40,42,52)'; g.font = '21px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ARCHIVO GENERAL · REJILLA', 110, 23, 166);
    g.fillStyle = 'rgb(226,228,232)'; g.fillRect(44, 38, 132, 7); g.fillStyle = 'rgb(30,32,40)'; g.font = '700 4px "Space Mono", monospace'; g.fillText('DESTRUCCIÓN CERTIFICADA · PLANTA 60 · TRIZAS', 110, 41.8, 128);
    g.fillStyle = 'rgba(120,70,40,.25)'; for (let i = 0; i < 9; i++) g.fillRect(hsh(i, 3) * w, 34 + hsh(i, 4) * 20, .8, 6 + hsh(i, 5) * 12); X.puerta = T; }
  { const w = 300, h = 9, T = tex(w, h, 5), g = T.g; g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(30,32,40,.85)'; g.font = '700 4.4px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DESTRUCCIÓN CERTIFICADA · PLANTA 60 · TRIZAS', 150, 4.8); X.letra = T; }
  return KIT_AV.cam = X; }
/* la tarjeta de Sinergia: blanca, con la banda gris y la gota (en pantalla, centro p, alto en px) */
function kitTarjetaAV(p, hpx, rot = 0, a = 1) { ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.globalAlpha = a; const w = hpx * .72; ctx.fillStyle = 'rgb(246,248,250)'; ctx.fillRect(-w / 2, -hpx / 2, w, hpx); ctx.fillStyle = 'rgb(100,106,120)'; ctx.fillRect(-w / 2, -hpx / 2, w, hpx * .26);
  ctx.fillStyle = 'rgb(70,120,190)'; ctx.beginPath(); ctx.moveTo(0, -hpx * .05); ctx.quadraticCurveTo(w * .22, hpx * .2, 0, hpx * .28); ctx.quadraticCurveTo(-w * .22, hpx * .2, 0, -hpx * .05); ctx.fill(); ctx.fillStyle = 'rgba(40,44,56,.6)'; ctx.fillRect(-w * .36, hpx * .36, w * .72, Math.max(1, hpx * .05)); ctx.restore(); }
function camionDestruAV(t, x, z, o = {}) { const K = PEL_CAM_DN, ext = o.put_, lista = ext ? null : [], P = ext || ((zz, f) => lista.push([zz, f])), conTP = o.titular !== false, AN = K.AN, zF = z + AN + 6, zN = z - AN - 6, X2 = kitCamTexAV();
  const items = (P_, tt, R) => {
    /* la letra pequeña del costado, debajo del rótulo (casi no se ve; está desde el principio) */
    P_(zN - 2.05, () => { if (o.letra !== false) pelPanelDN(R, X2.letra, K.U0 + 75, K.U0 + 375, 65, 74, -AN - .3, 8); });
    /* la puerta de atrás: ARCHIVO GENERAL · REJILLA y la letra pequeña; o.puerta la abate */
    { const th = clamp(o.puerta ?? 0) * PI / 2, hP = 60, u0 = K.U0, bx = R.W3(u0, K.PISO, 0)[0], ve = R.fl > 0 ? CAM.x < bx : CAM.x > bx;
      P_(ve ? zN - 1.6 : zF + 1.6, () => { const q = (wv, up) => R.W3(u0 - up * Math.sin(th) - (R.fl > 0 ? 0 : 0), K.PISO + up * Math.cos(th), wv), wl = R.fl > 0 ? AN : -AN, n = 10;
        const out = poly3([q(-AN, 0), q(AN, 0), q(AN, hP), q(-AN, hP)]); if (out) { ctx.fillStyle = 'rgb(108,112,122)'; ctx.fill(out); }
        if (ve) for (let i = 0; i < n; i++) { const a0 = lerp(wl, -wl, i / n), a1 = lerp(wl, -wl, (i + 1) / n), A = q(a0, hP), B = q(a1, hP), C = q(a0, 0); if (A[2] - CAM.z < 12 || B[2] - CAM.z < 12) continue; texStrip(X2.puerta, i / n, (i + 1) / n, 0, 1, PJ(...A), PJ(...B), PJ(...C)); }
        const top = poly3([q(-AN, hP), q(AN, hP), R.W3(u0 + 4 - (hP) * Math.sin(th), K.PISO + hP * Math.cos(th), AN), R.W3(u0 + 4 - (hP) * Math.sin(th), K.PISO + hP * Math.cos(th), -AN)]); if (top) { ctx.fillStyle = 'rgb(150,154,162)'; ctx.fill(top); } }); }
    /* la cabina: Titular al volante y Portada al lado, detrás del cristal */
    if (conTP) { const u0 = K.UC0, u1 = K.UC1, wx = R.fl > 0 ? 56 : 30, V = [wx, wx + 100, 24, 88], uL = f => R.fl > 0 ? u0 + f : u1 - f, vT = 292 - V[2] * (246 / 240), vB = 292 - V[3] * (246 / 240), cabX = R.W3((u0 + u1) / 2, 100, 0)[0], cabPrimero = R.fl > 0 ? CAM.x < cabX : CAM.x > cabX;
      P_(cabPrimero ? zF + .95 : zN - 3.05, () => { const a = toPx(PJ(...R.W3(uL(V[0]), vT, -AN + 3))), b = toPx(PJ(...R.W3(uL(V[1]), vB, -AN + 3))), x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]); if (a[1] > b[1] || x1 - x0 < 2) return;
        const fD = R.fl > 0 ? V[0] + 68 : V[0] + 32, fP = R.fl > 0 ? V[0] + 26 : V[0] + 74, tj = o.tarjetas, et = tj != null ? clamp((t - tj) / 1.2) : 0;
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(x0, a[1], x1 - x0, b[1] - a[1]); ctx.clip();
        ctx.fillStyle = 'rgba(30,34,44,.55)'; ctx.fillRect(x0, a[1], x1 - x0, b[1] - a[1]);
        const quien = [['portada', fP, vB - 22, 76], ['titular', fD, vB - 32, 94]], tarj = [];
        for (const [id, f, v, alto] of quien) { const pW = R.W3(uL(f), v, -AN + 30), zz = pW[2]; if (zz - CAM.z < 20) continue; const habla = typeof hablaTP === 'function' && hablaTP(id, t), c = elencoCanvas(id, { talk: habla && Math.floor(t * 8) % 2 === 0, blink: blinkAt(t, id.length * 7), ...((o.caras || {})[id] || {}) }), cell = pxCell(id, zz), q = toPx(PJ(...pW));
          pxBlit(c, q[0], q[1] + Math.sin(t * 15.7 + f) * .6 * cell, cell, { flip: false, a: .92 }); ctx.setTransform(1, 0, 0, 1, 0, 0);
          const cuello = toPx(PJ(...R.W3(uL(f), v + alto * .62, -AN + 29))), pecho = toPx(PJ(...R.W3(uL(f), v + alto * .47, -AN + 29))), dash = toPx(PJ(...R.W3(uL(R.fl > 0 ? V[1] - 12 - (id === 'titular' ? 0 : 16) : V[0] + 12 + (id === 'titular' ? 0 : 16)), vB + 3, -AN + 8))), hc = 7 * PS(zz) * U;
          tarj.push([id, f, cuello, pecho, dash, hc, zz]); posMark(id, pW[0], -pW[1], zz, alto); }
        /* el volante y el salpicadero */
        { const vc = toPx(PJ(...R.W3(uL(R.fl > 0 ? fD + 24 : fD - 24), vB + 8, -AN + 26))), rr = 16 * PS(z) * U; ctx.strokeStyle = 'rgb(26,26,30)'; ctx.lineWidth = Math.max(1, 3 * PS(z) * U); ctx.beginPath(); ctx.ellipse(vc[0], vc[1], rr * .35, rr, 0, 0, TAU); ctx.stroke(); }
        ctx.fillStyle = 'rgb(40,42,48)'; ctx.fillRect(x0, b[1] - 2 * PS(z) * U, x1 - x0, 2 * PS(z) * U);
        /* las tarjetas de Sinergia: colgadas al cuello y, desde o.tarjetas, una detrás de otra al salpicadero */
        for (const [id, f, cuello, pecho, dash, hc, zz] of tarj) { const tj = o.tarjetas, et = tj != null ? clamp((t - tj - (id === 'titular' ? .5 : 0)) / 1.1) : 0;
          if (et < 1) { const pp = [lerp(pecho[0], dash[0], sm(et)), lerp(pecho[1], dash[1], sm(et)) - Math.sin(et * PI) * hc * 2]; if (et < .12) { ctx.strokeStyle = 'rgb(200,50,60)'; ctx.lineWidth = Math.max(1, .5 * PS(zz) * U); ctx.beginPath(); ctx.moveTo(cuello[0] - hc * .6, cuello[1]); ctx.lineTo(pp[0], pp[1] - hc / 2); ctx.lineTo(cuello[0] + hc * .6, cuello[1]); ctx.stroke(); } kitTarjetaAV(pp, hc, Math.sin(t * 3 + f) * .1 * (1 - et) + et * 1.3, 1); }
          else kitTarjetaAV(dash, hc, 1.35 + (id === 'titular' ? .1 : -.15), 1); }
        const gr = ctx.createLinearGradient(x0, a[1], x1, b[1]); gr.addColorStop(0, 'rgba(255,255,255,.22)'); gr.addColorStop(.45, 'rgba(255,255,255,0)'); gr.addColorStop(.6, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(x0, a[1], x1 - x0, b[1] - a[1]);
        ctx.restore(); T0(); }); }
    if (o.items) o.items(P_, tt, R); };
  const R = camionDN(t, x, z, { cajas: KIT_AV.CAJAS, ...o, conductor: conTP ? false : o.conductor, put_: P, items });
  if (!ext) { lista.sort((a, b) => b[0] - a[0]); for (const [, f] of lista) { f(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; } }
  return R; }
/* EL INSERTO DE LA PUERTA. El fondo (la carga, la chapa, el parachoques) se pinta una vez; el texto se escribe en vivo para que se lea nítido
   de cerca; el rótulo grande tiene su versión desenfocada (una vez, en la carga) para el cambio de foco */
const KIT_PTA_AV = { LW: 1920, LH: 1080, FOCO: [956, 742], ZMAX: 2.35 };
function kitPuertaFondoAV() { if (KIT_AV.pta.fondo) return KIT_AV.pta; const { LW, LH } = KIT_PTA_AV, c = mk(LW / 2, LH / 2), g = c.getContext('2d'), r = mulberry32(60); g.scale(.5, .5);
  /* arriba: la carga detrás (cajas de cartón, desenfocadas) y la barandilla */
  g.fillStyle = 'rgb(70,62,56)'; g.fillRect(0, 0, LW, 230); for (let i = 0; i < 9; i++) { const x = i * 230 - 40 + r() * 40, w = 190 + r() * 40, h = 150 + r() * 60; g.fillStyle = cssc(mixc([180, 136, 86], [150, 110, 70], r())); g.fillRect(x, 230 - h, w, h); g.fillStyle = 'rgba(200,40,46,.6)'; g.fillRect(x + w * .25, 230 - h * .6, w * .5, h * .18); }
  g.fillStyle = 'rgb(54,56,62)'; g.fillRect(0, 70, LW, 14); g.fillRect(0, 196, LW, 12);
  /* la chapa de la puerta: acanalada, con remaches, polvo y algún churrete */
  const y0 = 230, y1 = 860; g.fillStyle = 'rgb(128,132,142)'; g.fillRect(0, y0, LW, y1 - y0);
  for (let y = y0 + 20; y < y1; y += 70) { const gr = g.createLinearGradient(0, y, 0, y + 30); gr.addColorStop(0, 'rgba(255,255,255,.2)'); gr.addColorStop(.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.22)'); g.fillStyle = gr; g.fillRect(0, y, LW, 30); }
  for (let i = 0; i < 26; i++) for (const yy of [y0 + 18, y1 - 22]) { const x = 40 + i * 74; g.fillStyle = 'rgba(40,40,48,.55)'; g.beginPath(); g.arc(x + 2, yy + 2, 7, 0, TAU); g.fill(); g.fillStyle = 'rgb(160,164,172)'; g.beginPath(); g.arc(x, yy, 7, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(x - 2, yy - 2, 2.5, 0, TAU); g.fill(); }
  for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${r() < .5 ? '60,56,50' : '200,200,204'},${.05 + r() * .1})`; g.fillRect(r() * LW, y0 + r() * (y1 - y0), 1 + r() * 3, 1 + r() * 3); }
  for (let i = 0; i < 16; i++) { const x = r() * LW, y = y0 + 40 + r() * 400, h = 60 + r() * 220, gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, 'rgba(110,70,40,.22)'); gr.addColorStop(1, 'rgba(110,70,40,0)'); g.fillStyle = gr; g.fillRect(x, y, 3 + r() * 5, h); }
  g.fillStyle = 'rgb(84,86,94)'; g.fillRect(0, y0, LW, 12); g.fillRect(0, y1 - 10, LW, 10);
  /* abajo: el parachoques, los pilotos y la matrícula */
  g.fillStyle = 'rgb(38,40,46)'; g.fillRect(0, y1, LW, 120); g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(0, y1 + 4, LW, 6);
  for (const x of [120, LW - 300]) { g.fillStyle = 'rgb(120,24,28)'; g.fillRect(x, y1 + 22, 180, 64); g.fillStyle = 'rgb(200,50,50)'; g.fillRect(x + 8, y1 + 30, 164, 48); g.fillStyle = 'rgba(255,180,170,.5)'; g.fillRect(x + 14, y1 + 34, 60, 10); }
  g.fillStyle = 'rgb(236,236,230)'; g.fillRect(LW / 2 - 150, y1 + 24, 300, 66); g.strokeStyle = 'rgb(30,30,36)'; g.lineWidth = 4; g.strokeRect(LW / 2 - 150, y1 + 24, 300, 66); g.fillStyle = 'rgb(30,30,40)'; g.font = '700 48px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SNR · 0060', LW / 2, y1 + 58);
  /* el rótulo grande, desenfocado, para cuando el foco se va a la letra pequeña */
  const B = mk(LW / 2, 260), gb = B.getContext('2d'); gb.scale(.5, .5); gb.filter = 'blur(9px)'; kitPuertaRotuloAV(gb, 0, -230, 1); gb.filter = 'none';
  KIT_AV.pta.fondo = c; KIT_AV.pta.rotuloB = B; return KIT_AV.pta; }
/* el rótulo grande: la placa blanca con ARCHIVO GENERAL · REJILLA y SINERGIA S.A. · Nº 3 (en coordenadas lógicas del inserto) */
function kitPuertaRotuloAV(g, ox, oy, a) { g.save(); g.translate(ox, oy); g.globalAlpha = a; g.fillStyle = 'rgb(236,238,242)'; g.fillRect(250, 330, 1420, 270); g.strokeStyle = 'rgb(54,56,66)'; g.lineWidth = 8; g.strokeRect(262, 342, 1396, 246);
  g.fillStyle = 'rgb(40,42,52)'; g.font = '200px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ARCHIVO GENERAL · REJILLA', 960, 470, 1340);
  g.font = '700 30px "Space Mono", monospace'; g.fillStyle = 'rgb(80,84,96)'; g.fillText('SINERGIA S.A. · Nº 3', 960, 574); g.restore(); }
/* la letra pequeña: una pegatina blanca, gastada, con su trituradora dibujada */
function kitPuertaLetraAV(g, a) { g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(612, 722, 700, 46); g.fillStyle = 'rgb(226,226,220)'; g.fillRect(606, 716, 700, 46);
  g.fillStyle = 'rgb(30,32,40)'; g.font = '700 19px "Space Mono", monospace'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('DESTRUCCIÓN CERTIFICADA · PLANTA 60 · TRIZAS', 620, 740, 620);
  const sx = 1262, sy = 726; g.fillStyle = 'rgb(30,32,40)'; g.fillRect(sx, sy, 30, 12); for (let i = 0; i < 6; i++) g.fillRect(sx + 2 + i * 5, sy + 13, 2.4, 10 + (i % 2) * 3);
  g.fillStyle = 'rgba(40,40,48,.6)'; g.font = '700 9px "Space Mono", monospace'; g.fillText('SERVICIO DE TRITURADO · REF. 7-B · CONSTA', 620, 757); g.restore(); }
function camionPuertaAV(t, o = {}) { const S = kitEscenaAV('AVCAM'), t0 = o.t0 ?? kitMarcaAV(S, 'letra', t), dur = o.dur ?? 5, u = o.u ?? sm(clamp((t - t0) / dur)), A = o.a ?? 1, P = kitPuertaFondoAV(), { LW, LH, FOCO, ZMAX } = KIT_PTA_AV;
  const zoom = lerp(1, ZMAX, u), cx = lerp(LW / 2, FOCO[0], u), cy = lerp(LH / 2, FOCO[1], u), sc = Math.max(W / LW, H / LH) * zoom, vx = Math.sin(t * 15.7) * 1.4 + Math.sin(t * 6.1) * 1.1, vy = Math.sin(t * 11.3 + 1) * 1.6;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = A; ctx.fillStyle = '#16171c'; ctx.fillRect(0, 0, W, H);
  ctx.translate(W / 2 + vx * U, H / 2 + vy * U); ctx.rotate(Math.sin(t * 2.1) * .004); ctx.scale(sc, sc); ctx.translate(-cx, -cy); ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'low'; ctx.drawImage(P.fondo, 0, 0, LW, LH);
  /* la carretera que corre debajo */
  ctx.fillStyle = 'rgb(46,46,50)'; ctx.fillRect(-200, 980, LW + 400, 300); ctx.fillStyle = 'rgba(230,226,200,.75)'; for (let i = 0; i < 6; i++) { const x = ((i * 520 - t * 2600) % 3120 + 3120) % 3120 - 600; ctx.fillRect(x, 1030, 260, 16); }
  ctx.fillStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < 30; i++) { const x = ((hsh(i, 2) * 3000 - t * 3200 * (1 + hsh(i, 3))) % 2400 + 2400) % 2400 - 200; ctx.fillRect(x, 985 + hsh(i, 4) * 90, 120 + hsh(i, 5) * 300, 2); }
  /* el rótulo: nítido al principio, desenfocado cuando el foco se va a la letra pequeña */
  const rack = sm(clamp((u - .35) / .45)); kitPuertaRotuloAV(ctx, 0, 0, A * (1 - rack)); if (rack > 0) { ctx.globalAlpha = A * rack; ctx.drawImage(P.rotuloB, 0, 230, LW, 520); ctx.globalAlpha = A; }
  kitPuertaLetraAV(ctx, A);
  /* la lluvia en la chapa */
  if ((o.lluvia ?? 0) > 0) { ctx.strokeStyle = `rgba(210,220,236,${.35 * o.lluvia})`; ctx.lineWidth = 2; for (let i = 0; i < 40; i++) { const x = hsh(i, 1) * LW, y = 230 + ((hsh(i, 2) * 630 + t * 160 * (1 + hsh(i, 3))) % 630); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 1, y + 20 + hsh(i, 4) * 30); ctx.stroke(); } }
  ctx.restore();
  /* las sombras de los árboles y los postes que pasan (el sol de las ocho, de lado) */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = A; for (let i = 0; i < 4; i++) { const ph = ((t * .9 + hsh(i, 7)) % 1.6) - .3, x = ph * W * 1.4 - W * .2, w = W * (.08 + hsh(i, 8) * .14), gr = ctx.createLinearGradient(x - w, 0, x + w, 0);
    gr.addColorStop(0, 'rgba(10,12,20,0)'); gr.addColorStop(.5, `rgba(10,12,20,${.22 + hsh(i, 9) * .14})`); gr.addColorStop(1, 'rgba(10,12,20,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(x - w, 0); ctx.lineTo(x + w, 0); ctx.lineTo(x + w - W * .12, H); ctx.lineTo(x - w - W * .12, H); ctx.closePath(); ctx.fill(); }
  { const key = W + 'x' + H; if (!KIT_AV.pta.vig || KIT_AV.pta.vig.key !== key) { const v = mk(W / 4, H / 4), gv = v.getContext('2d'), vg = gv.createRadialGradient(W / 8, H / 8, H * .075, W / 8, H / 8, H * .225); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.5)'); gv.fillStyle = vg; gv.fillRect(0, 0, W / 4, H / 4); v.key = key; KIT_AV.pta.vig = v; }
    ctx.drawImage(KIT_AV.pta.vig, 0, 0, W, H); } ctx.restore(); T0(); }

/* =========================== LA BOCINA DE LA VOZ =========================== */
/* la línea de la voz en curso (y cuánto suena: entra, sílaba a sílaba, y se apaga) */
function kitVozAV(t, who = 'megafonia') { if (typeof DLG === 'undefined') return 0; let v = 0; for (const d of DLG) { if (d.who !== who) continue; const tw = d.tw ?? Math.max(.5, (d.end ?? d.t + 1.5) - d.t - (d.hold ?? .35)); if (t < d.t - .12 || t > d.t + tw + .35) continue;
    v = Math.max(v, Math.min(sm((t - d.t + .12) / .15), sm((d.t + tw + .35 - t) / .35)) * (.62 + .38 * Math.abs(Math.sin(t * 17.3)) * (t < d.t + tw ? 1 : 0))); } return v; }
/* para escalar algo que se pinta con su propia escala de profundidad (bocinaMN no tiene k): el mismo punto en pantalla, a la profundidad que da
   k veces su tamaño */
function kitEscalaZAV(x, y, z, k) { if (Math.abs(k - 1) < 1e-3) return [x, y, z]; const P = PJ(x, -y, z), s2 = PS(z) * k, dz = FOC * CAM.zoom / s2; if (dz < 6) return [x, y, z]; return [CAM.x + (P[0] - CAM.tx) / s2, -(CAM.y + (P[1] - CAM.ty) / s2), CAM.z + dz]; }
function vozBocinaAV(t, x0, y0, z0, o = {}) { const v = o.suena != null ? clamp(o.suena) : o.habla != null ? (o.habla ? .8 + .2 * Math.abs(Math.sin(t * 17.3)) : 0) : kitVozAV(t, o.who ?? 'megafonia'), [x, y, z] = kitEscalaZAV(x0, y0, z0, o.k ?? 1);
  if (typeof bocinaMN === 'function') bocinaMN(t, x, y, z, { suena: v, off: !!o.off });
  const Q = toPx(PJ(x, -y, z)), u = PS(z) * U; if (Q && !o.off && z - CAM.z > 10) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    /* el piloto: verde en reposo, rojo cuando habla la voz (EN EL AIRE) */
    const px = Q[0] - 14 * u, py = Q[1] - 2.6 * u; if (v > .05) { ctx.fillStyle = 'rgb(255,70,60)'; ctx.beginPath(); ctx.arc(px, py, 1 * u, 0, TAU); ctx.fill(); const pu = PJ(x, -y, z), s0 = PS(z); LGF(pu[0] - 14 * s0, pu[1] - 2.6 * s0, 8 * s0, '255,80,70', .6 * v); }
    /* la luz fría que sale de la boca */
    if (v > .05) { const pu = PJ(x, -y, z), s0 = PS(z); LGT(pu[0] + 8 * s0, pu[1] + 6 * s0, 60 * s0, '190,220,255', .25 * v); }
    ctx.restore(); T0(); }
  if (o.marca !== false && typeof POS !== 'undefined' && z - CAM.z > 10) POS[o.who ?? 'megafonia'] = Q[1];
  return { suena: v, boca: [x0 + 6 * (o.k ?? 1), y0 - 4 * (o.k ?? 1), z0] }; }

/* =====================================================================
   ACTO II (bloque 2): los altavoces de feria, la radio de Lola, Clavija en rojo, los espejos, la cara de atrás de Dúplex, Piloto en su
   farol y el corcho de A.L.M.A. con LA VOZ en el centro
   ===================================================================== */
/* «cuánto» de una opción que puede ser un instante (> 2: t0, sube en `sube` s) o un valor 0…1 */
const kitCuantoAV = (v, t, sube = .3) => v == null || v === false ? 0 : v === true ? 1 : v > 2 ? sm(clamp((t - v) / sube)) : clamp(v);

/* ---------- LOS ALTAVOCES DE FERIA DE LA PLAZA (corAltavozRR) cuando habla la voz: vibran y la luz pasa de feria a fría ----------
   altavozFeriaAV(t, x, y, z, o): (x, y, z) el centro de la bocina. o.lado (±1: hacia dónde mira) · o.habla / o.suena (sin darlas, lee DLG: la
   voz) · o.frio (0…1: la luz fría; por defecto, lo que suena) · o.bombillas (true: la guirnalda de feria debajo) · o.poste (cm del brazo de
   hierro hacia abajo; false: sin él) · o.k · o.marca (false: no toca POS.megafonia). Devuelve { boca: [x, y, z], suena } */
function altavozFeriaAV(t, x, y, z, o = {}) { const k = o.k ?? 1, lado = o.lado ?? 1, v = o.suena != null ? clamp(o.suena) : o.habla != null ? (o.habla ? .8 + .2 * Math.abs(Math.sin(t * 17.3)) : 0) : kitVozAV(t, o.who ?? 'megafonia'), fr = clamp(o.frio ?? v);
  const R = { boca: [x + lado * 22 * k, y, z], suena: v }; if (z - CAM.z < 30) return R; const s = PS(z) * k, jx = v > .02 ? Math.sin(t * 71) * .7 * v * k : 0;
  /* el brazo de hierro y la abrazadera */
  if (o.poste !== false) { const L = (typeof o.poste === 'number' ? o.poste : 70) * k, a = PJ(x - lado * 8 * k, -y, z + 1), b = PJ(x - lado * 8 * k, -(y - L), z + 1); ctx.strokeStyle = 'rgb(58,60,70)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.fillStyle = 'rgb(80,84,96)'; ctx.fillRect(a[0] - 4 * s, a[1] - 2 * s, 8 * s, 4 * s); }
  /* la guirnalda de bombillas de feria: cálidas; con la voz, frías y temblonas */
  if (o.bombillas !== false) { const n = 6, pts = []; for (let i = 0; i < n; i++) { const u = i / (n - 1), bx = x - 34 * k + u * 68 * k, by = y - 16 * k - Math.sin(u * PI) * 7 * k; pts.push(PJ(bx, -by, z - .5)); }
    ctx.strokeStyle = 'rgba(40,40,46,.85)'; ctx.lineWidth = Math.max(1, .5 * s); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
    pts.forEach((p, i) => { const fl = fr > .05 ? (hsh(i + Math.floor(t * 13), 3.3) < .2 ? .4 : 1) : 1, col = mixc([255, 206, 120], [176, 220, 255], fr), lc = col.map(c => c | 0).join(','); ctx.fillStyle = cssc(col, .95 * fl); ctx.beginPath(); ctx.arc(p[0], p[1] + 2.4 * s, 2.2 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(50,50,56)'; ctx.fillRect(p[0] - 1 * s, p[1] - .2 * s, 2 * s, 1.4 * s); LGF(p[0], p[1] + 2.4 * s, 9 * s, lc, .55 * fl); }); }
  /* la bocina (más grande cuando vibra) */
  const p = PJ(x + jx, -y, z); ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(k, k); ctx.translate(-p[0], -p[1]); if (typeof corAltavozRR === 'function') corAltavozRR(x + jx, y, z, lado, v); ctx.restore();
  /* la luz fría en la boca y las ondas */
  const m = PJ(x + jx + lado * 22 * k, -y, z - .5); if (fr > .02) { LGF(m[0], m[1], 26 * s, '170,215,255', .5 * fr); LGT(m[0] + lado * 30 * s, m[1], 120 * s, '160,200,255', .22 * fr); }
  if (v > .02) { ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const f = (t * 1.6 + i / 3) % 1, r = (16 + 46 * f) * s; ctx.strokeStyle = `rgba(206,232,255,${v * (1 - f) * .8})`; ctx.lineWidth = Math.max(1, (2.2 - f) * s); ctx.beginPath(); ctx.arc(m[0], m[1], r, lado > 0 ? -.6 : PI - .6, lado > 0 ? .6 : PI + .6); ctx.stroke(); } }
  if (o.marca !== false && typeof POS !== 'undefined') POS[o.who ?? 'megafonia'] = toPx(m)[1];
  return R; }

/* ---------- LA RADIO DE LOLA en la bóveda ----------
   radioLolaAV(put_, t, x, z, o): Lola (su sprite: la radio de transistores rosa) con su equipo de emisión: el micro de estudio en su pie, el
   emisor con su antena y sus agujas. o.voz: t0 (desde ahí chisporrotea: la voz entra POR ELLA, por su propia rejilla: chispas, luz fría, se le
   abren los ojos; más fuerte cuando la voz habla) | 0…1 | true · o.arranca: t0 (arranca el micro del pie y se lo pega a su rejilla: ¡TOC!)
   · o.musica: t0 (su música a tope: la rejilla bombea, notas, agujas al rojo; la voz se ahoga) | 0…1 · o.f (su cara) · o.flip · o.k · o.y.
   Marca POS.lola. Devuelve { rejilla: [x, y, z], micro: [x, y, z] } */
function radioLolaAV(put_, t, x, z, o = {}) { const k = o.k ?? 1, y0 = o.y ?? 0, flip = !!o.flip, dir = flip ? -1 : 1, E = ELENCO.lola, cm = E.cell * k, H_ = 32;
  const W2 = (gx, gy) => [x + dir * (gx + .5 - (E.foot + .5)) * cm, y0 + (H_ - gy - .5) * cm];
  const mu = o.musica == null ? 0 : o.musica > 2 ? sm(clamp((t - o.musica) / .35)) : clamp(o.musica), vt0 = typeof o.voz === 'number' && o.voz > 2 ? o.voz : null;
  const vz = (o.voz === true || vt0 != null ? (vt0 == null || t >= vt0 ? .35 + .65 * kitVozAV(t) : 0) : kitCuantoAV(o.voz, t)) * (1 - mu);
  const beat = mu > 0 ? Math.pow(1 - ((t - (o.musica > 2 ? o.musica : 0)) * 128 / 60) % 1, 3) : 0, ar = o.arranca != null ? t - o.arranca : -1;
  const rej = W2(9.5, 21.5), soporte = [x + dir * 44 * k, y0 + 54 * k], arr = ar < 0 ? 0 : sm(clamp(ar / .32)), mic = [lerp(soporte[0], rej[0] + dir * 5 * k, arr), lerp(soporte[1], rej[1], arr) + Math.sin(arr * PI) * 18 * k];
  const R = { rejilla: [rej[0], rej[1], z], micro: [mic[0], mic[1], z - 2] }; if (z - CAM.z < 15) return R;
  put_(z - .3, () => { const s = PS(z) * k, habla = typeof hablaTP === 'function' && hablaTP('lola', t);
    const f = o.f || (mu > .3 ? { sing: Math.floor(t * 4) % 2 === 0, happy: Math.floor(t * 4) % 2 === 1 } : vz > .05 ? { wide: true, sad: vz > .6 } : { sing: habla && Math.floor(t * 8) % 2 === 0, blink: blinkAt(t, 62) });
    /* el emisor: una caja de baquelita con dos agujas, su antena telescópica y el cable al micro */
    const ex = x + dir * 70 * k, eb = PJ(ex, -y0, z + 6), et = PJ(ex, -(y0 + 26 * k), z + 6), ew = 30 * s; ctx.fillStyle = 'rgb(70,52,46)'; ctx.fillRect(eb[0] - ew / 2, et[1], ew, eb[1] - et[1]); ctx.fillStyle = 'rgb(96,74,64)'; ctx.fillRect(eb[0] - ew / 2, et[1], ew, 3 * s);
    for (let i = 0; i < 2; i++) { const cx = eb[0] - ew / 4 + i * ew / 2, cy = et[1] + 10 * s, r = 5 * s; ctx.fillStyle = 'rgb(240,230,200)'; ctx.beginPath(); ctx.arc(cx, cy, r, PI, TAU); ctx.fill(); const nv = clamp(.25 + .5 * vz * Math.abs(Math.sin(t * 23 + i)) + mu * (.6 + .4 * beat)), an = PI + nv * PI;
      ctx.strokeStyle = nv > .85 ? 'rgb(220,40,40)' : 'rgb(30,30,34)'; ctx.lineWidth = Math.max(1, .7 * s); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(an) * r * .9, cy + Math.sin(an) * r * .9); ctx.stroke(); }
    ctx.fillStyle = mu > .1 && beat > .5 ? 'rgb(255,80,90)' : vz > .1 ? 'rgb(120,200,255)' : 'rgb(90,200,110)'; ctx.beginPath(); ctx.arc(eb[0] + ew * .35, eb[1] - 6 * s, 1.6 * s, 0, TAU); ctx.fill();
    const at = PJ(ex + 10 * k, -(y0 + 70 * k), z + 6); ctx.strokeStyle = 'rgb(190,194,204)'; ctx.lineWidth = Math.max(1, .8 * s); ctx.beginPath(); ctx.moveTo(eb[0] + ew * .3, et[1]); ctx.lineTo(at[0], at[1]); ctx.stroke();
    /* el pie del micro (vacío cuando ya lo ha arrancado) */
    const sb = PJ(soporte[0], -y0, z - 1), st = PJ(soporte[0], -(soporte[1] - 6 * k), z - 1); ctx.strokeStyle = 'rgb(46,48,56)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); ctx.moveTo(sb[0], sb[1]); ctx.lineTo(st[0], st[1]); ctx.stroke(); ctx.fillStyle = 'rgb(46,48,56)'; ctx.beginPath(); ctx.ellipse(sb[0], sb[1], 9 * s, 2 * s, 0, 0, TAU); ctx.fill();
    /* Lola */
    const c = elencoCanvas('lola', f), cell = pxCell('lola', z, k), [fx, fy] = pxFoot(x + (vz > .1 ? Math.sin(t * 53) * .8 * vz * k : 0), y0, z); pxShadow('lola', x, z, y0); pxBlit(c, fx, fy, cell, { flip, sq: 1 - .05 * mu * beat });
    /* la voz que entra por ella: chispas en la antena y en la rejilla, y su luz fría */
    if (vz > .02) { const pr = toPx(PJ(rej[0], -rej[1], z - 1)), an = toPx(PJ(...((g => [g[0], -g[1]])(W2(12.5, .5))), z - 1)), u = s * U; LGF(PJ(rej[0], -rej[1], z)[0], PJ(rej[0], -rej[1], z)[1], 30 * s, '160,210,255', .6 * vz);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; ctx.globalCompositeOperation = 'lighter';
      for (const [P, n, r] of [[pr, 5, 22], [an, 3, 12]]) for (let i = 0; i < n; i++) { if (hsh(i + Math.floor(t * 18) * 7, 2.7) > .35 + .6 * vz) continue; const a0 = hsh(i, Math.floor(t * 18)) * TAU; ctx.strokeStyle = `rgba(200,236,255,${.9 * vz})`; ctx.lineWidth = Math.max(1, .7 * u); ctx.beginPath(); ctx.moveTo(P[0], P[1]); let qx = P[0], qy = P[1];
        for (let j = 1; j <= 4; j++) { qx += Math.cos(a0 + (hsh(i, j + t) - .5) * 1.4) * r * u / 4; qy += Math.sin(a0 + (hsh(j, i + t) - .5) * 1.4) * r * u / 4; ctx.lineTo(qx, qy); } ctx.stroke(); }
      ctx.restore(); T0(); }
    /* su música a tope: la rejilla bombea, anillos rosas, notas */
    if (mu > .02) { const pr = toPx(PJ(rej[0], -rej[1], z - 1)), u = s * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
      for (let i = 0; i < 4; i++) { const f2 = ((t * 128 / 60) / 2 + i / 4) % 1, r = (8 + f2 * 70) * u; ctx.strokeStyle = `rgba(255,${120 + 80 * (i % 2)},190,${.7 * mu * (1 - f2)})`; ctx.lineWidth = Math.max(1, (3 - 2 * f2) * u); ctx.beginPath(); ctx.arc(pr[0], pr[1], r, 0, TAU); ctx.stroke(); }
      ctx.font = `${Math.max(8, 9 * u) | 0}px serif`; ctx.textAlign = 'center'; for (let i = 0; i < 7; i++) { const f2 = (t * .7 + i / 7) % 1; ctx.fillStyle = i % 2 ? `rgba(255,214,90,${mu * (1 - f2)})` : `rgba(255,120,180,${mu * (1 - f2)})`; ctx.fillText(i % 3 ? '♪' : '♫', pr[0] + Math.sin(i * 2.2 + f2 * 4) * (14 + f2 * 50) * u, pr[1] - (10 + f2 * 90) * u); }
      ctx.restore(); T0(); LGT(PJ(rej[0], -rej[1], z)[0], PJ(rej[0], -rej[1], z)[1], 140 * s, '255,140,200', .35 * mu * (.6 + .4 * beat)); }
    /* el micro: en su pie o pegado a su rejilla, con el cable */
    { const mp = PJ(mic[0], -mic[1], z - 2), r = 4.2 * s, cb = PJ(ex - dir * 10 * k, -(y0 + 8 * k), z + 2); ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = Math.max(1, .7 * s); ctx.beginPath(); ctx.moveTo(cb[0], cb[1]); ctx.quadraticCurveTo(lerp(cb[0], mp[0], .5), Math.max(cb[1], mp[1]) + 14 * s, mp[0], mp[1] + r); ctx.stroke();
      ctx.save(); ctx.translate(mp[0], mp[1]); ctx.rotate(arr * dir * -.5); const gr = ctx.createLinearGradient(-r, 0, r, 0); gr.addColorStop(0, 'rgb(120,124,134)'); gr.addColorStop(.45, 'rgb(240,242,246)'); gr.addColorStop(1, 'rgb(110,114,124)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.roundRect(-r, -r * 1.6, 2 * r, r * 2.8, r); ctx.fill();
      ctx.strokeStyle = 'rgba(40,40,48,.5)'; ctx.lineWidth = Math.max(.5, .3 * s); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(-r * .9, i * r * .45); ctx.lineTo(r * .9, i * r * .45); ctx.stroke(); } ctx.fillStyle = 'rgb(236,120,168)'; ctx.fillRect(-r * .8, r * .9, r * 1.6, r * .5); ctx.restore(); }
    if (ar >= .28 && ar < .9 && typeof onoDN === 'function') onoDN('¡TOC!', t, o.arranca + .3, rej[0] + dir * 8 * k, rej[1] + 20 * k, z - 3, { col: '#ffd0e4', k: .9, dur: .6 });
    posMark('lola', x, y0, z, 99 * k); });
  return R; }

/* ---------- DOÑA CLAVIJA EN ROJO, y el teléfono de A.L.M.A. ----------
   clavijaRojaAV(put_, t, x, z, o): Clavija (su sprite) que en o.t0 se enciende en rojo entera a la vez (los pilotos y todos los jacks de su
   cuadro), con los cordones cruzándose solos; a su lado, el teléfono de baquelita de A.L.M.A. sonando (dos ráfagas por timbrazo, cada 3 s).
   o.t0 · o.ring (t0 del teléfono; por defecto o.t0 + .6; false: no suena) · o.descuelga (t: lo descuelgan; para de sonar) · o.telefono
   ({ dx, dz }: dónde, respecto a ella; false: sin teléfono) · o.f · o.k · o.flip. Marca POS.clavija. Devuelve { telefono: [x, y, z] } */
function clavijaRojaAV(put_, t, x, z, o = {}) { const k = o.k ?? 1, t0 = o.t0 ?? 1e9, on = t >= t0, a = t - t0, E = ELENCO.clavija, cm = E.cell * k, H_ = 54;
  const W2 = (gx, gy) => [x + (gx + .5 - (E.foot + .5)) * cm, (H_ - gy - .5) * cm], TP = o.telefono === false ? null : { dx: 64, dz: -10, ...(o.telefono || {}) }, tel = TP ? [x + TP.dx * k, 46 * k, z + TP.dz * k] : null;
  const R = { telefono: tel }; if (z - CAM.z < 15) return R;
  put_(z - .3, () => { const s = PS(z) * k, habla = typeof hablaTP === 'function' && hablaTP('clavija', t);
    const f = o.f || { rojo: on, wide: on && a < 2.5, talk: habla && Math.floor(t * 8) % 2 === 0, cruza: on && Math.floor(t * 5) % 2 === 0, blink: !on && blinkAt(t, 26), sad: on && a > 2.5 };
    const c = elencoCanvas('clavija', f), cell = pxCell('clavija', z, k), [fx, fy] = pxFoot(x + (on && a < 1.2 ? Math.sin(t * 61) * (1.2 - a) * k : 0), 0, z); pxShadow('clavija', x, z, 0, { w: 26 }); pxBlit(c, fx, fy, cell, { flip: !!o.flip });
    /* todos los jacks en rojo a la vez: un fogonazo y luego laten */
    if (on) { const fl = a < .25 ? 1.6 - a * 2.4 : 1; for (const gy of [10, 22, 26]) for (let i = 0; i < 5; i++) { const [wx, wy] = W2(6 + i * 5 + 1, gy), p = PJ(wx, -wy, z - .6), lat = .7 + .3 * Math.sin(t * 9 + i * 1.7 + gy); LGF(p[0], p[1], 12 * s, '255,60,50', .8 * fl * lat); ctx.fillStyle = `rgba(255,${70 + 70 * lat | 0},60,${Math.min(1, .95 * fl)})`; ctx.beginPath(); ctx.arc(p[0], p[1], 2.2 * s, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,230,220,${.8 * lat})`; ctx.beginPath(); ctx.arc(p[0] - .5 * s, p[1] - .5 * s, .7 * s, 0, TAU); ctx.fill(); }
      const cc = PJ(x, -40 * k, z); LGT(cc[0], cc[1], 160 * s, '255,70,60', .4 * Math.min(1, fl));
      if (a < .5) { const sil = kitSiluetaAV(c, 'rgb(255,60,50)'); sil.S = 1; sil.foot = c.foot + .5; kitBlitAV(sil, fx, fy, cell, { flip: !!o.flip, a: .55 * (1 - a / .5), comp: 'lighter' }); } }
    /* el teléfono de A.L.M.A.: un taburete, la baquelita negra, el disco y el auricular que salta al sonar */
    if (TP) { const [tx, ty, tz] = tel, rg = o.ring === false ? null : (o.ring ?? t0 + .6), cu = o.descuelga ?? 1e9, sonando = rg != null && t >= rg && t < cu, ph = sonando ? (t - rg) % 3 : 9, rafaga = ph < .4 || (ph > .6 && ph < 1), salto = rafaga ? Math.abs(Math.sin(t * 2 * PI * 24)) * 1.2 * k : 0;
      const pb = PJ(tx, 0, tz), pt = PJ(tx, -(ty - 2 * k), tz), ss = PS(tz) * k; ctx.strokeStyle = 'rgb(110,78,46)'; ctx.lineWidth = Math.max(1, 2.4 * ss); for (const dx of [-9, 9]) { const b2 = PJ(tx + dx * k, 0, tz); ctx.beginPath(); ctx.moveTo(b2[0], b2[1]); ctx.lineTo(pt[0] + dx * .6 * ss, pt[1]); ctx.stroke(); } ctx.fillStyle = 'rgb(140,100,60)'; ctx.fillRect(pt[0] - 14 * ss, pt[1] - 2 * ss, 28 * ss, 4 * ss); void pb;
      const q = PJ(tx, -(ty + salto * .3), tz - 1); ctx.fillStyle = 'rgb(24,22,24)'; ctx.beginPath(); ctx.moveTo(q[0] - 11 * ss, q[1]); ctx.lineTo(q[0] - 8 * ss, q[1] - 9 * ss); ctx.lineTo(q[0] + 8 * ss, q[1] - 9 * ss); ctx.lineTo(q[0] + 11 * ss, q[1]); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgb(220,214,200)'; ctx.beginPath(); ctx.arc(q[0], q[1] - 4.5 * ss, 3.6 * ss, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(24,22,24)'; for (let i = 0; i < 8; i++) { const an = i / 8 * TAU; ctx.beginPath(); ctx.arc(q[0] + Math.cos(an) * 2.5 * ss, q[1] - 4.5 * ss + Math.sin(an) * 2.5 * ss, .55 * ss, 0, TAU); ctx.fill(); }
      if (t < cu) { const h = PJ(tx, -(ty + 10 * k + salto), tz - 1.5); ctx.fillStyle = 'rgb(30,28,30)'; ctx.beginPath(); ctx.roundRect(h[0] - 12 * ss, h[1] - 2.4 * ss, 24 * ss, 4 * ss, 2 * ss); ctx.fill(); for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(h[0] + d * 11 * ss, h[1] + 1.2 * ss, 3.6 * ss, 2.4 * ss, 0, 0, TAU); ctx.fill(); }
        ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(h[0] - 9 * ss, h[1] - 2 * ss, 14 * ss, .8 * ss); if (rafaga) kitSuenaAV(h, 12 * ss, (t * 5) % 1, .75, 3); }
      ctx.strokeStyle = 'rgb(30,28,30)'; ctx.lineWidth = Math.max(1, .6 * ss); ctx.beginPath(); ctx.moveTo(q[0] + 10 * ss, q[1] - 2 * ss); ctx.bezierCurveTo(q[0] + 18 * ss, q[1] + 6 * ss, q[0] + 22 * ss, q[1] - 6 * ss, q[0] + 16 * ss, q[1] - 12 * ss); ctx.stroke(); }
    posMark('clavija', x, 0, z, 120 * k); });
  return R; }

/* ---------- LOS ESPEJOS DE ALMAGRE ----------
   espejosAV(put_, t, x, z, o): un espejo levantado por un vecino (el vecino lo pone la escena). (x, o.y, z): el centro del espejo.
   o.tipo: 'bar' (el del Bar Tequila: grande, marco dorado, con las botellas reflejadas) · 'barberia' (ovalado, cromado, BARBERÍA grabado) ·
   'polvera' (la de Paz: redonda, la tapa abierta con su borla) · 'cuchara' (de Valeria: el reflejo combado) · 'retrovisor' (el del camión:
   negro, con su brazo). o.ang (rad: lo inclinan) · o.brilla (0…1: el reflejo del barrido: el destello y el rayo) · o.hacia: [x, y, z] (adónde
   va el rayo; sin darlo, hacia arriba y delante) · o.k · o.y (por defecto, a la altura de quien lo sujeta: 60 cm; el del bar, 90).
   Devuelve { centro: [x, y, z], ancho, alto } */
const KIT_ESP_AV = { bar: [110, 64], barberia: [44, 58], polvera: [10, 10], cuchara: [6, 8.5], retrovisor: [26, 17] };
function espejosAV(put_, t, x, z, o = {}) { const tipo = o.tipo ?? 'bar', k = o.k ?? 1, [w0, h0] = KIT_ESP_AV[tipo] || KIT_ESP_AV.bar, w = w0 * k, h = h0 * k, y = o.y ?? (tipo === 'bar' ? 90 : 60), ang = o.ang ?? 0, br = clamp(o.brilla ?? 0);
  const R = { centro: [x, y, z], ancho: w, alto: h }; if (z - CAM.z < 15) return R;
  put_(z - .6, () => { const p = PJ(x, -y, z), s = PS(z), W_ = w * s, Hh = h * s; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(ang);
    /* la luna: el cielo de mediodía reflejado, con un brillo; cada uno con su forma */
    const luna = (path, combada = 0) => { ctx.save(); path(); ctx.clip(); const g = ctx.createLinearGradient(0, -Hh / 2, 0, Hh / 2); g.addColorStop(0, 'rgb(170,200,226)'); g.addColorStop(.6, 'rgb(214,226,236)'); g.addColorStop(1, 'rgb(150,160,170)'); ctx.fillStyle = g; ctx.fillRect(-W_, -Hh, 2 * W_, 2 * Hh);
      if (combada) { ctx.fillStyle = 'rgba(90,100,120,.35)'; ctx.beginPath(); ctx.ellipse(0, Hh * .2, W_ * .35, Hh * .2, 0, 0, TAU); ctx.fill(); }
      ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.moveTo(-W_ * .5, -Hh * .5); ctx.lineTo(-W_ * .2, -Hh * .5); ctx.lineTo(-W_ * .55, Hh * .2); ctx.lineTo(-W_ * .7, Hh * .2); ctx.closePath(); ctx.fill(); ctx.restore(); };
    if (tipo === 'bar') { ctx.fillStyle = 'rgb(120,84,36)'; ctx.fillRect(-W_ / 2 - 5 * s, -Hh / 2 - 5 * s, W_ + 10 * s, Hh + 10 * s); const g = ctx.createLinearGradient(-W_ / 2, 0, W_ / 2, 0); g.addColorStop(0, 'rgb(170,128,50)'); g.addColorStop(.5, 'rgb(240,206,120)'); g.addColorStop(1, 'rgb(150,110,40)'); ctx.strokeStyle = g; ctx.lineWidth = 3 * s; ctx.strokeRect(-W_ / 2 - 3 * s, -Hh / 2 - 3 * s, W_ + 6 * s, Hh + 6 * s);
      luna(() => { ctx.beginPath(); ctx.rect(-W_ / 2, -Hh / 2, W_, Hh); });
      ctx.save(); ctx.beginPath(); ctx.rect(-W_ / 2, -Hh / 2, W_, Hh); ctx.clip(); for (let i = 0; i < 12; i++) { const bx = -W_ / 2 + (i + .5) * W_ / 12, bh = (12 + hsh(i, 2) * 10) * s; ctx.fillStyle = ['rgba(60,110,70,.55)', 'rgba(140,70,40,.5)', 'rgba(200,170,90,.5)', 'rgba(70,60,90,.5)'][i % 4]; ctx.fillRect(bx - 2.4 * s, Hh / 2 - bh, 4.8 * s, bh); ctx.fillRect(bx - 1 * s, Hh / 2 - bh - 4 * s, 2 * s, 4 * s); }
      ctx.fillStyle = 'rgba(80,56,30,.5)'; ctx.fillRect(-W_ / 2, Hh / 2 - 3 * s, W_, 3 * s); ctx.restore();
      ctx.fillStyle = 'rgb(240,206,120)'; ctx.font = `${Math.max(4, 6 * s)}px "Playfair Display", serif`; ctx.textAlign = 'center'; ctx.fillText('BAR TEQUILA', 0, -Hh / 2 - 6.5 * s); }
    else if (tipo === 'barberia') { ctx.fillStyle = 'rgb(150,156,168)'; ctx.beginPath(); ctx.ellipse(0, 0, W_ / 2 + 3 * s, Hh / 2 + 3 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(226,230,238)'; ctx.beginPath(); ctx.ellipse(0, 0, W_ / 2 + 1.6 * s, Hh / 2 + 1.6 * s, 0, 0, TAU); ctx.fill();
      luna(() => { ctx.beginPath(); ctx.ellipse(0, 0, W_ / 2, Hh / 2, 0, 0, TAU); });
      ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.font = `${Math.max(4, 4.4 * s)}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.fillText('BARBERÍA', 0, -Hh * .32);
      ctx.fillStyle = 'rgb(200,40,46)'; ctx.fillRect(-1.2 * s, Hh / 2 + 3 * s, 2.4 * s, 8 * s); ctx.fillStyle = '#fff'; for (let i = 0; i < 3; i++) ctx.fillRect(-1.2 * s, Hh / 2 + (4 + i * 2.6) * s, 2.4 * s, 1 * s); }
    else if (tipo === 'polvera') { const r = W_ / 2; ctx.fillStyle = 'rgb(214,150,176)'; ctx.beginPath(); ctx.arc(0, r * 1.15, r * 1.08, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(240,226,220)'; ctx.beginPath(); ctx.arc(0, r * 1.15, r * .82, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,244,240)'; ctx.beginPath(); ctx.arc(-r * .1, r * 1.1, r * .45, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgb(196,140,168)'; ctx.beginPath(); ctx.arc(0, 0, r * 1.12, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(230,196,120)'; ctx.beginPath(); ctx.arc(0, 0, r * 1.02, 0, TAU); ctx.fill(); luna(() => { ctx.beginPath(); ctx.arc(0, 0, r * .92, 0, TAU); }); }
    else if (tipo === 'cuchara') { ctx.fillStyle = 'rgb(176,180,190)'; ctx.beginPath(); ctx.roundRect(-.8 * s, Hh * .4, 1.6 * s, 14 * s, .8 * s); ctx.fill(); ctx.fillStyle = 'rgb(150,154,166)'; ctx.beginPath(); ctx.ellipse(0, 0, W_ / 2 + .6 * s, Hh / 2 + .6 * s, 0, 0, TAU); ctx.fill(); luna(() => { ctx.beginPath(); ctx.ellipse(0, 0, W_ / 2, Hh / 2, 0, 0, TAU); }, 1); }
    else { ctx.fillStyle = 'rgb(40,42,48)'; ctx.fillRect(-1.6 * s, Hh / 2, 3.2 * s, 16 * s); ctx.fillStyle = 'rgb(30,30,34)'; ctx.beginPath(); ctx.roundRect(-W_ / 2 - 2.4 * s, -Hh / 2 - 2.4 * s, W_ + 4.8 * s, Hh + 4.8 * s, 3 * s); ctx.fill(); luna(() => { ctx.beginPath(); ctx.roundRect(-W_ / 2, -Hh / 2, W_, Hh, 2 * s); }); }
    ctx.restore();
    /* el reflejo del barrido: el destello en la luna y el rayo hacia donde lo apuntan */
    if (br > .01) { const c = toPx(p), u = s * U, hz = o.hacia ? toPx(PJ(o.hacia[0], -o.hacia[1], o.hacia[2])) : [c[0] + 140 * u * Math.sin(ang), c[1] - 420 * u], L = Math.hypot(hz[0] - c[0], hz[1] - c[1]), an = Math.atan2(hz[1] - c[1], hz[0] - c[0]);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.translate(c[0], c[1]); ctx.rotate(an); const wr = Math.max(W_, Hh) * U * .5, g = ctx.createLinearGradient(0, 0, L, 0); g.addColorStop(0, `rgba(210,255,226,${.55 * br})`); g.addColorStop(1, 'rgba(210,255,226,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -wr * .5); ctx.lineTo(L, -wr * 1.4); ctx.lineTo(L, wr * 1.4); ctx.lineTo(0, wr * .5); ctx.closePath(); ctx.fill(); ctx.rotate(-an);
      const rr = Math.max(W_, Hh) * U * (.7 + .3 * Math.sin(t * 20)), g2 = ctx.createRadialGradient(0, 0, 0, 0, 0, rr); g2.addColorStop(0, `rgba(255,255,255,${.95 * br})`); g2.addColorStop(.3, `rgba(220,255,234,${.6 * br})`); g2.addColorStop(1, 'rgba(220,255,234,0)'); ctx.fillStyle = g2; ctx.fillRect(-rr, -rr, 2 * rr, 2 * rr);
      ctx.strokeStyle = `rgba(255,255,255,${.85 * br})`; ctx.lineWidth = Math.max(1, rr * .04); for (let i = 0; i < 4; i++) { const a2 = i * PI / 4 + t; ctx.beginPath(); ctx.moveTo(-Math.cos(a2) * rr * 1.3, -Math.sin(a2) * rr * 1.3); ctx.lineTo(Math.cos(a2) * rr * 1.3, Math.sin(a2) * rr * 1.3); ctx.stroke(); }
      ctx.restore(); T0(); } });
  return R; }

/* ---------- LA CARA DE ATRÁS DE MADAME DÚPLEX (BANDEJA 2), la que dice la verdad ----------
   duplexAtrasAV(put_, t, x, z, o): Dúplex dándose la vuelta despacio sobre sus ruedas (o.gira 0…1: de cara a de espaldas; a media vuelta se ve
   su costado, el del cajón del papel) hasta la cara de atrás. Esa cara era fría (ojos de ranura, boca recta): aquí, para el plano corto, se le
   ablanda (o.culpa 0…1; por defecto sube al acabar la vuelta): las ranuras se le caen por los lados, las cejas se le suben en el medio, la boca
   le tiembla, y le corre una lágrima de tóner (o.llora: t0). La etiqueta BANDEJA 2 se escribe nítida encima. o.folio: t0 (por la bandeja de
   salida le sale despacio una hoja con una copia de pato gris: la que hizo) · o.f (su cara de delante mientras gira) · o.k · o.flip · o.a.
   Marca POS.duplex. Devuelve { cabeza: [x, y, z] } */
function kitDuplexAtrasAV(culpa, habla, tiembla, llora) { const key = 'dupA|' + Math.round(culpa * 4) + (habla ? 1 : 0) + (tiembla ? 1 : 0) + llora; let c = PX_CACHE.get(key); if (c) return c;
  const G = ELENCO.duplex.frame({ back: true }), set = (x, y, ch) => { if (G[y] && G[y][x] !== undefined) G[y][x] = ch; }, ey = 13, cu = Math.round(culpa * 4) / 4;
  if (cu > 0) { for (const x of [8, 16]) for (let d = 0; d < 3; d++) set(x + d, ey, 'w'); for (let x = 10; x <= 16; x++) set(x, ey + 5, 'w');
    if (cu < .75) { /* a medias: las ranuras se le caen por fuera y las cejas empiezan a subir */
      for (const [x, L] of [[8, true], [16, false]]) { set(x + 1, ey, 'K'); set(L ? x + 2 : x, ey, 'K'); set(L ? x : x + 2, ey + 1, 'K'); if (cu > .4) { set(L ? x + 2 : x, ey - 3, 'k'); set(x + 1, ey - 2, 'k'); set(L ? x : x + 2, ey - 2, 'k'); } } }
    else { /* la cara de verdad: los ojos se abren, cansados, mirando al suelo; las cejas, arriba por dentro; las mejillas, encendidas */
      for (const [x, L] of [[8, true], [16, false]]) { for (let d = 0; d < 3; d++) { set(x + d, ey - 1, 'K'); set(x + d, ey, 'T'); set(x + d, ey + 1, 'T'); } set(L ? x + 2 : x, ey + 1, 'K'); set(x + 1, ey + 1, 'K'); set(L ? x - 1 : x + 3, ey, 'K');
        const b = L ? [[x - 1, ey - 3], [x, ey - 3], [x + 1, ey - 4], [x + 2, ey - 4]] : [[x, ey - 4], [x + 1, ey - 4], [x + 2, ey - 3], [x + 3, ey - 3]]; for (const [bx, by] of b) set(bx, by, 'k'); }
      set(6, ey + 3, 'E'); set(7, ey + 3, 'E'); set(19, ey + 3, 'E'); set(20, ey + 3, 'E'); }
    const my = ey + 5;
    if (habla) { set(11, my, 'K'); set(15, my, 'K'); for (let x = 12; x <= 14; x++) { set(x, my - (cu >= .75 ? 0 : 0), 'K'); set(x, my + 1, 'r'); set(x, my + 2, 'K'); } set(11, my + 1, 'K'); set(15, my + 1, 'K'); }
    else { const w = tiembla ? 1 : 0; set(11, my + 1, 'K'); set(12, my, 'K'); set(13, my + w, 'K'); set(14, my, 'K'); set(15, my + 1, 'K'); }
    if (llora > 0) for (let i = 0; i < Math.min(6, llora); i++) set(9, ey + 2 + i, i === Math.min(6, llora) - 1 ? 'B' : 'b'); }
  c = kitGridCanvasAV(G, ELENCO.duplex.pal); c.foot = ELENCO.duplex.foot; PX_CACHE.set(key, c); return c; }
function duplexAtrasAV(put_, t, x, z, o = {}) { const k = o.k ?? 1, g = clamp(o.gira ?? 1), E = ELENCO.duplex, cm = E.cell * k, A = o.a ?? 1, R = { cabeza: [x, 80 * k, z] }; if (z - CAM.z < 15) return R;
  const cu = o.culpa != null ? clamp(o.culpa) : sm(clamp((g - .85) / .15)), habla = typeof hablaTP === 'function' && hablaTP('duplex', t), ll = o.llora != null && t >= o.llora ? Math.min(6, 1 + Math.floor((t - o.llora) * 2.2)) : 0;
  put_(z - .3, () => { const cx = Math.cos(g * PI), sx = Math.abs(cx), atras = g > .5, cell = pxCell('duplex', z, k), [fx, fy] = pxFoot(x, 0, z), rueda = Math.sin(g * PI * 6) * .6 * (g > 0 && g < 1 ? 1 : 0);
    pxShadow('duplex', x, z, 0, { w: 30 });
    /* de canto: el costado, con el cajón del papel y la bandeja de salida */
    if (sx < .3) { const wpx = Math.max(cell * 3, (1 - sx / .3) * cell * 10 + sx * cell * 25), hp = 22 * cell, top = fy - 25 * cell; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = A * (1 - sx / .3 * .6);
      ctx.fillStyle = 'rgb(30,24,28)'; ctx.fillRect(fx - wpx / 2 - cell, top - cell, wpx + 2 * cell, hp + 2 * cell); ctx.fillStyle = 'rgb(200,200,196)'; ctx.fillRect(fx - wpx / 2, top, wpx, hp); ctx.fillStyle = 'rgb(160,160,158)'; ctx.fillRect(fx - wpx / 2, top + hp * .7, wpx, hp * .3);
      ctx.fillStyle = 'rgb(110,118,130)'; ctx.fillRect(fx - wpx / 2, top - 3 * cell, wpx, 3 * cell); ctx.fillStyle = 'rgb(36,36,42)'; ctx.fillRect(fx - wpx * .35, top + hp * .78, wpx * .7, cell); ctx.restore(); T0(); }
    else { const c = atras ? kitDuplexAtrasAV(cu, habla && cu > .3, cu > .5 && habla && Math.floor(t * 9) % 2 === 0, ll) : elencoCanvas('duplex', { blink: blinkAt(t, 37), ...(o.f || {}) });
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = A; ctx.translate(Math.round(fx), Math.round(fy)); ctx.rotate(rueda * .01); ctx.scale(sx * (o.flip ? -1 : 1), atras ? 1 - .018 * cu * (.5 + .5 * Math.sin(t * 1.4)) : 1); ctx.drawImage(c, -(c.foot + .5) * cell, -c.height * cell, c.width * cell, c.height * cell);
      /* la etiqueta, nítida: BANDEJA 2 */
      if (atras) { ctx.fillStyle = 'rgb(30,30,36)'; ctx.font = `700 ${Math.max(5, cell * 1.9) | 0}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (o.flip) ctx.scale(-1, 1); ctx.fillText('BANDEJA 2', (13.5 - (c.foot + .5)) * cell * (o.flip ? -1 : 1), (23.5 - c.height) * cell, 12 * cell); if (o.flip) ctx.scale(-1, 1); }
      /* atrás, la luz es más baja: un velo frío que se calienta con la culpa */
      if (atras) { ctx.globalCompositeOperation = 'source-atop'; ctx.globalAlpha = A * .14 * (1 - cu); ctx.fillStyle = 'rgb(40,60,110)'; ctx.fillRect(-(c.foot + .5) * cell, -c.height * cell, c.width * cell, c.height * cell); }
      ctx.restore(); T0();
      if (atras && ll > 0) { const [lx, ly] = [x + (9.5 - (E.foot + .5) + .5) * cm * (o.flip ? -1 : 1) * sx, (32 - (13 + 2 + ll) - .5) * cm], lp = toPx(PJ(lx, -ly, z - 1)), u = PS(z) * U * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(200,236,255,.7)'; ctx.fillRect(lp[0] - .5 * u, lp[1] - .5 * u, Math.max(1, u), Math.max(1, u)); ctx.restore(); T0(); } }
    /* el folio que sale por la bandeja: una copia de pato gris (la que hizo ella) */
    if (o.folio != null && t >= o.folio) { const u = sm(clamp((t - o.folio) / 2.2)), bx = x + (atras ? 1 : -1) * (o.flip ? -1 : 1) * (E.foot + 1.5 - u * 12) * cm * Math.max(.3, sx), by = (32 - 18.5) * cm, p = PJ(bx, -by, z - 2), s = PS(z) * k;
      ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.08 * u); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(-11 * s + 1 * s, -1 * s, 22 * s, 15 * s); ctx.fillStyle = 'rgb(246,246,242)'; ctx.fillRect(-11 * s, -2 * s, 22 * s, 15 * s);
      if (typeof copiaCanvas === 'function') { ctx.imageSmoothingEnabled = false; const cc = copiaCanvas({}, 0); ctx.globalAlpha = .85; ctx.drawImage(cc, -6 * s, 0, 12 * s, 12 * s * cc.height / cc.width); } ctx.restore(); }
    posMark('duplex', x, 0, z, 96 * k); });
  return R; }

/* ---------- PILOTO SALTA AL FAROL, y la tapa de cristal de horno ----------
   pilotoFarolAV(t, x, y, z, o): el farol de latón (farolCV) con Piloto dentro. (x, altura y, z): el centro de su base (o, con o.cuelga, el punto
   del que cuelga). o.salta (0…1: el salto desde la ventanita del horno, o.desde: [x, y, z] su centro; sin darlo, 70 cm a la izquierda y 30 más
   alto; antes de 0 el farol está apagado; a .5 vuela por el aire, estirado, con su estela de chispas azules; en 1 está dentro y el farol prende)
   · o.tapa (0…1: la Tetera le encaja la tapa de cristal de horno en el ojo de buey: baja desde arriba y ¡CLIC!) · o.lluvia (0…1: la lluvia de
   Rejilla: gotas que chisporrotean en el latón y resbalan por el cristal; la llama tiembla pero aguanta) · o.cuelga · o.rot · o.k · o.happy ·
   o.miedo (la llama se encoge y tiembla) · o.entra (t: cuando entra, un soplo de chispas). Devuelve { ventana: [x, y, z], piloto: [x, y, z] } */
function pilotoFarolAV(t, x, y, z, o = {}) { const k = o.k ?? 1, sa = o.salta == null ? 1 : clamp(o.salta), tp = clamp(o.tapa ?? 0), ll = clamp(o.lluvia ?? 0), dent = sa >= 1;
  const de = o.desde || [x - 70 * k, y + 30 * k, z], R = { ventana: [x, y + 8.8 * k, z], piloto: [x, y + 8.8 * k, z] }; if (z - CAM.z < 15) return R;
  const F = typeof farolCV === 'function' ? farolCV(x, y, z, { k, cuelga: o.cuelga, rot: o.rot, llama: dent ? (o.miedo ? .6 + .2 * Math.sin(t * 17) : 1) : 0, happy: o.happy, ojos: true, calor: dent ? .6 : 0, luz: dent ? .8 : 0 }) : null;
  const vx = F ? F.x : x, vy = F ? F.y : y + 8.8 * k; R.ventana = [vx, vy, z]; R.piloto = [vx, vy, z];
  /* el salto: un arco del horno al farol, la llamita estirada y su estela */
  if (sa > 0 && sa < 1) { const u = sa, px = lerp(de[0], vx, u), py = lerp(de[1], vy, u) + Math.sin(u * PI) * 46 * k, pz = lerp(de[2], z, u); R.piloto = [px, py, pz];
    const P = toPx(PJ(px, -py, pz - 2)), s = PS(pz) * U * k, an = Math.atan2(-(vy - de[1] + Math.cos(u * PI) * PI * 46 * k), (vx - de[0]) || 1);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
    for (let i = 1; i < 10; i++) { const v = Math.max(0, u - i * .035), q = toPx(PJ(lerp(de[0], vx, v), -(lerp(de[1], vy, v) + Math.sin(v * PI) * 46 * k), pz - 2)); ctx.fillStyle = `rgba(110,170,255,${.5 * (1 - i / 10)})`; ctx.beginPath(); ctx.arc(q[0] + (hsh(i, 2) - .5) * 4 * s, q[1] + (hsh(i, 3) - .5) * 4 * s, (2.6 - i * .2) * s, 0, TAU); ctx.fill(); }
    ctx.restore(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(P[0], P[1]); ctx.rotate(an + PI / 2); ctx.scale(.85, 1.25); if (typeof patLlamaCV === 'function') patLlamaCV(t, 0, 9 * s, 18 * s, 1, { ojos: true }); ctx.restore(); T0();
    const pl = PJ(px, -py, pz); LGF(pl[0], pl[1], 30 * PS(pz) * k, '120,170,255', .7); LGT(pl[0], pl[1], 120 * PS(pz) * k, '110,150,255', .35); }
  /* al entrar: un soplo de chispas y la luz que prende */
  if (o.salta != null && sa >= 1 && o.entra != null && t - o.entra < .6) { const a = (t - o.entra) / .6, c = toPx(PJ(vx, -vy, z - 3)), s = PS(z) * U * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 10; i++) { const an = i / 10 * TAU + hsh(i, 5); ctx.fillStyle = `rgba(150,200,255,${1 - a})`; ctx.fillRect(c[0] + Math.cos(an) * a * 22 * s, c[1] + Math.sin(an) * a * 22 * s - a * 8 * s, 1.6 * s, 1.6 * s); } ctx.restore(); T0(); }
  /* la tapa de cristal de horno: baja desde arriba y encaja en el ojo de buey */
  if (tp > 0) { const dy = (1 - sm(clamp(tp / .85))) * 30 * k, c = toPx(PJ(vx, -(vy + dy), z - 3)), s = PS(z) * U * k, r = 6.6 * s, clic = tp >= .85 && tp < 1 ? 1 - (tp - .85) / .15 : 0;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(tp * 4); const gr = ctx.createRadialGradient(c[0] - r * .3, c[1] - r * .4, r * .1, c[0], c[1], r); gr.addColorStop(0, 'rgba(255,240,200,.45)'); gr.addColorStop(.7, 'rgba(220,150,64,.38)'); gr.addColorStop(1, 'rgba(150,90,30,.65)');
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(120,86,36)'; ctx.lineWidth = Math.max(1.5, 2.2 * s); ctx.stroke(); ctx.strokeStyle = 'rgb(230,190,100)'; ctx.lineWidth = Math.max(1, .9 * s); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = Math.max(1, .8 * s); ctx.beginPath(); ctx.arc(c[0], c[1], r * .72, PI * 1.08, PI * 1.5); ctx.stroke();
    for (const an of [0, PI / 2, PI, PI * 1.5]) { ctx.fillStyle = 'rgb(120,88,40)'; ctx.beginPath(); ctx.arc(c[0] + Math.cos(an) * r, c[1] + Math.sin(an) * r, .9 * s, 0, TAU); ctx.fill(); }
    if (clic > 0) kitSuenaAV(c, r * 1.3, 1 - clic, .8 * clic, 2); ctx.restore(); T0(); }
  /* la lluvia: gotas que caen, chisporrotean en el latón caliente y resbalan por el cristal */
  if (ll > 0) { const c = toPx(PJ(vx, -vy, z - 3)), s = PS(z) * U * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
    for (let i = 0; i < 18; i++) { const ph = (t * (1.6 + hsh(i, 2)) + hsh(i, 3)) % 1, dx = (hsh(i, 4) - .5) * 30 * s, yy = c[1] - 40 * s + ph * 60 * s; ctx.strokeStyle = `rgba(200,214,236,${.6 * ll})`; ctx.lineWidth = Math.max(1, .5 * s); ctx.beginPath(); ctx.moveTo(c[0] + dx, yy); ctx.lineTo(c[0] + dx - 1 * s, yy + 4 * s); ctx.stroke();
      if (Math.abs(dx) < 8 * s && ph > .55 && ph < .7) { ctx.fillStyle = `rgba(240,246,255,${.7 * ll})`; for (let j = 0; j < 3; j++) ctx.fillRect(c[0] + dx + (j - 1) * 1.6 * s, c[1] - 14 * s - (ph - .55) * 30 * s - j * s, 1 * s, 1 * s); } }
    for (let i = 0; i < 3; i++) { const ph = (t * .4 + i / 3) % 1; ctx.strokeStyle = `rgba(220,232,255,${.5 * ll})`; ctx.lineWidth = Math.max(1, .6 * s); ctx.beginPath(); ctx.moveTo(c[0] + (i - 1) * 2.5 * s, c[1] - 4 * s + ph * 6 * s); ctx.lineTo(c[0] + (i - 1) * 2.5 * s, c[1] - 2 * s + ph * 9 * s); ctx.stroke(); }
    ctx.restore(); T0(); }
  return R; }

/* ---------- EL CORCHO DE A.L.M.A., con LA VOZ en el centro ----------
   corchoVozAV(t, x, y, z, o): el corcho (300 × 190 cm × o.k; (x, y, z): su centro) con los ocho expedientes de siempre (LA ISLA, EL GRAN SECADOR,
   EL TRINEO GLACIAR, PLANTA 99, LA PRESA, LA CELDA 8, EL GRAN SIFÓN, EL ROSCÓN), cada uno con la cara de su villano y su gota de lacre, unidos
   por el hilo rojo de siempre. o.clava (t0: Rosa clava la tarjeta LA VOZ en el centro: tiembla y se queda) · o.hilos (0…1: los hilos nuevos,
   uno detrás de otro, de cada expediente a LA VOZ) · o.resalta (índice 0…7: ese expediente se ilumina, para los insertos de Lina) · o.k.
   Devuelve { centro: [x, y, z], expediente(i) → [x, y, z] } */
const KIT_CORCHO_AV = { W: 300, H: 190, EXP: [['LA ISLA', 'beige', .14, .2], ['EL GRAN SECADOR', 'secamanos', .38, .14], ['EL TRINEO GLACIAR', 'tempano', .62, .16], ['PLANTA 99', 'botones', .86, .22],
  ['LA PRESA', 'gota', .12, .74], ['LA CELDA 8', 'octavo', .36, .82], ['EL GRAN SIFÓN', 'conde', .64, .8], ['EL ROSCÓN', 'rey', .88, .74]] };
function kitCorchoTexAV() { if (KIT_AV.corcho) return KIT_AV.corcho; const C = KIT_CORCHO_AV, T = tex(C.W, C.H, 4), g = T.g, r = mulberry32(88);
  g.fillStyle = 'rgb(176,126,76)'; g.fillRect(0, 0, C.W, C.H); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < .5 ? '120,80,40' : '214,172,120'},${.25 + r() * .3})`; g.fillRect(r() * C.W, r() * C.H, .4 + r() * .8, .4 + r() * .8); }
  g.strokeStyle = 'rgb(110,74,42)'; g.lineWidth = 6; g.strokeRect(3, 3, C.W - 6, C.H - 6); g.strokeStyle = 'rgba(255,220,170,.3)'; g.lineWidth = 1; g.strokeRect(6, 6, C.W - 12, C.H - 12);
  /* los hilos rojos de antes, entre expedientes (la red de siempre) */
  const P = C.EXP.map(e => [e[2] * C.W, e[3] * C.H]); g.strokeStyle = 'rgba(190,30,40,.85)'; g.lineWidth = .7; for (const [a, b] of [[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [0, 4], [3, 7], [1, 5], [2, 6]]) { g.beginPath(); g.moveTo(P[a][0], P[a][1]); g.quadraticCurveTo((P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2 + 6, P[b][0], P[b][1]); g.stroke(); }
  /* los expedientes: la ficha, la cara del villano, el título, la gota de lacre y la chincheta */
  C.EXP.forEach(([tit, id], i) => { const [cx, cy] = P[i], w = 46, h = 34, rot = (hsh(i, 9) - .5) * .12; g.save(); g.translate(cx, cy); g.rotate(rot); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(-w / 2 + 1.2, -h / 2 + 1.6, w, h); g.fillStyle = 'rgb(240,232,210)'; g.fillRect(-w / 2, -h / 2, w, h);
    g.fillStyle = 'rgb(206,190,150)'; g.fillRect(-w / 2, -h / 2, w, 5); g.fillStyle = 'rgb(40,36,40)'; g.font = '700 3.4px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EXPEDIENTE ' + String(i + 1).padStart(3, '0'), 0, -h / 2 + 2.6);
    if (ELENCO[id]) { const c = elencoCanvas(id, {}), sc = Math.min(20 / c.height, 24 / c.width); g.imageSmoothingEnabled = false; g.fillStyle = 'rgb(214,206,190)'; g.fillRect(-w / 2 + 3, -h / 2 + 7, 24, 20); g.drawImage(c, -w / 2 + 3 + (24 - c.width * sc) / 2, -h / 2 + 7 + (20 - c.height * sc) / 2, c.width * sc, c.height * sc); }
    g.fillStyle = 'rgb(30,30,36)'; g.font = '6px "Bebas Neue", sans-serif'; g.textAlign = 'left'; const pal = tit.split(' '); let ly = -h / 2 + 11; let lin = ''; for (const p of pal) { if ((lin + ' ' + p).length > 8 && lin) { g.fillText(lin, -w / 2 + 29, ly); ly += 6; lin = p; } else lin = lin ? lin + ' ' + p : p; } g.fillText(lin, -w / 2 + 29, ly);
    g.fillStyle = 'rgb(60,120,190)'; g.beginPath(); g.moveTo(w / 2 - 6, h / 2 - 9); g.quadraticCurveTo(w / 2 - 3, h / 2 - 5, w / 2 - 6, h / 2 - 3.5); g.quadraticCurveTo(w / 2 - 9, h / 2 - 5, w / 2 - 6, h / 2 - 9); g.fill();
    g.fillStyle = 'rgb(200,30,40)'; g.font = '700 4px "Space Mono", monospace'; g.textAlign = 'center'; g.save(); g.rotate(-.2); g.strokeStyle = 'rgb(200,30,40)'; g.lineWidth = .6; g.strokeRect(-12, h / 2 - 9, 24, 6); g.fillText('CERRADO', 0, h / 2 - 5.8); g.restore();
    g.fillStyle = 'rgb(200,40,40)'; g.beginPath(); g.arc(0, -h / 2 + .5, 1.6, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(-.7, -h / 2 - .4, .7, .7); g.restore(); });
  return KIT_AV.corcho = T; }
function corchoVozAV(t, x, y, z, o = {}) { const C = KIT_CORCHO_AV, k = o.k ?? 1, w = C.W * k, h = C.H * k, T = kitCorchoTexAV(), cl = o.clava, hi = clamp(o.hilos ?? 0);
  const at = (u, v, dz = -.6) => [x - w / 2 + u * w, y + h / 2 - v * h, z + dz], R = { centro: at(.5, .48), expediente: i => at(C.EXP[i][2], C.EXP[i][3]) }; if (z - CAM.z < 30) return R; const s = PS(z) * k;
  /* el marco y el corcho */
  const a = PJ(x - w / 2 - 8 * k, -(y + h / 2 + 8 * k), z + 2), b = PJ(x + w / 2 + 8 * k, -(y - h / 2 - 8 * k), z + 2); ctx.fillStyle = 'rgb(98,66,40)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  const p0 = PJ(...((q => [q[0], -q[1], q[2]])(at(0, 0)))), p1 = PJ(...((q => [q[0], -q[1], q[2]])(at(1, 1)))); ctx.drawImage(T.c, p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]);
  const PP = (u, v) => { const q = at(u, v, -1); return PJ(q[0], -q[1], q[2]); }, cen = PP(.5, .48);
  /* el expediente resaltado (para los insertos) */
  if (o.resalta != null && C.EXP[o.resalta]) { const e = C.EXP[o.resalta], c = PP(e[2], e[3]); LGF(c[0], c[1], 40 * s, '255,236,180', .6); ctx.strokeStyle = 'rgba(255,236,150,.9)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.strokeRect(c[0] - 25 * s, c[1] - 19 * s, 50 * s, 38 * s); }
  /* LA VOZ: la tarjeta que clava Rosa (tiembla al clavarla) */
  const clavada = cl == null ? 1 : t >= cl ? 1 : 0;
  if (clavada) { const e = cl == null ? 9 : t - cl, tb = e < .5 ? Math.sin(e * 50) * (1 - e / .5) * .06 : 0, cw = 52 * s, ch = 34 * s;
    /* los hilos nuevos: de cada expediente a la tarjeta, uno detrás de otro, tensos */
    if (hi > 0) { ctx.lineCap = 'round'; C.EXP.forEach((ex, i) => { const u = clamp(hi * C.EXP.length - i); if (u <= 0) return; const c0 = PP(ex[2], ex[3]), pe = [lerp(c0[0], cen[0], u), lerp(c0[1], cen[1], u)];
      ctx.strokeStyle = 'rgba(120,10,20,.45)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); ctx.moveTo(c0[0] + s, c0[1] + 1.5 * s); ctx.lineTo(pe[0] + s, pe[1] + 1.5 * s); ctx.stroke();
      ctx.strokeStyle = 'rgb(214,30,44)'; ctx.lineWidth = Math.max(1, 1 * s); ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(pe[0], pe[1]); ctx.stroke(); if (u < 1) { ctx.fillStyle = 'rgb(214,30,44)'; ctx.beginPath(); ctx.arc(pe[0], pe[1], 1.6 * s, 0, TAU); ctx.fill(); } }); }
    ctx.save(); ctx.translate(cen[0], cen[1]); ctx.rotate(-.03 + tb); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-cw / 2 + 2 * s, -ch / 2 + 3 * s, cw, ch); ctx.fillStyle = 'rgb(250,244,226)'; ctx.fillRect(-cw / 2, -ch / 2, cw, ch);
    ctx.strokeStyle = 'rgba(200,60,70,.35)'; ctx.lineWidth = Math.max(.5, .4 * s); for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-cw / 2, -ch / 2 + i * ch / 5); ctx.lineTo(cw / 2, -ch / 2 + i * ch / 5); ctx.stroke(); }
    ctx.fillStyle = 'rgb(190,24,36)'; ctx.font = `700 ${Math.max(6, 15 * s) | 0}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('LA VOZ', 0, -ch * .06);
    ctx.strokeStyle = 'rgb(190,24,36)'; ctx.lineWidth = Math.max(1, .9 * s); ctx.beginPath(); ctx.moveTo(-cw * .3, ch * .22); ctx.quadraticCurveTo(0, ch * .3, cw * .3, ch * .2); ctx.stroke();
    { const bx = cw * .34, by = -ch * .26, sb = s * .5; ctx.fillStyle = 'rgb(60,60,70)'; ctx.beginPath(); ctx.moveTo(bx - 3 * sb, by - 2 * sb); ctx.lineTo(bx + 4 * sb, by - 6 * sb); ctx.lineTo(bx + 4 * sb, by + 6 * sb); ctx.lineTo(bx - 3 * sb, by + 2 * sb); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = 'rgb(30,30,34)'; ctx.beginPath(); ctx.arc(0, -ch / 2 + 2 * s, 2.6 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-1 * s, -ch / 2 + 1 * s, 1 * s, 1 * s); ctx.restore();
    if (cl != null && e < .4 && typeof onoDN === 'function') onoDN('¡TOC!', t, cl, R.centro[0] + 30 * k, R.centro[1] + 26 * k, z - 2, { col: '#ffe6c0', k: 1, dur: .5 }); }
  return R; }

/* =========================== LA CARGA =========================== */
LOAD_AV.push(['Arrugando la Copia 3…', () => { kitPliegosAV(); kitC3HojaAV('ramiro', { spy: true, feet: true, angry: true }); kitC3HojaAV('ramiro', { spy: true, feet: true, angry: true, step: 1 }); kitGrisLienzoAV('ramiroKF', { p: 'guard', coat: 1, hat: 1, eye: 'f' }); }],
  ['Imprimiendo un cuec…', () => { kitCuecTexAV('CUEC.', true); kitCuecTexAV('CUEC', false); }],
  ['Rebobinando un recuerdo que no es suyo…', () => { kitRecFondoAV(); kitRecCintaAV(); kitRecVelosAV(); for (const boca of [false, true]) kitSepiaAV(kitLeonAV({ boca }));
    for (const blink of [false, true]) { kitSepiaAV(elencoCanvas('ramiro', { spy: true, feet: true, blink })); for (const mouthO of [false, true]) kitSepiaAV(elencoCanvas('severino', { lantern: true, blink, mouthO })); }
    if (typeof copiaCanvas === 'function') kitSepiaAV(copiaCanvas({}, 0), true); kitRecCuadroAV(0, 0, {}); }],
  ['Ardiendo por las dobleces (sin un ruido)…', () => { const c = kitC3HojaAV('ramiro', { spy: true, feet: true, angry: true }); for (let i = 1; i <= 40; i++) kitC3ArdeAV(c, i / 40); }],
  ['Clavando LA VOZ en el corcho…', () => { kitCorchoTexAV(); }],
  ['Sentando a Titular y Portada…', () => { for (const id of ['titular', 'portada']) for (const talk of [false, true]) for (const blink of [false, true]) elencoCanvas(id, { talk, blink }); }],
  ['Pintando la letra pequeña…', () => { kitCamTexAV(); kitPuertaFondoAV(); kitTapaTexAV(); }]);
