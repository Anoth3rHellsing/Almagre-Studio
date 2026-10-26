/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LOS EXPEDIENTES DEL PRIMER AÑO
   Antes de todo: antes del Doctor Beige, del Barón, de Rejilla y de A.L.M.A. Ramiro es el pato del estanque del parque.
   A.G.U.A. (Agencia Gubernamental de Urgencias Acuáticas) lleva un año sin un solo caso y Rosa teme que la cierren.
   (En «Agua pasada» se sabrá por qué. Aquí solo hay una pista: un sello con una gota.)
     001 · EL RECLUTA           una botella en el estanque; el cuartel; la gabardina y la fedora; las gotas de prueba de la Tetera
     002 · LA FUENTE QUE LLORA  la fuente de la Plaza Mayor se desborda y de ella saltan gotas; la llave de paso, abierta del todo
     003 · LOS PATITOS          tres patitos escapados: en Molienda, en la playa y en la Ribera; vuelven al estanque detrás de él
     004 · GOTERAS EN MOLIENDA  a Valeria le llueve dentro del café; desde entonces, café gratis (cura)
     005 · LA CRECIDA           al atardecer el río sube y trae un Gotón; luego, en el cuartel, el final del año
   Además: seis recortes del «Eco de Almagre» repartidos por las zonas (el premio: el periódico con dos agujeros),
   las migas de pan explosivas de la Tetera (I) y las goteras sueltas que caen de vez en cuando por las calles.
   ===================================================================== */
const CASOS = [
  { id: '001', titulo: 'EL RECLUTA', lugar: 'EL PARQUE DEL INVERNADERO', resumen: 'Una botella flota en el estanque, con un mensaje para un pato.' },
  { id: '002', titulo: 'LA FUENTE QUE LLORA', lugar: 'LA PLAZA MAYOR', resumen: 'La fuente de la plaza lleva tres días desbordándose.' },
  { id: '003', titulo: 'LOS PATITOS', lugar: 'TODO ALMAGRE', resumen: 'Tres patitos se han escapado del estanque.' },
  { id: '004', titulo: 'GOTERAS EN MOLIENDA', lugar: 'MOLIENDA RESERVA', resumen: 'A Valeria le llueve dentro del café.' },
  { id: '005', titulo: 'LA CRECIDA', lugar: 'LA RIBERA', resumen: 'Al atardecer el río sube. Y algo sube con él.' },
];
/* los recortes del «Eco de Almagre»: [zona, x, z, titular] */
const RECORTES = [
  ['ribera', 1450, 820, 'EL MOLINO DE LA RIBERA CUMPLE CIEN AÑOS Y SIGUE MOLIENDO.'],
  ['plaza', -2400, 520, 'EL RELOJ DEL AYUNTAMIENTO, OTRA VEZ EN HORA.'],
  ['calle', 6300, 600, 'UN COCINERO DE BRASA Y BRUMA LLEGA TARDE POR TERCERA VEZ ESTA SEMANA.'],
  ['parque', 8000, 500, 'EL INVERNADERO DE CRISTAL Y HIERRO ABRE OTRA VEZ SUS PUERTAS.'],
  ['playa', -2200, 700, 'EL CHIRINGUITO "LA OLA" BUSCA CAMARERO. RAZÓN: EN LA BARRA.'],
  ['reserva', 230, 1180, 'HORTENSIA VERDEJO: "LAS PLANTAS TAMBIÉN TIENEN PRISA".'],
];
/* los patitos: [zona, x, y, z] */
const PATITOS = [['molienda', -150, 105, 700], ['playa', 1750, 0, 980], ['ribera', -1950, 0, 900]];
const PROGRESO0 = () => ({ casos: { '001': 'abierto', '002': 'bloqueado', '003': 'bloqueado', '004': 'bloqueado', '005': 'bloqueado' }, f: { recortes: [], patitos: [], migas: 0 } });
let PRG = PROGRESO0();
const caso = id => PRG.casos[id];
function abreCaso(id) { if (PRG.casos[id] === 'bloqueado') { PRG.casos[id] = 'abierto'; } }
function cierraCaso(id) { if (PRG.casos[id] === 'cerrado') return; PRG.casos[id] = 'cerrado'; sfxSello(); G.sello = { id, t0: G.rt }; guarda();
  if (['002', '003', '004'].every(k => PRG.casos[k] === 'cerrado')) abreCaso('005'); }
/* el objetivo de ahora (abajo en la pantalla) */
function objetivo() {
  const F = PRG.f, c = PRG.casos;
  if (c['001'] !== 'cerrado') {
    if (!F.botella) return ['001', 'LEE LA BOTELLA QUE FLOTA EN LA ORILLA DEL ESTANQUE'];
    if (!F.rosa1) return ['001', 'BUCEA EN EL ESTANQUE: JUNTO A LA ORILLA, DONDE FLOTABA LA BOTELLA'];
    if (!F.coat) return ['001', 'HABLA CON LA TETERA, EN SU LABORATORIO'];
    return ['001', 'SUPERA EL ENTRENAMIENTO DE LA TETERA'];
  }
  if (c['005'] === 'abierto') { if (!F.crecida) return ['005', 'VE A LA RIBERA AL ATARDECER: EL RÍO SUBE']; return ['005', 'VUELVE AL CUARTEL: ROSA TE ESPERA']; }
  const o = [];
  if (c['002'] === 'abierto') o.push(['002', !F.severino ? 'HABLA CON SEVERINO, JUNTO A LA FUENTE DE LA PLAZA' : !F.fuenteGotas ? 'DETÉN A LAS GOTAS DE LA FUENTE' : 'CIERRA LA LLAVE DE PASO DE LA FUENTE']);
  if (c['003'] === 'abierto') { const n = F.patitos.length; o.push(['003', n < 3 ? `BUSCA A LOS PATITOS (${n}/3): MOLIENDA, LA PLAYA, LA RIBERA` : 'LLEVA A LOS PATITOS AL ESTANQUE DEL PARQUE']); }
  if (c['004'] === 'abierto') o.push(['004', !F.goteras ? 'CRUZA A MOLIENDA (CALLE ALMAGRE) Y HABLA CON VALERIA' : 'HABLA CON VALERIA']);
  /* primero el expediente de la zona en la que está (y, si no, van turnándose cada 6 s) */
  const aqui = { plaza: '002', molienda: '004', calle: '004' }[G.zona], pref = o.find(x => x[0] === aqui) || (o.length && o.find(x => x[0] === '003' && PATITOS.some(P => P[0] === G.zona)));
  if (pref) return pref;
  if (o.length) return o[Math.floor(G.rt / 6) % o.length];
  if (!F.final) return ['', 'VUELVE AL CUARTEL'];
  return ['', `ALMAGRE ES TUYA · RECORTES ${F.recortes.length}/6`];
}
/* ---------- los vecinos y las cosas de cada zona ----------
   cada cosa: { x, z, y, rz, label, accion(), actor? (para dibujarla), who? (un vecino) } */
function npc(id, x, z, f = {}, o = {}) {
  return { x, z, y: o.y || 0, who: id, label: o.label || `HABLAR CON ${ELENCO[id].nombre.split(' ')[0].toUpperCase()}`, rz: o.rz, accion: o.accion,
    actor: { z, draw: () => { const R = G.R, ff = { blink: blinkAt(G.t, x * .01 + z), ...f }; pxShadow(id, x, z, o.y || 0); pxDraw(id, ff, x, o.y || 0, z, { flip: o.flip ?? (R.x < x) }); } } };
}
function cosaBrillo(x, y, z, col = '255,240,180') { const p = PJ(x, -y, z), s = PS(z), k = .6 + .4 * Math.sin(G.t * 5 + x); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = 26 * s * k, gr = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); gr.addColorStop(0, `rgba(${col},.85)`); gr.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = gr; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r);
  ctx.strokeStyle = `rgba(${col},${.8 * k})`; ctx.lineWidth = Math.max(1, 2 * s); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + G.t * 2; ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(a) * r * .4, p[1] + Math.sin(a) * r * .4); ctx.lineTo(p[0] + Math.cos(a) * r * 1.1, p[1] + Math.sin(a) * r * 1.1); ctx.stroke(); } ctx.restore(); }
/* un recorte de periódico en el suelo, una botella que flota, un patito */
function recorteDraw(x, z) { const P = poly3([[x - 16, -.5, z - 10], [x + 18, -.5, z - 8], [x + 14, -.5, z + 12], [x - 18, -.5, z + 10]]); if (P) { ctx.fillStyle = 'rgb(236,230,212)'; ctx.fill(P); ctx.strokeStyle = 'rgba(80,70,60,.6)'; ctx.lineWidth = 1; ctx.stroke(P); } cosaBrillo(x, 6, z); }
function botellaDraw(x, z) { const b = Math.sin(G.t * 2) * 3, p = PJ(x, -6 + b, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.5 + Math.sin(G.t * 1.3) * .1); ctx.fillStyle = 'rgba(120,180,140,.85)'; ctx.fillRect(-14 * s, -5 * s, 24 * s, 10 * s); ctx.fillRect(10 * s, -2.5 * s, 8 * s, 5 * s); ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(-9 * s, -3 * s, 14 * s, 6 * s); ctx.fillStyle = 'rgb(150,100,60)'; ctx.fillRect(17 * s, -2.5 * s, 4 * s, 5 * s); ctx.restore(); cosaBrillo(x, 8, z, '200,240,255'); }
function patitoDraw(x, y, z, f = {}) { const c = patitoCanvas({ p: Math.floor(G.t * 4 + x) % 7 === 0 ? 'walk1' : 'stand', blink: blinkAt(G.t, x), ...f }); sombraPx(x, z, y, 8, KFS.KID); spritePose(c, x, y, z, { k: KFS.KID, foot: KFS.FOOT, flip: G.R.x < x }); }
function cosasZona() {
  const L = [], F = PRG.f, c = PRG.casos, z = G.zona;
  /* los recortes */
  RECORTES.forEach(([zz, x, zr, txt_], i) => { if (zz !== z || F.recortes.includes(i)) return;
    L.push({ x, z: zr, label: 'LEER EL RECORTE', actor: { z: zr + 5, draw: () => recorteDraw(x, zr) }, accion: () => { F.recortes.push(i); sfxCoge(); guarda();
      decir([['narr', `UN RECORTE DEL "ECO DE ALMAGRE": ${txt_}`], ['narr', `RECORTES: ${F.recortes.length} DE 6.${F.recortes.length === 6 ? ' LA TETERA QUERRÁ VERLOS.' : ''}`]]); } }); });
  /* los patitos escondidos */
  if (c['003'] === 'abierto') PATITOS.forEach(([zz, x, y, zp], i) => { if (zz !== z || F.patitos.includes(i)) return;
    L.push({ x, z: zp, y, rz: y ? 140 : 60, label: 'RECOGER AL PATITO', actor: { z: zp, draw: () => patitoDraw(x, y, zp) }, accion: () => { F.patitos.push(i); sfxCoge(); guarda(); trailReset();
      decir([['patito', '¡Pío!', { quack: true }], ['ramiro', 'Cuac.'], ['narr', `PATITOS: ${F.patitos.length} DE 3. TE SIGUEN A TODAS PARTES.`]]); } }); });
  if (z === 'parque') {
    if (!F.botella) L.push({ x: 3300, z: 640, label: 'SACAR LA BOTELLA DEL AGUA', actor: { z: 820, draw: () => botellaDraw(3300, 820) }, accion: () => { F.botella = true; sfxCoge(); guarda();
      decir([['narr', 'UNA BOTELLA CON UN MENSAJE: "AL FONDO DEL ESTANQUE. AHORA. TRAIGA SU PLUMÓN. - R.M."'], ['ramiro', 'Cuac.'], ['narr', 'DONDE FLOTABA LA BOTELLA, EL AGUA HACE UN REMOLINO. (E: BUCEAR)']]); } });
    else L.push({ x: 3420, z: 640, label: F.rosa1 ? 'BAJAR AL CUARTEL DE A.G.U.A.' : 'BUCEAR EN EL ESTANQUE', actor: { z: 820, draw: () => remolinoAgua(3420, 830) }, accion: () => { sfxZambullida(); cambiaZona('cuartel', -420, 640); } });
    if (c['003'] === 'abierto' && F.patitos.length === 3) L.push({ x: 3000, z: 640, label: 'DEJAR A LOS PATITOS EN EL AGUA', actor: { z: 660, draw: () => cosaBrillo(3000, 6, 700, '200,240,255') }, accion: () => {
      PRG.f.casoPatitos = 'cerrado'; G.siguen = 0; decir([['patito', '¡Pío! ¡Pío! ¡Pío!', { quack: true }], ['ramiro', 'Cuac.', { quack: true }], ['narr', 'LOS TRES PATITOS NADAN OTRA VEZ EN SU ESTANQUE.']], () => cierraCaso('003')); } });
    L.push({ x: 6600, z: 450, label: 'ENTRAR EN EL INVERNADERO', rz: 40, actor: null, accion: () => { sfxPuerta(); cambiaZona('reserva', 0, 340); } });
    if (G.hora < 12) L.push(npc('teo', 2200, 600, { clogs: true, top: 'cuaderno', cup: true }, { accion: () => decir(c['001'] === 'cerrado' ? [['teo', '¡Buenos días, Ramiro! ...¿Gabardina? ¿Y ese sombrero?', { happy: true }], ['ramiro', 'Cuac.'], ['teo', '¡Te queda genial! ¡Me voy, que llego tarde a la cocina!', { wide: true }]]
      : [['teo', '¡Buenos días, Ramiro! ¡Buenos días, patitos!', { happy: true }], ['ramiro', 'Cuac.'], ['teo', '...Lo mismo digo.', { tired: true }]]) }));
    L.push(npc('anselmo', 5200, 470, {}, { accion: () => decir([['anselmo', 'Paseo por aquí todas las mañanas desde hace cuarenta años.'], ['anselmo', 'Nunca había visto a un pato con sombrero. Será la moda.']]) }));
  }
  if (z === 'cuartel') {
    L.push({ x: -440, z: 600, label: 'SUBIR AL ESTANQUE', rz: 80, actor: null, accion: () => { sfxZambullida(); cambiaZona('parque', 3420, 560); } });
    L.push(npc('rosa', -150, 760, {}, { flip: false, rz: 120, accion: hablaRosa }));
    L.push(npc('tetera', 470, 744, {}, { flip: true, rz: 170, accion: hablaTetera }));   // detrás de la mesa del laboratorio: se le habla desde delante
  }
  if (z === 'plaza') {
    L.push(npc('severino', 260, 720, {}, { accion: hablaSeverino }));
    if (c['002'] === 'abierto' && F.fuenteGotas && !F.llave) L.push({ x: -40, z: 640, label: 'CERRAR LA LLAVE DE PASO', actor: { z: 640, draw: () => cosaBrillo(-40, 20, 640) }, accion: () => { F.llave = true; sfxCoge(); G.zonaOpt.plaza = {};
      decir([['narr', 'UNA LLAVE DE PASO DE LATÓN, ABIERTA DEL TODO. ALGUIEN LA ABRIÓ A PROPÓSITO.'], ['narr', 'EN LA LLAVE HAY UNA ARANDELA CON UNA GOTA GRABADA. LA GUARDAS EN EL EXPEDIENTE.'], ['ramiro', 'Cuac.', { angry: true }], ['severino', 'Doy fe: la fuente ha dejado de llorar.']], () => { F.pistaArandela = true; cierraCaso('002'); }); } });
    L.push(npc('ines', -2200, 600, {}, { accion: () => decir([['ines', 'Abro la floristería a las nueve. Las flores de la fuente están empapadas...'], ['ines', 'Si ves a Fermín, dile que hoy no hay sustos.']]) }));
    L.push(npc('fermin', 2700, 560, { sweat: true }, { accion: () => decir([['fermin', '¡AY! ...Ah. Un pato.', { wide: true, mouthO: true }], ['fermin', 'Perdone. Me asusto de todo. Hasta de la fuente.']]) }));
  }
  if (z === 'calle') {
    L.push({ x: CA.END - 230, z: 640, label: 'CRUZAR A MOLIENDA', rz: 50, actor: null, accion: () => { sfxPuerta(); cambiaZona('molienda', -480, 540); } });
    L.push(npc('ivan', 6000, 600, {}, { accion: () => decir([['ivan', 'Iván Salcedo, repartidor de leche. ¿Un pato con gabardina?'], ['ivan', 'Llevo veinte años repartiendo. Ya lo he visto todo. ...Bueno, casi todo.']]) }));
    L.push(npc('lucia', 7700, 610, {}, { accion: () => decir(c['004'] === 'abierto' && !PRG.f.goteras ? [['lucia', '¿Vas a Molienda? Hoy el café sabe a gotera.'], ['lucia', 'Valeria está que trina. Cruza la calle, está justo enfrente.']] : [['lucia', 'Llego tarde a clase. Como siempre.']]) }));
  }
  if (z === 'molienda') {
    L.push(npc('valeria', VALC.x, VALC.z, { happy: !!F.goteras }, { y: VALC.y, rz: 200, flip: true, accion: hablaValeria }));
  }
  if (z === 'playa') {
    L.push(npc('nora', -700, 760, {}, { accion: () => decir([['nora', 'Hoy no hay clase: ¡día de playa!'], ['nora', 'Mis alumnos dicen que vieron un patito en un castillo de arena. Hacia el faro.']]) }));
  }
  if (z === 'ribera') {
    L.push(npc('mateo', 1100, 880, {}, { accion: () => decir(c['005'] === 'abierto' && !F.crecida ? [['mateo', 'El río viene crecido. Y hace un ruido raro... como si se riera.']] : [['mateo', 'Vengo a pescar los domingos. Aquí no pica nada, pero se está muy bien.']]) }));
  }
  if (z === 'reserva') {
    L.push(npc('hortensia', 560, 660, {}, { accion: () => decir([['hortensia', 'Hortensia Verdejo. Cuido de cada hoja de este invernadero.'], ['hortensia', 'Las plantas también tienen prisa. Pero la disimulan mejor que nosotros.']]) }));
    L.push(npc('aguada', -260, 1100, {}, { accion: () => decir([['aguada', 'Hola. Soy Aguada.'], ['aguada', '¿Sabías que todo este invernadero está hecho con código? Se pinta una vez y se ordena por profundidad.'], ['ramiro', 'Cuac.'], ['aguada', 'Exacto.']]) }));
  }
  return L;
}
function remolinoAgua(x, z) { const s = PS(z); ctx.save(); ctx.strokeStyle = 'rgba(230,246,255,.7)'; ctx.lineWidth = Math.max(1, 2 * s); for (let k = 0; k < 3; k++) { const a0 = G.t * 3 + k * 2.1, c = PJ(x, -6, z); ctx.beginPath(); ctx.ellipse(c[0], c[1], (40 + k * 18) * s, (10 + k * 4) * s, 0, a0, a0 + 2.4); ctx.stroke(); } ctx.restore(); cosaBrillo(x, 8, z, '200,240,255'); }
/* ---------- las conversaciones que hacen avanzar los expedientes ---------- */
function hablaRosa() {
  const F = PRG.f, c = PRG.casos;
  if (!F.rosa1) return;   // la primera vez habla sola al llegar (ver alEntrar)
  if (c['005'] === 'abierto' && F.crecida && !F.final) return finalDelAno();
  if (c['005'] === 'abierto') return decir([['rosa', 'Llueve río arriba, Lagos. La Ribera se inunda al atardecer.'], ['rosa', 'Y dicen que el agua se ríe. Vaya a ver.']], () => { G.hora = 19.4; });
  if (!F.coat) return decir([['rosa', 'La Tetera le dará el equipo. A la derecha.']]);
  if (c['001'] !== 'cerrado') return decir([['rosa', 'Primero, el entrenamiento.']]);
  if (F.final) return decir([['rosa', 'Lagos.'], ['ramiro', 'Lagos. Ramiro Lagos.'], ['rosa', '...Ya lo sé.']]);
  const n = ['002', '003', '004'].filter(k => c[k] === 'cerrado').length;
  return decir([['rosa', n ? `${n} expediente${n > 1 ? 's' : ''} cerrado${n > 1 ? 's' : ''}. Siga así y no nos cierran.` : 'Tiene tres expedientes abiertos. Mírelos en el archivo (TAB).'], ['rosa', 'De día estoy en la cocina de Brasa y Bruma. Pero el teléfono rojo lo oigo desde allí.']]);
}
function hablaTetera() {
  const F = PRG.f, c = PRG.casos;
  if (!F.rosa1) return;
  if (!F.coat) return decir([['tetera', '¡Un pato! Qué ilusión, cielo.', { happy: true }], ['tetera', 'Tome: gabardina beige y fedora. El uniforme de la casa.'], ['narr', 'GABARDINA Y FEDORA. YA ERES UN AGENTE DE A.G.U.A.'],
    ['tetera', 'Y ahora, a entrenar. Mis gotas de prueba no muerden... mucho.']], () => { F.coat = true; G.R.coat = 'beige'; sfxCoge(); guarda(); empiezaEncuentro('entreno'); });
  if (c['001'] !== 'cerrado') return decir([['tetera', '¡Vamos, cielo! Tres seguidos y el gancho las sube.']]);
  if (F.recortes.length === 6 && !F.periodico) return decir([['tetera', '¡Seis recortes del Eco! Los he pegado en un periódico.'], ['tetera', 'Y le he hecho dos agujeros para los ojos. Escóndase detrás (N) y no le verán.'], ['narr', 'EL PERIÓDICO CON DOS AGUJEROS. N: ESCONDERSE.']], () => { F.periodico = true; sfxCoge(); guarda(); });
  if (c['002'] === 'cerrado' && !F.migasOK) return decir([['tetera', '¿Una arandela con una gota grabada? Qué cosa más rara.'], ['tetera', 'Tome: migas de pan explosivas. Lánceselas a las gotas (I). Y no se las coma.'], ['ramiro', 'Cuac.'], ['tetera', '...Se ha comido una, ¿verdad?']], () => { F.migasOK = true; F.migas = 5; sfxCoge(); guarda(); });
  const lines = [];
  if (F.migasOK && F.migas < 5) { F.migas = 5; lines.push(['tetera', 'Le relleno las migas, cielo. Cinco.']); }
  if (G.R.hp < RAM.HP) { G.R.hp = RAM.HP; lines.push(['tetera', 'Y un té con miel. Como nuevo.']); }
  if (!lines.length) lines.push(['tetera', F.recortes.length < 6 ? `Si encuentra recortes del Eco de Almagre, tráigamelos. Lleva ${F.recortes.length} de 6.` : 'Todo en orden, cielo.']);
  decir(lines, guarda);
}
function hablaSeverino() {
  const F = PRG.f, c = PRG.casos;
  if (c['002'] === 'abierto' && !F.severino) return decir([['severino', 'Severino Mansilla, notario. Doy fe: la fuente lleva tres días llorando.'], ['severino', 'Y anoche... la fuente me guiñó un ojo.', { wide: true }], ['ramiro', 'Cuac.'], ['narr', '¡DEL PILÓN SALTAN GOTAS CON CARA!']],
    () => { F.severino = true; empiezaEncuentro('fuente'); });
  if (c['002'] === 'abierto' && F.fuenteGotas && !F.llave) return decir([['severino', 'La llave de paso está delante del pilón. Doy fe.']]);
  if (c['002'] === 'cerrado') return decir([['severino', 'Doy fe de que es usted un pato muy eficaz.']]);
  return decir([['severino', 'Severino Mansilla, notario. Doy fe de casi todo.']]);
}
function hablaValeria() {
  const F = PRG.f, c = PRG.casos;
  if (c['004'] === 'abierto' && !F.goteras) return decir([['valeria', '¡Ramiro! Del techo caen gotas... y las gotas tienen cara.', { wide: true }], ['valeria', 'Me están espantando a la clientela.'], ['narr', '¡LAS GOTERAS SE DESCUELGAN DEL TECHO!']], () => empiezaEncuentro('goteras'));
  if (c['004'] === 'abierto' && F.goteras) return decir([['valeria', '¡Se acabó la lluvia! Gracias, Ramiro.', { happy: true }], ['valeria', 'Invita la casa: un café cuando quieras. Con espuma en forma de pato.'], ['narr', 'CAFÉ GRATIS EN MOLIENDA: HABLA CON VALERIA PARA RECUPERAR LA VIDA.']], () => { F.cafeOK = true; cierraCaso('004'); });
  if (F.cafeOK) { G.R.hp = RAM.HP; return decir([['valeria', 'Un café con espuma de pato. Invita la casa.', { happy: true }], ['narr', 'TE SIENTA DE MARAVILLA. VIDA AL MÁXIMO.']]); }
  return decir([['valeria', 'Bienvenido a Molienda. ¿Qué te pongo? ...¿Migas?', { happy: true }]]);
}
/* ---------- al entrar en una zona ---------- */
function alEntrar(z) {
  const F = PRG.f, c = PRG.casos;
  if (z === 'cuartel' && !F.rosa1) { G.pantalla = 'logo';
    decir([['rosa', 'Llega tarde.'], ['ramiro', 'Cuac.'], ['rosa', 'Rosa Mijares. De día, segunda de cocina en Brasa y Bruma. De noche, esto.'],
      ['rosa', 'A.G.U.A.: Agencia Gubernamental de Urgencias Acuáticas. Llevamos un año sin un solo caso.'], ['rosa', 'Si este año tampoco hay casos, nos cierran.'],
      ['rosa', 'Necesito a alguien que conozca el agua de Almagre. ¿Nombre?'], ['ramiro', 'Lagos. Ramiro Lagos.'], ['rosa', '...Con el apellido bastaba.'], ['rosa', 'La Tetera le dará el equipo. A la derecha, en el laboratorio.']], () => { F.rosa1 = true; guarda(); }); }
  if (z === 'plaza' && c['002'] === 'abierto' && !F.llave) G.zonaOpt.plaza = { wet: 1 };
  if (z === 'ribera' && c['005'] === 'abierto' && !F.crecida && G.hora >= 19) { G.zonaOpt.ribera = { storm: .55, rain: .5, flood: .25, debris: true };
    decir([['narr', 'EL RÍO HA SUBIDO HASTA EL PRADO. ENTRE LAS OLAS, ALGO SE RÍE.'], ['ramiro', 'Cuac.', { angry: true }]], () => empiezaEncuentro('crecida')); }
}
/* el final del año, en el cuartel */
function finalDelAno() {
  decir([['rosa', 'Cinco expedientes en un año, Lagos. La agencia sigue abierta.'], ['tetera', '¡Hay que celebrarlo, cielo! Hay tarta.', { happy: true }], ['rosa', 'Buen trabajo, agente...'], ['ramiro', 'Lagos. Ramiro Lagos.'], ['rosa', '...Ya lo sé. Trabaja aquí.'],
    ['narr', 'ESA NOCHE LLEGA UNA CARTA PARA ROSA. UN SOBRE GRIS CON UN SELLO ROJO: "PRESUPUESTO EN REVISIÓN".'], ['narr', 'Y EN EL REVÉS DEL SOBRE, OTRO SELLO, MÁS PEQUEÑO: UNA GOTA.'], ['narr', 'ROSA LEE LA CARTA. LA GUARDA EN EL CAJÓN. CIERRA EL CAJÓN.']],
    () => { PRG.f.final = true; cierraCaso('005'); G.creditos = { t0: G.rt }; guarda(); });
}
/* ---------- los encuentros: oleadas de gotas que caen del techo, saltan de la fuente o suben del río ---------- */
const ENCUENTROS = {
  entreno: { zona: 'cuartel', olas: [[GK.n, GK.n], [GK.n, GK.n, GK.s, GK.s]], de: 'tanque', titulo: ['ENTRENAMIENTO', 'J: GOLPE · K: SALTO · L: GIRO'],
    fin: () => decir([['tetera', '¡Bravo, cielo!', { happy: true }], ['rosa', 'No está mal. Tiene tres expedientes en el archivo (TAB).'], ['rosa', 'La fuente de la plaza, unos patitos perdidos y unas goteras en Molienda.'], ['ramiro', 'Cuac.']],
      () => { cierraCaso('001'); ['002', '003', '004'].forEach(abreCaso); G.hora = 10.5; G.pantalla = pantallaExpedientes; guarda(); }) },
  fuente: { zona: 'plaza', olas: [[GK.n, GK.n, GK.n], [GK.n, GK.n, GK.s, GK.s, GK.n]], de: 'fuente', titulo: ['LA FUENTE', '¡PELEA!'],
    fin: () => { PRG.f.fuenteGotas = true; guarda(); decir([['severino', 'Doy fe: se han ido. Pero la fuente sigue llorando.'], ['narr', 'LA LLAVE DE PASO ESTÁ DELANTE DEL PILÓN.']]); } },
  goteras: { zona: 'molienda', olas: [[GK.n, GK.n, GK.s], [GK.n, GK.n, GK.g]], de: 'techo', titulo: ['GOTERAS', '¡PELEA!'],
    fin: () => { PRG.f.goteras = true; guarda(); decir([['valeria', '¡Ya no llueve!', { happy: true }], ['narr', 'HABLA CON VALERIA.']]); } },
  crecida: { zona: 'ribera', olas: [[GK.n, GK.n, GK.n, GK.n], [GK.n, GK.s, GK.s, GK.g], [GK.g, GK.n, GK.n, GK.g]], de: 'rio', titulo: ['LA CRECIDA', '¡PELEA!'],
    fin: () => { PRG.f.crecida = true; G.zonaOpt.ribera = { mud: .6 }; G.hora = 20.4; guarda(); decir([['narr', 'EL RÍO SE CALMA Y VUELVE A SU CAUCE. EN EL BARRO HAY UNA ARANDELA DE LATÓN CON UNA GOTA GRABADA.'], ['ramiro', 'Cuac.', { angry: true }], ['narr', 'VUELVE AL CUARTEL: ROSA TE ESPERA.']]); } },
};
function empiezaEncuentro(id, olas) {
  const E = ENCUENTROS[id] || { zona: G.zona, olas, de: 'techo', titulo: ['¡GOTERAS!', ''], fin: () => { G.R.hp = Math.min(RAM.HP, G.R.hp + 15); } };
  G.enc = { id, E, ola: -1, t0: G.t }; DIF.k = id === 'crecida' ? 1.25 : id === 'entreno' ? .7 : 1; DIF.atk = id === 'entreno' ? 1 : id === 'crecida' ? 3 : 2;
  G.banner = { s1: E.titulo[0], s2: E.titulo[1], t0: G.t, t1: G.t + 2.2 }; sfxRound(); siguienteOla();
}
function siguienteOla() {
  const N = G.enc; N.ola++; const ola = N.E.olas[N.ola];
  ola.forEach((k, i) => G.spawnQ.push({ t: G.t + .9 + i * .5, k, de: N.E.de }));
}
function encuentroTick() {
  for (const q of G.spawnQ) if (!q.done && G.t >= q.t) { q.done = true; gotaDe(q.k, q.de); }
  G.spawnQ = G.spawnQ.filter(q => !q.done);
  const N = G.enc; if (!N || G.spawnQ.length || gotaVivas().length) return;
  if (N.ola < N.E.olas.length - 1) { G.banner = { s1: `OLEADA ${N.ola + 2}`, s2: '', t0: G.t, t1: G.t + 1.2 }; siguienteOla(); return; }
  G.enc = null; G.slow = .35; G.slowT = G.t; sfxOleada(); G.banner = { s1: '¡DESPEJADO!', s2: '', t0: G.t, t1: G.t + 1.6 }; N.E.fin();
}
/* de dónde salen: del techo (caen), de la fuente (saltan del pilón), del río (suben del agua), del tanque de la Tetera */
function gotaDe(k, de) {
  const R = G.R, Z = ZN(), r = G.rng, side = r() < .5 ? -1 : 1;
  let x = clamp(R.x + side * (90 + r() * 180), Z.x0, Z.x1), z = Z.z0 + 20 + r() * (Z.z1 - Z.z0 - 40);
  if (de === 'fuente') { x = side * (120 + r() * 200); z = Math.min(Z.z1, 820); }
  if (de === 'rio') z = Z.z1 - r() * 60;
  if (de === 'tanque') { x = clamp(R.x + side * (120 + r() * 120), Z.x0 + 40, 300); }
  const g = gotaNew(x, z, k, { drop: true }); g.side = Math.sign(x - R.x) || 1;
  if (de === 'fuente' || de === 'rio') { g.y = 60 + r() * 60; g.vy = 420; }
  return g;
}
/* las goteras sueltas: de vez en cuando, en la calle, caen dos o tres (cuando ya eres agente) */
function goterasSueltas(dt) {
  if (PRG.casos['001'] !== 'cerrado' || ZN().interior || G.enc || enDialogo() || G.zona === 'ribera' && PRG.casos['005'] === 'abierto' && !PRG.f.crecida) return;
  G.goteraT = (G.goteraT ?? 55) - dt;
  if (G.goteraT <= 0) { G.goteraT = 70 + G.rng() * 60; const n = 2 + Math.floor(G.rng() * 2); empiezaEncuentro('gotera', [Array(n).fill(GK.n)]); }
}
/* la pantalla de misión del cuartel: los expedientes del año, con su estado (cuScreen admite una función que pinta) */
function pantallaExpedientes(g, w, h, t) {
  g.textAlign = 'left'; g.font = '700 16px "Space Mono", ui-monospace, monospace'; g.fillStyle = 'rgb(140,240,220)'; g.fillText('EXPEDIENTES DEL AÑO', 18, 18);
  CASOS.forEach((C, i) => { const st = PRG.casos[C.id], y = 46 + i * 26, on = st === 'abierto' && Math.floor(t * 2) % 2;
    g.fillStyle = st === 'bloqueado' ? 'rgba(140,240,220,.25)' : st === 'cerrado' ? 'rgba(140,240,220,.55)' : 'rgb(200,255,240)'; g.font = '700 13px "Space Mono", ui-monospace, monospace';
    g.fillText(`${C.id}  ${st === 'bloqueado' ? '········' : C.titulo}`, 18, y);
    g.textAlign = 'right'; g.fillStyle = st === 'cerrado' ? 'rgb(255,120,100)' : on ? 'rgb(255,230,120)' : 'rgba(255,230,120,.6)'; g.fillText(st === 'cerrado' ? 'CERRADO' : st === 'abierto' ? 'ABIERTO' : '', w - 18, y); g.textAlign = 'left'; });
  g.textAlign = 'center';
}
