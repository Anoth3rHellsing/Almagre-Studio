/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LOS EXPEDIENTES DEL PRIMER AÑO
   Antes de todo: antes del Doctor Beige, del Barón, de Rejilla y de A.L.M.A. Ramiro es el pato del estanque del parque.
   A.G.U.A. (Agencia Gubernamental de Urgencias Acuáticas) lleva un año sin un solo caso y Rosa teme que la cierren.
   (En «Agua pasada» se sabrá por qué. Aquí solo hay una pista: un sello con una gota.)
   Ocho expedientes repartidos por el año, de uno en uno: cada uno es un día, con su mañana (la cinemática del calendario,
   en 61_dias.js), su equipo de la Tetera y su jefe. Entre uno y otro, tiempo libre: Almagre entera para pasear.
     001 · 14 DE MARZO      EL RECLUTA           una botella en el estanque; el cuartel; la gabardina y la fedora; el entrenamiento
     002 · 2 DE ABRIL       LA FUENTE QUE LLORA  la fuente de la plaza se desborda: gotas, el León del Caño y la llave de paso
     003 · 9 DE MAYO        LOS PATITOS          tres patitos escapados: Molienda, la playa (con Olga la Ola) y la Ribera
     004 · 21 DE JUNIO      GOTERAS EN MOLIENDA  a Valeria le llueve dentro del café; Vaporetta, la cafetera
     005 · 23 DE JULIO      LA SED DEL INVERNADERO  la ola de calor y Doña Regadera, que riega hasta ahogar las plantas
     006 · 14 DE SEPTIEMBRE EL HIDRANTE          de noche, un hidrante va suelto por la calle Almagre: Don Hidrante
     007 · 31 DE OCTUBRE    EL TELÓN MOJADO      la noche de difuntos, el Teatro Principal se inunda: Doña Tragedia
     008 · 28 DE NOVIEMBRE  LA CRECIDA           el río sube y trae al Rey Gotón; luego, en el cuartel, el final del año
   Cada jefe se presenta y cae con su cinemática. Si Ramiro cae, el jefe le espera en su sitio.
   Además: seis recortes del «Eco de Almagre» (el premio: el periódico con dos agujeros), las herramientas de la Tetera
   (42_herramientas.js) y las goteras sueltas que caen de vez en cuando por las calles.
   ===================================================================== */
const CASOS = [
  { id: '001', titulo: 'EL RECLUTA', fecha: '14 DE MARZO', lugar: 'EL PARQUE DEL INVERNADERO', resumen: 'Una botella flota en el estanque, con un mensaje para un pato.' },
  { id: '002', titulo: 'LA FUENTE QUE LLORA', fecha: '2 DE ABRIL', lugar: 'LA PLAZA MAYOR', resumen: 'La fuente de la plaza lleva tres días desbordándose.' },
  { id: '003', titulo: 'LOS PATITOS', fecha: '9 DE MAYO', lugar: 'TODO ALMAGRE', resumen: 'Tres patitos se han escapado del estanque.' },
  { id: '004', titulo: 'GOTERAS EN MOLIENDA', fecha: '21 DE JUNIO', lugar: 'MOLIENDA RESERVA', resumen: 'A Valeria le llueve dentro del café.' },
  { id: '005', titulo: 'LA SED DEL INVERNADERO', fecha: '23 DE JULIO', lugar: 'LA RESERVA NATURAL', resumen: 'Ola de calor. Alguien riega el Invernadero hasta ahogarlo.' },
  { id: '006', titulo: 'EL HIDRANTE', fecha: '14 DE SEPTIEMBRE', lugar: 'LA CALLE ALMAGRE, DE NOCHE', resumen: 'Un hidrante va suelto por la calle.' },
  { id: '007', titulo: 'EL TELÓN MOJADO', fecha: '31 DE OCTUBRE', lugar: 'EL TEATRO PRINCIPAL', resumen: 'Noche de difuntos. El escenario llora.' },
  { id: '008', titulo: 'LA CRECIDA', fecha: '28 DE NOVIEMBRE', lugar: 'LA RIBERA', resumen: 'Al atardecer el río sube. Y algo sube con él.' },
];
/* los recortes del «Eco de Almagre»: [zona, x, z, titular] */
const RECORTES = [
  ['ribera', 1450, 820, 'EL MOLINO DE LA RIBERA CUMPLE CIEN AÑOS Y SIGUE MOLIENDO.'],
  ['plaza', -2400, 520, 'EL RELOJ DEL AYUNTAMIENTO, OTRA VEZ EN HORA.'],
  ['calle', 5600, 600, 'UN COCINERO DE BRASA Y BRUMA LLEGA TARDE POR TERCERA VEZ ESTA SEMANA.'],
  ['parque', 8000, 500, 'EL INVERNADERO DE CRISTAL Y HIERRO ABRE OTRA VEZ SUS PUERTAS.'],
  ['playa', -2200, 700, 'EL CHIRINGUITO "LA OLA" BUSCA CAMARERO. RAZÓN: EN LA BARRA.'],
  ['reserva', 230, 1180, 'HORTENSIA VERDEJO: "LAS PLANTAS TAMBIÉN TIENEN PRISA".'],
];
/* los patitos: [zona, x, y, z] */
const PATITOS = [['molienda', -150, 105, 700], ['playa', 1750, 0, 980], ['ribera', -1950, 0, 900]];
const PROGRESO0 = () => ({ v: 3, casos: Object.fromEntries(CASOS.map((C, i) => [C.id, i ? 'bloqueado' : 'abierto'])), f: { recortes: [], patitos: [], migas: 0, vistos: {}, visitadas: {}, bestiario: {}, herr: {}, secretos: {} } });
/* las partidas guardadas de antes: v1 (cinco expedientes: el 005 era la crecida), v2 (seis: 005 el hidrante, 006 la crecida) y
   v3 (ocho, de uno en uno). Lo cerrado sigue cerrado; los dos expedientes nuevos (005 y 007) quedan por hacer, y el primero que
   falte es el siguiente día. Las herramientas: las que ya le habría dado la Tetera. */
function migraPartida(P) {
  const F = P.f, c = P.casos; F.vistos = F.vistos || {}; F.visitadas = F.visitadas || {}; F.bestiario = F.bestiario || {}; F.herr = F.herr || {}; F.secretos = F.secretos || {};
  if (!P.v) { const v5 = c['005'];
    if (v5 === 'cerrado') { c['006'] = 'cerrado'; c['005'] = 'abierto'; }
    else { c['006'] = 'bloqueado'; c['005'] = v5 === 'abierto' ? 'abierto' : 'bloqueado'; if (!F.final) F.crecida = false; }
    if (c['002'] === 'cerrado') F.leon = true; if (c['003'] === 'cerrado' || F.patitos.includes(1)) F.olga = true; if (c['004'] === 'cerrado') F.vapor = true;
    if (c['006'] === 'cerrado') { F.rey = true; F.crecidaOlas = true; }
    if (c['001'] === 'cerrado') for (const z of ['ribera', 'plaza', 'calle', 'parque', 'playa', 'molienda', 'cuartel', 'reserva']) F.visitadas[z] = true;
    P.v = 2; }
  if (P.v === 2) { const h = c['005'], cr = c['006'];
    F.rHidrante = F.r005; F.rCrecida = F.r006; delete F.r005; delete F.r006;
    c['008'] = cr || 'bloqueado'; c['006'] = h || 'bloqueado'; c['005'] = 'bloqueado'; c['007'] = 'bloqueado';
    for (const id of ['002', '003', '004', '006', '008']) if (c[id] === 'abierto') c[id] = 'bloqueado';   // lo empezado y no acabado vuelve a empezar en su mañana
    P.v = 3; }
  if (c['001'] === 'cerrado') F.mapa = true;
  for (const C of CASOS) if (!(C.id in c)) c[C.id] = 'bloqueado';   // los expedientes y episodios que no existían
  F.epis = F.epis || {};
  const hecho = id => c[id] === 'cerrado';
  if (hecho('002') || F.migasOK) { F.herr.migas = true; F.migasOK = true; } if (hecho('003')) F.herr.fedora = true; if (hecho('004')) F.herr.paraguas = true; if (hecho('005')) F.herr.silbato = true;
  if (hecho('008') || c['008'] === 'abierto') { F.herr.pan = true; F.pan = F.pan ?? PANES.max; }
}
let PRG = PROGRESO0();
const caso = id => PRG.casos[id];
function abreCaso(id) { if (PRG.casos[id] === 'bloqueado') { PRG.casos[id] = 'abierto'; } }
function cierraCaso(id) { if (PRG.casos[id] === 'cerrado') return; PRG.casos[id] = 'cerrado'; sfxSello(); G.sello = { id, t0: G.rt }; guarda(); }
/* el expediente de hoy (el abierto) y el siguiente por hacer (el primero que no esté cerrado) */
const casoHoy = () => { const C = CASOS.find(C => PRG.casos[C.id] === 'abierto'); return C ? C.id : null; };
const casoSiguiente = () => { const C = CASOS.find(C => PRG.casos[C.id] !== 'cerrado' && (!C.episodio || PRG.f.final)); return C ? C.id : null; };   // los episodios, después del año
/* el objetivo de ahora (abajo en la pantalla) */
function objetivo() {
  const F = PRG.f, c = PRG.casos, hoy = casoHoy();
  if (c['001'] !== 'cerrado') {
    if (!F.botella) return ['001', 'LEE LA BOTELLA QUE FLOTA EN LA ORILLA DEL ESTANQUE'];
    if (!F.rosa1) return ['001', 'BUCEA EN EL ESTANQUE: JUNTO A LA ORILLA, DONDE FLOTABA LA BOTELLA'];
    if (!F.coat) return ['001', 'HABLA CON LA TETERA, EN SU LABORATORIO'];
    return ['001', 'SUPERA EL ENTRENAMIENTO DE LA TETERA'];
  }
  if (hoy === '002') return ['002', !F.severino ? 'HABLA CON SEVERINO, JUNTO A LA FUENTE DE LA PLAZA' : !F.fuenteGotas ? 'DETÉN A LAS GOTAS DE LA FUENTE' : !F.leon ? 'EL LEÓN DEL CAÑO: ACÉRCATE A LA FUENTE' : 'CIERRA LA LLAVE DE PASO DE LA FUENTE'];
  if (hoy === '003') { const n = F.patitos.length; return ['003', n < 3 ? (G.zona === 'playa' && !F.olga ? 'RESCATA AL PATITO DEL CASTILLO DE ARENA' : `BUSCA A LOS PATITOS (${n}/3): MOLIENDA, LA PLAYA, LA RIBERA`) : 'LLEVA A LOS PATITOS AL ESTANQUE DEL PARQUE']; }
  if (hoy === '004') return ['004', !F.goteras ? (G.zona === 'molienda' ? 'HABLA CON VALERIA' : 'CRUZA A MOLIENDA (CALLE ALMAGRE) Y HABLA CON VALERIA') : !F.vapor ? 'VAPORETTA SIGUE SUELTA: HABLA CON VALERIA' : 'HABLA CON VALERIA'];
  if (hoy === '005') return ['005', !F.regaderaOlas ? (G.zona === 'reserva' ? 'HABLA CON HORTENSIA' : 'VE AL INVERNADERO (EL PARQUE) Y HABLA CON HORTENSIA') : !F.regadera ? 'DOÑA REGADERA TE ESPERA EN LA RESERVA' : 'HABLA CON HORTENSIA'];
  if (hoy === '006') return ['006', !F.hidrante ? 'VE A LA CALLE ALMAGRE DE NOCHE: IVÁN TE ESPERA' : 'VUELVE AL CUARTEL'];
  if (hoy === '007') return ['007', !F.telonOlas ? (G.zona === 'teatro' ? 'HABLA CON FERMÍN, EN EL ESCENARIO' : 'VE AL TEATRO PRINCIPAL (POR LA PLAZA MAYOR)') : !F.tragedia ? 'DOÑA TRAGEDIA LLORA SOBRE LAS TABLAS' : 'HABLA CON FERMÍN'];
  if (hoy === 'E1') return ['E1', objetivoEpisodio()];
  if (hoy === 'E2') return ['E2', objetivoMedialuna()];
  if (hoy === '008') { if (!F.crecidaOlas) return ['008', 'VE A LA RIBERA AL ATARDECER: EL RÍO SUBE']; if (!F.crecida) return ['008', 'EL REY GOTÓN TE ESPERA EN LA RIBERA']; return ['008', 'VUELVE AL CUARTEL: ROSA TE ESPERA']; }
  const sig = casoSiguiente(), CS = sig && CASOS.find(C => C.id === sig); if (CS && CS.episodio) return ['', `EPISODIO NUEVO: «${CS.titulo}» · DUERME EN EL ESTANQUE`];
  if (sig) return ['', `${F.final ? 'HAY UN EXPEDIENTE QUE NO CONOCÍAS' : 'TIEMPO LIBRE · EL SIGUIENTE EXPEDIENTE'} (${CS.fecha}): DUERME EN EL ESTANQUE`];
  return ['', `MODO LIBRE · Q: HERRAMIENTA · JEFES SECRETOS ${Object.keys(F.secretos).length}/${SECRETOS.length} · RECORTES ${F.recortes.length}/6`];
}
/* ---------- los vecinos y las cosas de cada zona ----------
   cada cosa: { x, z, y, rz, label, accion(), actor? (para dibujarla), who? (un vecino) } */
function npc(id, x, z, f = {}, o = {}) {
  return { x, z, y: o.y || 0, who: id, label: o.label || `HABLAR CON ${ELENCO[id].nombre.split(' ')[0].toUpperCase()}`, rz: o.rz, accion: o.accion,
    actor: { z, draw: () => { const R = G.R, ff = { blink: blinkAt(G.t, x * .01 + z), ...f }, su = G.rt - ((G.susto || {})[id] ?? -9), y0 = o.y || 0;
      /* el susto al ver a Ramiro de agente: un respingo, los ojos como platos y un «!» */
      const hop = su < .4 ? Math.sin(su / .4 * PI) * 22 : 0; if (su < 1.8) { ff.wide = true; ff.mouthO = su < 1; ff.blink = false; }
      pxShadow(id, x, z, y0); pxDraw(id, ff, x, y0 + hop, z, { flip: o.flip ?? (R.x < x) });
      if (su < 1.1 && Math.floor(su * 8) % 2 === 0) { const q = devAt(x, y0 + hop + cabeza(id) + 12, z), px = Math.max(2, Math.round(H / 120)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
        pxText(ctx, '!', q[0] - 2 * px + px, q[1] - 7 * px + px, px, '#000'); pxText(ctx, '!', q[0] - 2 * px, q[1] - 7 * px, px, '#ffd84a'); ctx.restore(); T0(); } } } };
}
/* la altura de la cabeza de un vecino (en unidades de escena), para el «!» y los bocadillos */
const cabeza = id => ELENCO[id].cell * elencoCanvas(id, {}).height;
/* ---------- los que ya conocían al pato del estanque ----------
   Nadie en Almagre sabía que Ramiro fuera agente (ni él). La primera vez que le ven con la gabardina y la fedora se llevan
   un susto o sueltan una broma, en un bocadillo que no para el juego; Ramiro contesta. Se apunta en PRG.f.vistos. */
const SORPRESA = {
  teo: ['¿¡Ramiro!? ¿Gabardina? ¿Sombrero? ...Esto lo cuento en la cocina.', 'Cuac.'],
  anselmo: ['Cuarenta años echándote migas, Ramiro, ¿y ahora me sales detective?', 'Cuac.'],
  ivan: ['¿El pato del estanque, de gabardina? Me jubilo. Hoy mismo.', 'Lagos. Ramiro Lagos.'],
  lucia: ['¡El pato del parque va de espía! Lo subo y me hago viral... Vaya. Sin cobertura.', 'Cuac.'],
  severino: ['Doy fe de que es el pato del estanque. Y de que lleva gabardina. Lo que no doy es crédito.', 'Cuac.'],
  ines: ['¿Ramiro? ¿Vas de boda? ...¿De servicio? ¿TÚ?', 'Cuac.'],
  fermin: ['¡AAAH! ¡Un pato con gabardina! ...Ah, eres tú, Ramiro. ...¡AAAH! ¡ERES TÚ!', 'Cuac.'],
  valeria: ['¿Ramiro? ¿El de las migas de la terraza? ¡Si pareces de cine negro!', 'Lagos. Ramiro Lagos.'],
  nora: ['¡Niños, mirad, el pato del estanque! ...¿De uniforme? Esto no venía en el temario.', 'Cuac.'],
  mateo: ['Ramiro, ¿tú no venías a mirar cómo no pico nada? ¿Y ahora pescas delincuentes?', 'Cuac.'],
  hortensia: ['¿Ramiro? Mis plantas cambian de hoja. Tú, por lo visto, de gabardina.', 'Cuac.'],
  aguada: ['¡Ramiro! Te han cambiado el sprite: gabardina beige y fedora. Te queda bien.', 'Cuac.'],
};
function sorpresaTick(cs) {
  const R = G.R, V = PRG.f.vistos || (PRG.f.vistos = {}); if (R.coat !== 'beige' || G.enc || !R.alive || G.llegada && G.rt - G.llegada.t0 < 2.6) return;
  for (const c of cs) { if (!c.who || !SORPRESA[c.who] || V[c.who] || Math.abs(c.x - R.x) > 380 || Math.abs(c.z - R.z) > 260) continue;
    const q = devAt(c.x, 0, c.z); if (q[0] < W * .12 || q[0] > W * .88) continue;   // que se le vea en el cuadro
    V[c.who] = true; (G.susto || (G.susto = {}))[c.who] = G.rt; sfxSorpresa(); guarda();
    const [dice, contesta] = SORPRESA[c.who], d1 = 2.4 + dice.length / 22, t1 = G.rt + .45;
    G.bocas.push({ who: c.who, x: c.x, z: c.z, y: c.y + cabeza(c.who) + 14, s: limpiaTxt(dice), t0: t1, dur: d1 });
    G.bocas.push({ who: 'ramiro', s: limpiaTxt(contesta), t0: t1 + d1 - .3, dur: 1.6 });
    return; }
}
/* si se le deja quieto un rato (sin pelea), Ramiro piensa en voz alta */
const OCIO = ['Cuac.', '(...¿Habrá migas en el cuartel?)', 'Lagos. Ramiro Lagos.', '(Esta gabardina pica un poco.)', '(Tararea el tema de espías.)', '...Cuac.', '(¿Y si la fedora me hace la cabeza más grande?)', '(Doce bolsillos. Ninguno con migas.)'];
function ocioTick(R, dt) {
  if (R.st !== 'idle' || G.enc || enDialogo() || gotaVivas().length) { R.ocio = 0; return; }
  R.ocio = (R.ocio || 0) + dt; if (R.ocio < 14) return;
  R.ocio = 0; G.nOcio = (G.nOcio || 0) + 1; const s = R.coat === 'none' ? 'Cuac.' : OCIO[Math.floor(hsh(G.nOcio, 11) * OCIO.length)];
  G.bocas.push({ who: 'ramiro', s: limpiaTxt(s), t0: G.rt, dur: 2.6 }); R.quackT = G.t;
}
/* los bocadillos: blancos, con rabito hacia quien habla; sin parar el juego */
function bocadillosDraw() {
  G.bocas = G.bocas.filter(b => G.rt < b.t0 + b.dur); if (enDialogo()) return;
  for (const b of G.bocas) { const a = G.rt - b.t0; if (a < 0) continue;
    const R = G.R, q = b.who === 'ramiro' ? devAt(R.x, R.y + 74, R.z) : devAt(b.x, b.y, b.z), p = hpx(.95), L = partirLineas(b.s, 26), w = Math.max(...L.map(l => l.length)) * 6 * p + 10 * p, h = L.length * 10 * p + 8 * p;
    const x = Math.round(clamp(q[0] - w / 2, 8, W - w - 8)), y = Math.round(clamp(q[1] - h - 8 * p, 8, H * .75)), al = clamp(a / .12) * clamp((b.dur - a) / .25), k = 1 + .15 * Math.exp(-a * 18);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = al; ctx.translate(x + w / 2, y + h); ctx.scale(k, k); ctx.translate(-(x + w / 2), -(y + h));
    ctx.fillStyle = '#000'; ctx.fillRect(x - p, y - p, w + 2 * p, h + 2 * p); ctx.fillStyle = '#fbf7ec'; ctx.fillRect(x, y, w, h);
    const tx = clamp(q[0], x + 4 * p, x + w - 8 * p); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.moveTo(tx - p, y + h); ctx.lineTo(tx + 5 * p, y + h); ctx.lineTo(tx, y + h + 7 * p); ctx.fill();
    ctx.fillStyle = '#fbf7ec'; ctx.beginPath(); ctx.moveTo(tx, y + h - p); ctx.lineTo(tx + 4 * p, y + h - p); ctx.lineTo(tx + p, y + h + 4 * p); ctx.fill();
    L.forEach((l, i) => txt(l, x + 5 * p, y + 5 * p + i * 10 * p, p, b.who === 'ramiro' ? '#7a4a14' : '#1a1a26', { sombra: false }));
    ctx.restore(); T0(); }
}
function cosaBrillo(x, y, z, col = '255,240,180') { const p = PJ(x, -y, z), s = PS(z), k = .6 + .4 * Math.sin(G.t * 5 + x); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = 26 * s * k, gr = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); gr.addColorStop(0, `rgba(${col},.85)`); gr.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = gr; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r);
  ctx.strokeStyle = `rgba(${col},${.8 * k})`; ctx.lineWidth = Math.max(1, 2 * s); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + G.t * 2; ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(a) * r * .4, p[1] + Math.sin(a) * r * .4); ctx.lineTo(p[0] + Math.cos(a) * r * 1.1, p[1] + Math.sin(a) * r * 1.1); ctx.stroke(); } ctx.restore(); }
/* un recorte de periódico en el suelo, una botella que flota, un patito */
function recorteDraw(x, z) { const P = poly3([[x - 16, -.5, z - 10], [x + 18, -.5, z - 8], [x + 14, -.5, z + 12], [x - 18, -.5, z + 10]]); if (P) { ctx.fillStyle = 'rgb(236,230,212)'; ctx.fill(P); ctx.strokeStyle = 'rgba(80,70,60,.6)'; ctx.lineWidth = 1; ctx.stroke(P); } cosaBrillo(x, 6, z); }
function botellaDraw(x, z) { const b = Math.sin(G.t * 2) * 3, p = PJ(x, -6 + b, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.5 + Math.sin(G.t * 1.3) * .1); ctx.fillStyle = 'rgba(120,180,140,.85)'; ctx.fillRect(-14 * s, -5 * s, 24 * s, 10 * s); ctx.fillRect(10 * s, -2.5 * s, 8 * s, 5 * s); ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(-9 * s, -3 * s, 14 * s, 6 * s); ctx.fillStyle = 'rgb(150,100,60)'; ctx.fillRect(17 * s, -2.5 * s, 4 * s, 5 * s); ctx.restore(); cosaBrillo(x, 8, z, '200,240,255'); }
function patitoDraw(x, y, z, f = {}) { const c = patitoCanvas({ p: Math.floor(G.t * 4 + x) % 7 === 0 ? 'walk1' : 'stand', blink: blinkAt(G.t, x), ...f }); sombraPx(x, z, y, 8, KFS.KID); spritePose(c, x, y, z, { k: KFS.KID, foot: KFS.FOOT, flip: G.R.x < x }); }
function cosasZona() {
  const L = [], F = PRG.f, c = PRG.casos, z = G.zona;
  viasZona(L);
  /* los recortes */
  RECORTES.forEach(([zz, x, zr, txt_], i) => { if (zz !== z || F.recortes.includes(i)) return;
    L.push({ x, z: zr, label: 'LEER EL RECORTE', actor: { z: zr + 5, draw: () => recorteDraw(x, zr) }, accion: () => { F.recortes.push(i); sfxCoge(); guarda();
      decir([['narr', `UN RECORTE DEL "ECO DE ALMAGRE": ${txt_}`], ['narr', `RECORTES: ${F.recortes.length} DE 6.${F.recortes.length === 6 ? ' LA TETERA QUERRÁ VERLOS.' : ''}`]]); } }); });
  /* los patitos escondidos */
  if (c['003'] === 'abierto') PATITOS.forEach(([zz, x, y, zp], i) => { if (zz !== z || F.patitos.includes(i)) return;
    if (zz === 'playa' && !F.olga) { L.push({ x, z: zp, y, rz: 140, label: 'RESCATAR AL PATITO', actor: { z: zp, draw: () => { castilloDraw(x + 30, zp + 10); patitoDraw(x, 26, zp); } },
      accion: () => F.olgaVista ? decir([['narr', '¡PRRRIT! OLGA LA OLA VUELVE A LEVANTARSE.']], () => empiezaEncuentro('olga')) : cine(ESC.olgaSale(), () => { F.olgaVista = true; empiezaEncuentro('olga'); }) }); return; }
    L.push({ x, z: zp, y, rz: y ? 140 : 60, label: 'RECOGER AL PATITO', actor: { z: zp, draw: () => patitoDraw(x, y, zp) }, accion: () => { F.patitos.push(i); sfxCoge(); guarda(); trailReset();
      decir([['patito', '¡Pío!', { quack: true }], ['ramiro', 'Cuac.'], ['narr', `PATITOS: ${F.patitos.length} DE 3. TE SIGUEN A TODAS PARTES.`]]); } }); });
  if (z === 'parque') {
    if (!F.botella) L.push({ x: 3300, z: 640, label: 'SACAR LA BOTELLA DEL AGUA', actor: { z: 820, draw: () => botellaDraw(3300, 820) }, accion: () => { F.botella = true; sfxCoge(); guarda();
      decir([['narr', 'UNA BOTELLA CON UN MENSAJE: "AL FONDO DEL ESTANQUE. AHORA. TRAIGA SU PLUMÓN. - R.M."'], ['ramiro', 'Cuac.'], ['narr', 'DONDE FLOTABA LA BOTELLA, EL AGUA HACE UN REMOLINO. (E: BUCEAR)']]); } });
    else L.push({ x: 3420, z: 640, label: F.rosa1 ? 'BAJAR AL CUARTEL DE A.G.U.A.' : 'BUCEAR EN EL ESTANQUE', actor: { z: 820, draw: () => remolinoAgua(3420, 830) }, accion: () => { sfxZambullida(); cambiaZona('cuartel', -420, 640); } });
    if (c['001'] === 'cerrado' && !casoHoy() && casoSiguiente()) L.push({ x: 3900, z: 640, label: (C => C.episodio ? `DORMIR: «${C.titulo}»` : `DORMIR HASTA EL ${C.fecha}`)(CASOS.find(C => C.id === casoSiguiente())), actor: { z: 830, draw: () => cosaBrillo(3900, 6, 830, '200,240,255') }, accion: siguienteDia });
    if (c['003'] === 'abierto' && F.patitos.length === 3) L.push({ x: 3000, z: 640, label: 'DEJAR A LOS PATITOS EN EL AGUA', actor: { z: 660, draw: () => cosaBrillo(3000, 6, 700, '200,240,255') }, accion: () => {
      PRG.f.casoPatitos = 'cerrado'; G.siguen = 0; decir([['patito', '¡Pío! ¡Pío! ¡Pío!', { quack: true }], ['ramiro', 'Cuac.', { quack: true }], ['narr', 'LOS TRES PATITOS NADAN OTRA VEZ EN SU ESTANQUE.']], () => cierraCaso('003')); } });
    L.push({ x: 6600, z: 620, label: 'ENTRAR EN EL INVERNADERO', r: 150, rz: 90, actor: { z: 799, draw: () => puertaInvernadero(6600) }, accion: () => { sfxPuerta(); cambiaZona('reserva', 0, 340); } });
    if (G.hora < 12) L.push(npc('teo', 2200, 600, { clogs: true, top: 'cuaderno', cup: true }, { accion: () => decir(F.coat ? [['teo', '¡Buenos días, agente Ramiro!', { happy: true }], ['ramiro', 'Lagos. Ramiro Lagos.'], ['teo', '¡Te queda genial! ¡Me voy, que llego tarde a la cocina!', { wide: true }]]
      : [['teo', '¡Buenos días, Ramiro! ¡Buenos días, patitos!', { happy: true }], ['ramiro', 'Cuac.'], ['teo', '...Lo mismo digo.', { tired: true }]]) }));
    L.push(npc('anselmo', 5200, 470, {}, { accion: () => decir(F.coat ? [['anselmo', 'Paseo por aquí todas las mañanas desde hace cuarenta años.'], ['anselmo', 'Y nunca había visto a un pato con sombrero. Será la moda.']]
      : [['anselmo', '¡Buenos días, Ramiro! Hoy no traigo migas.'], ['anselmo', 'El médico dice que engordan. A los patos.']]) }));
  }
  if (z === 'cuartel') {
    L.push({ x: -440, z: 600, label: 'SUBIR AL ESTANQUE', rz: 80, actor: null, accion: () => { sfxZambullida(); cambiaZona('parque', 3420, 560); } });
    L.push(npc('rosa', -150, 760, {}, { flip: false, rz: 120, accion: hablaRosa }));
    L.push(npc('tetera', 470, 744, {}, { flip: true, rz: 170, accion: hablaTetera }));   // detrás de la mesa del laboratorio: se le habla desde delante
  }
  if (z === 'plaza') {
    L.push(npc('severino', 260, 720, {}, { accion: hablaSeverino }));
    if (c['002'] === 'abierto' && F.fuenteGotas && !F.leon) L.push({ x: 0, z: 700, label: 'ACERCARSE A LA FUENTE', actor: { z: 700, draw: () => cosaBrillo(0, 30, 720, '200,240,255') }, accion: () => decir([['narr', 'EL CAÑO DE LA FUENTE GRUÑE. ¡GLU GLU!']], () => empiezaEncuentro('leon')) });
    if (c['002'] === 'abierto' && F.fuenteGotas && F.leon && !F.llave) L.push({ x: -40, z: 640, label: 'CERRAR LA LLAVE DE PASO', actor: { z: 640, draw: () => cosaBrillo(-40, 20, 640) }, accion: () => { F.llave = true; sfxCoge(); G.zonaOpt.plaza = {};
      decir([['narr', 'UNA LLAVE DE PASO DE LATÓN, ABIERTA DEL TODO. ALGUIEN LA ABRIÓ A PROPÓSITO.'], ['narr', 'Y LE QUITÓ LA ARANDELA, QUE ACABÓ EN EL GAZNATE DEL LEÓN. TIENE UNA GOTA GRABADA.'], ['ramiro', 'Cuac.', { angry: true }], ['severino', 'Doy fe: la fuente ha dejado de llorar.']], () => { F.pistaArandela = true; cierraCaso('002'); }); } });
    L.push(npc('ines', -2200, 600, {}, { accion: () => decir([['ines', 'Abro la floristería a las nueve. Las flores de la fuente están empapadas...'], ['ines', 'Si ves a Fermín, dile que hoy no hay sustos.']]) }));
    L.push(npc('fermin', 2700, 560, { sweat: true }, { accion: () => decir([['fermin', '¡AY! ...Ah. Un pato.', { wide: true, mouthO: true }], ['fermin', 'Perdone. Me asusto de todo. Hasta de la fuente.']]) }));
  }
  if (z === 'calle') {
    L.push({ x: CA.END - 230, z: 640, label: 'CRUZAR A MOLIENDA', rz: 50, actor: null, accion: () => { sfxPuerta(); cambiaZona('molienda', -480, 540); } });
    if (casoHoy() === '006' && !F.hidrante) L.push(npc('ivan', 7300, 600, { wide: true }, { label: 'HABLAR CON IVÁN', accion: () => F.hidranteVisto ? decir([['ivan', '¡Ahí vuelve! ¡Ramiro, cuidado!', { wide: true }]], () => empiezaEncuentro('hidrante')) : cine(ESC.hidranteSale(), () => { F.hidranteVisto = true; empiezaEncuentro('hidrante'); }) }));
    else L.push(npc('ivan', 6000, 600, {}, { accion: () => decir(F.coat ? [['ivan', 'Llevo veinte años repartiendo leche. Ya lo he visto todo.'], ['ivan', '...Bueno, casi todo. Lo del sombrero es nuevo.']]
      : [['ivan', '¿Ramiro? ¿Tan lejos del estanque?'], ['ivan', 'Vuelve, hombre, que te pierdes. Y cuidado con las bicis.']]) }));
    L.push(npc('lucia', 8300, 610, {}, { accion: () => decir(c['004'] === 'abierto' && !PRG.f.goteras ? [['lucia', '¿Vas a Molienda? Hoy el café sabe a gotera.'], ['lucia', 'Valeria está que trina. Cruza la calle, está justo enfrente.']] : [['lucia', 'Llego tarde a clase. Como siempre.']]) }));
  }
  if (z === 'molienda') {
    L.push(npc('valeria', VALC.x, VALC.z, { happy: !!F.goteras }, { y: VALC.y, rz: 200, flip: true, accion: hablaValeria }));
  }
  if (z === 'playa') {
    L.push(npc('nora', -700, 760, {}, { accion: () => decir([['nora', 'Hoy no hay clase: ¡día de playa!'], ['nora', 'Mis alumnos dicen que vieron un patito en un castillo de arena. Hacia el faro.']]) }));
  }
  if (z === 'ribera') {
    L.push(npc('mateo', 1100, 880, {}, { accion: () => decir(casoHoy() === '008' && !F.crecida ? [['mateo', 'El río viene crecido. Y hace un ruido raro... como si se riera.']] : [['mateo', 'Vengo a pescar los domingos. Aquí no pica nada, pero se está muy bien.']]) }));
  }
  if (z === 'reserva') {
    L.push(npc('hortensia', 160, 560, { sweat: casoHoy() === '005' && !F.regadera }, { accion: hablaHortensia }));
    L.push(npc('aguada', -260, 1100, {}, { accion: () => decir([['aguada', 'Hola. Soy Aguada.'], ['aguada', '¿Sabías que todo este invernadero está hecho con código? Se pinta una vez y se ordena por profundidad.'], ['ramiro', 'Cuac.'], ['aguada', 'Exacto.']]) }));
  }
  if (z === 'teatro' && casoHoy() === '007') L.push(npc('fermin', -300, 1950, { sweat: !PRG.f.tragedia }, { label: 'HABLAR CON FERMÍN', accion: hablaFerminTeatro }));
  lugaresGente(L, z); secretosZona(L); episodioCosas(L); medialunaCosas(L);
  return L;
}
/* la gente de los lugares nuevos: Rosa y Teo en la cocina de Brasa y Bruma (de día), Fermín en su piso, Doña Paz en el hotel,
   Lola en la azotea y los tres Ulloa en su mansión (fantasmas: flotan, sin sombra) */
function fantasma(id, x, z, dice, o = {}) {
  return { x, z, who: id, label: `HABLAR CON ${ELENCO[id].nombre.toUpperCase().replace(/^(DOÑA|DON) /, '$1 ')}`, rz: 120, accion: () => decir(dice()),
    actor: { z, draw: () => { const ph = Math.floor(G.rt * 6 + x * .01) % 4, y = 30 + Math.sin(G.rt * 2.2 + x) * 6; pxDraw(id, { ph, ...(o.f || {}) }, x, y, z, { flip: G.R.x < x, a: .9 }); } } };
}
function lugaresGente(L, z) {
  const F = PRG.f, dia = G.hora > 8 && G.hora < 19;
  if (z === 'cocina') { if (dia) L.push(npc('rosa', -200, 300, {}, { accion: () => decir([['rosa', 'Aquí soy segunda de cocina, Lagos. No me hable de gotas delante del chef.'], ['rosa', '...Y no toque la robata.']]) }));
    if (dia) L.push(npc('teo', 300, 290, { clogs: true }, { accion: () => decir([['teo', '¡Ramiro! ¿Vienes a por migas? Aquí solo hay pan de masa madre de tres días.', { happy: true }], ['ramiro', 'Cuac.'], ['teo', '...Te guardo los bordes.', { happy: true }]]) })); }
  if (z === 'estudio') L.push({ x: 380, z: 560, label: 'MIRAR EL ESCRITORIO DE TEO', actor: null, accion: () => decir([['narr', 'UN CUADERNO LLENO DE RECETAS, UNA TAZA FRÍA Y UN POST-IT: "NO OLVIDAR: MIGAS PARA RAMIRO".'], ['ramiro', 'Cuac.', { happy: true }]]) });
  if (z === 'piso') L.push(npc('fermin', 120, 420, { worry: true }, { accion: () => decir([['fermin', '¡AY! ¡Un pato en mi salón! ...Ah, eres tú. ¿Te ha abierto el portero?', { wide: true }], ['fermin', 'Siéntate, siéntate. Pero no hagas ruido, que la tele asusta.']]) }));
  if (z === 'hotel') L.push(npc('paz', HL.PAZ.x, HL.PAZ.z, {}, { y: HL.PAZ.y, rz: 200, accion: () => decir([['paz', 'Hotel Medialuna, buenas. ¿Habitación para uno? ¿Con estanque?'], ['paz', 'Las vistas son de la calle. Pero la radio suena toda la noche.']]) }));
  if (z === 'azotea') L.push(npc('lola', 120, 560, { phones: true }, { accion: () => decir([['lola', '¡Shh! Estoy buscando la frecuencia buena. Algún día, aquí arriba, habrá una radio.', { happy: true }], ['ramiro', 'Cuac.'], ['lola', '¡Eso! Con esa voz, tú serías el de las noticias.', { happy: true }]]) }));
  if (z === 'vestibulo') L.push(fantasma('rosaura', 260, 420, () => [['rosaura', 'Bienvenido a la casa Ulloa, señor pato. Límpiese las patas, que el suelo es de 1887.'], ['ramiro', 'Cuac.'], ['rosaura', 'Qué educado. No como el notario.']]));
  if (z === 'biblioteca') L.push(fantasma('evaristo', -300, 480, () => [['evaristo', '¿Un pato? En mis tiempos los patos no llevaban sombrero. Ni los fantasmas.'], ['evaristo', 'Ahí abajo, en el sótano, hay algo que lleva cien años sin vaciarse. Yo no bajaría.']]));
  if (z === 'galeria') L.push(fantasma('pituca', 300, 230, () => [['pituca', '¡Un pato! ¡Un pato! ¿Juegas al escondite? ¡Cuento yo!', { laugh: true }], ['ramiro', '...Cuac.'], ['pituca', '¡Uno, dos... CIEN! ¡Te he visto!', { laugh: true }]]));
}
/* la puerta del Invernadero: un felpudo, dos macetas y un cartel que se ve desde lejos («RESERVA NATURAL · ENTRADA») */
function puertaInvernadero(x) {
  const z = 796, W2 = 80, poly = (x0, x1, y0, y1, zz) => poly3([[x0, y0, zz], [x1, y0, zz], [x1, y1, zz], [x0, y1, zz]]);
  let P = poly(x - W2 - 12, x + W2 + 12, -290, 0, z); if (P) { ctx.fillStyle = 'rgb(34,58,44)'; ctx.fill(P); }
  for (const dx of [-W2, 4]) { P = poly(x + dx, x + dx + W2 - 4, -270, -6, z - 1); if (P) { ctx.fillStyle = 'rgba(200,236,214,.55)'; ctx.fill(P); } }
  P = poly(x - 4, x + 4, -270, -6, z - 2); if (P) { ctx.fillStyle = 'rgb(34,58,44)'; ctx.fill(P); }
  P = poly(x - 130, x + 130, -360, -300, z - 3); if (P) { ctx.fillStyle = 'rgb(40,96,60)'; ctx.fill(P); ctx.strokeStyle = 'rgb(214,196,140)'; ctx.lineWidth = 2; ctx.stroke(P); }
  const c = toPx(PJ(x, -330, z - 4)), k = PS(z) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(240,232,200)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${Math.max(8, Math.round(22 * k))}px "Space Mono", monospace`; ctx.fillText('RESERVA NATURAL', c[0], c[1] - 7 * k); ctx.font = `700 ${Math.max(7, Math.round(15 * k))}px "Space Mono", monospace`; ctx.fillText('ENTRADA', c[0], c[1] + 12 * k); ctx.restore(); T0();
  for (const dx of [-150, 150]) { box3({ x0: x + dx - 26, x1: x + dx + 26, y0: -52, y1: 0, z0: 740, z1: 790 }, { front: [176, 92, 60], left: [140, 72, 48], top: [90, 60, 40] }); const q = PJ(x + dx, -86, 765), r = 40 * PS(765); ctx.fillStyle = 'rgb(70,140,70)'; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(220,90,110)'; ctx.beginPath(); ctx.arc(q[0] - r * .3, q[1] - r * .3, r * .2, 0, TAU); ctx.fill(); }
  const m = [PJ(x - 90, -.5, 660), PJ(x + 90, -.5, 660), PJ(x + 90, -.5, 790), PJ(x - 90, -.5, 790)]; ctx.fillStyle = 'rgba(150,96,60,.85)'; ctx.fill(pPolys([m]));
}
function remolinoAgua(x, z) { const s = PS(z); ctx.save(); ctx.strokeStyle = 'rgba(230,246,255,.7)'; ctx.lineWidth = Math.max(1, 2 * s); for (let k = 0; k < 3; k++) { const a0 = G.t * 3 + k * 2.1, c = PJ(x, -6, z); ctx.beginPath(); ctx.ellipse(c[0], c[1], (40 + k * 18) * s, (10 + k * 4) * s, 0, a0, a0 + 2.4); ctx.stroke(); } ctx.restore(); cosaBrillo(x, 8, z, '200,240,255'); }
/* ---------- las conversaciones que hacen avanzar los expedientes ---------- */
function hablaRosa() {
  const F = PRG.f, c = PRG.casos, hoy = casoHoy();
  if (!F.rosa1) return;   // la primera vez habla sola al llegar (ver alEntrar)
  if (!F.coat) return decir([['rosa', 'La Tetera le dará el equipo. A la derecha.']]);
  if (c['001'] !== 'cerrado') return decir([['rosa', 'Primero, el entrenamiento.']]);
  if (hoy === '008' && F.crecida && !F.final) return finalDelAno();
  if (hoy) return decir([['rosa', `Expediente ${hoy}, Lagos: ${CASOS.find(C => C.id === hoy).titulo.toLowerCase()}. Está en el archivo (TAB).`], ['rosa', 'No vuelva sin cerrarlo.']]);
  if (!casoSiguiente()) return decir([['rosa', 'Lagos.'], ['ramiro', 'Lagos. Ramiro Lagos.'], ['rosa', '...Ya lo sé.']]);
  const n = CASOS.filter(C => c[C.id] === 'cerrado').length;
  return decir([['rosa', `${n} expediente${n > 1 ? 's' : ''} cerrado${n > 1 ? 's' : ''}. El teléfono rojo no suena todos los días, Lagos.`], ['rosa', '¿Quiere esperar al siguiente? Duerma. Ya le despertará.'], ['ramiro', 'Cuac.']], siguienteDia);
}
function hablaTetera() {
  const F = PRG.f, c = PRG.casos;
  if (!F.rosa1) return;
  if (!F.coat) return decir([['tetera', '¡Un pato! Qué ilusión, cielo.', { happy: true }], ['tetera', 'Le tengo preparado el uniforme de la casa.']],
    () => cine(ESC.equipo(), () => { F.coat = true; G.R.coat = 'beige'; guarda(); decir([['narr', 'GABARDINA Y FEDORA. YA ERES UN AGENTE DE A.G.U.A.'], ['tetera', 'Y ahora, a entrenar. Mis gotas de prueba no muerden... mucho.']], () => empiezaEncuentro('entreno')); }));
  if (c['001'] !== 'cerrado') return decir([['tetera', '¡Vamos, cielo! Tres seguidos y el gancho las sube.']]);
  if (F.recortes.length === 6 && !F.periodico) return decir([['tetera', '¡Seis recortes del Eco! Los he pegado en un periódico.'], ['tetera', 'Y le he hecho dos agujeros para los ojos. Escóndase detrás (N) y no le verán.'], ['narr', 'EL PERIÓDICO CON DOS AGUJEROS. N: ESCONDERSE.']], () => { F.periodico = true; sfxCoge(); guarda(); });
  const lines = [];
  if (F.migasOK && F.migas < 5) { F.migas = 5; lines.push(['tetera', 'Le relleno las migas, cielo. Cinco.']); }
  if (F.herr.pan && (F.pan || 0) < PANES.max) { F.pan = PANES.max; lines.push(['tetera', 'Y le repongo el pan. Tres trozos.', { happy: true }]); }
  if (G.R.hp < RAM.HP) { G.R.hp = RAM.HP; lines.push(['tetera', 'Y un té con miel. Como nuevo.']); }
  const eq = herrDisponibles(); if (eq.length && casoHoy()) lines.push(['tetera', `Para hoy lleva: ${eq.map(h => HERR[h].corto).join(', ')}. (Q: CAMBIAR · I: USAR)`]);
  if (!lines.length) lines.push(['tetera', F.recortes.length < 6 ? `Si encuentra recortes del Eco de Almagre, tráigamelos. Lleva ${F.recortes.length} de 6.` : 'Todo en orden, cielo.']);
  decir(lines, guarda);
}
function hablaHortensia() {
  const F = PRG.f;
  if (casoHoy() === '005' && !F.regaderaOlas) return decir([['hortensia', '¡Agente! Alguien riega sin parar. Mis helechos se ahogan y los cactus... nadan.', { sweat: true }], ['hortensia', 'Y con este calor, las gotas no se evaporan: ¡se escapan!'], ['narr', '¡DEL TECHO DE CRISTAL CAEN GOTAS CON CARA!']], () => empiezaEncuentro('riego'));
  if (casoHoy() === '005' && F.regaderaOlas && !F.regadera) return decir([['hortensia', '¡Ahí está otra vez! ¡Mi regadera!', { wide: true }]], () => empiezaEncuentro('regadera'));
  if (casoHoy() === '005' && F.regadera) return decir([['hortensia', 'Ya está. Doña Regadera regará los martes y los viernes. Por la mañana.', { happy: true }], ['hortensia', 'Gracias, agente. Las plantas también tienen prisa... pero no tanta.']], () => cierraCaso('005'));
  return decir([['hortensia', 'Hortensia Verdejo. Cuido de cada hoja de este invernadero.'], ['hortensia', 'Las plantas también tienen prisa. Pero la disimulan mejor que nosotros.']]);
}
function hablaFerminTeatro() {
  const F = PRG.f;
  if (!F.telonOlas) return decir([['fermin', '¡Agente! He venido a la función de difuntos para curarme de espanto...', { sweat: true }], ['fermin', '...y el telón está llorando. ¡LLORANDO!', { wide: true, mouthO: true }], ['narr', '¡DE LAS BAMBALINAS SALEN GOTAS CON CARA!']], () => empiezaEncuentro('telon'));
  if (!F.tragedia) return decir([['fermin', '¡La máscara! ¡Ha vuelto la máscara!', { wide: true, mouthO: true }]], () => empiezaEncuentro('tragedia'));
  return decir([['fermin', 'Doy fe... digo, doy miedo. Digo... ¡gracias, agente!', { happy: true }], ['fermin', 'Ha sido la mejor función de mi vida. Y no he entendido nada.']], () => cierraCaso('007'));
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
  if (c['004'] === 'abierto' && F.goteras && !F.vapor) return decir([['valeria', '¡Vaporetta otra vez! ¡Ramiro, haz algo!', { wide: true }]], () => empiezaEncuentro('vapor'));
  if (c['004'] === 'abierto' && F.goteras) return decir([['valeria', '¡Se acabó la lluvia! Gracias, Ramiro.', { happy: true }], ['valeria', 'Invita la casa: un café cuando quieras. Con espuma en forma de pato.'], ['narr', 'CAFÉ GRATIS EN MOLIENDA: HABLA CON VALERIA PARA RECUPERAR LA VIDA.']], () => { F.cafeOK = true; cierraCaso('004'); });
  if (F.cafeOK) { G.R.hp = RAM.HP; return decir([['valeria', 'Un café con espuma de pato. Invita la casa.', { happy: true }], ['narr', 'TE SIENTA DE MARAVILLA. VIDA AL MÁXIMO.']]); }
  return decir([['valeria', 'Bienvenido a Molienda. ¿Qué te pongo? ...¿Migas?', { happy: true }]]);
}
/* ---------- al entrar en una zona ---------- */
function alEntrar(z) {
  const F = PRG.f, hoy = casoHoy();
  if (z === 'cuartel' && !F.rosa1) { G.pantalla = 'logo';
    decir([['rosa', 'Llega tarde.'], ['ramiro', 'Cuac.'], ['rosa', 'Rosa Mijares. De día, segunda de cocina en Brasa y Bruma. De noche, esto.'],
      ['rosa', 'A.G.U.A.: Agencia Gubernamental de Urgencias Acuáticas. Llevamos un año sin un solo caso.'], ['rosa', 'Si este año tampoco hay casos, nos cierran.'],
      ['rosa', 'Necesito a alguien que conozca el agua de Almagre. ¿Nombre?'], ['ramiro', 'Lagos. Ramiro Lagos.'], ['rosa', '...Con el apellido bastaba.'], ['rosa', 'La Tetera le dará el equipo. A la derecha, en el laboratorio.']], () => { F.rosa1 = true; guarda(); }); }
  if (z === 'plaza' && hoy === '002' && !F.llave) G.zonaOpt.plaza = { wet: 1 };
  if (z === 'teatro') G.zonaOpt.teatro = hoy === '007' && !F.tragedia ? { house: .1, wash: { col: [150, 170, 255], k: .6 }, screen: 'luna', fog: .5, foot: .4 } : {};
  if (z === 'ribera' && hoy === '008' && !F.crecida && G.hora >= 19) { G.zonaOpt.ribera = { storm: .55, rain: .5, flood: .25, debris: true };
    if (!F.crecidaOlas) decir([['narr', 'EL RÍO HA SUBIDO HASTA EL PRADO. ENTRE LAS OLAS, ALGO SE RÍE.'], ['ramiro', 'Cuac.', { angry: true }]], () => empiezaEncuentro('crecida'));
    else decir([['narr', 'EL REMOLINO SIGUE AHÍ. Y EL REY GOTÓN, DENTRO.']], () => empiezaEncuentro('rey')); }
  jefeSecretoAlEntrar(z); episodioAlEntrar(z); medialunaAlEntrar(z);
}
/* el final del año, en el cuartel */
function finalDelAno() { cine(ESC.final(), () => { PRG.f.final = true; cierraCaso('008'); for (const h of HERR_ORDEN) PRG.f.herr[h] = true; G.creditos = { t0: G.rt }; guarda(); }); }
/* el castillo de arena de la playa (donde se ha subido el patito) */
function castilloDraw(x, z) { for (const [dx, w, h] of [[-30, 26, 30], [0, 34, 48], [30, 26, 30]]) box3({ x0: x + dx - w / 2, x1: x + dx + w / 2, y0: -h, y1: 0, z0: z - 14, z1: z + 14 }, { front: [226, 196, 140], left: [196, 166, 114], top: [240, 214, 160] });
  const p = PJ(x, -62, z), s = PS(z); ctx.fillStyle = 'rgb(220,50,50)'; ctx.fillRect(p[0], p[1] - 10 * s, 10 * s, 6 * s); ctx.fillStyle = '#3a2a18'; ctx.fillRect(p[0] - s, p[1] - 10 * s, s * 1.5, 14 * s); }
/* ---------- los encuentros: oleadas de gotas que caen del techo, saltan de la fuente o suben del río ---------- */
/* las olas se escriben con el nombre de cada enemigo: [tamaño, variante, de dónde sale (si no, el del encuentro)] */
const ENEM = { s: [GK.s, 'agua'], n: [GK.n, 'agua'], g: [GK.g, 'agua'], barro: [GK.n, 'barro'], barroG: [GK.g, 'barro'], granizo: [.6, 'granizo', 'cielo'],
  chorro: [GK.n, 'chorro'], nube: [1, 'nube'], charco: [GK.n, 'agua', 'charco'], becario: [1, 'becario', 'lado'] };
/* la primera vez que sale cada uno, una pista */
const PISTA = { chorro: '¡CHORRITOS! SALTA SU AGUA O DEVUÉLVELA DE UN GOLPE', granizo: '¡GRANIZO! RUEDA MUY DEPRISA: SALTA Y RÓMPELO', nube: '¡NUBARRÓN! PATADA EN EL AIRE (O MIGAS) PARA BAJARLO',
  barro: '¡GOTAS DE BARRO! MÁS DURAS, Y SU CHARCO FRENA', charco: '¡OJO CON LOS CHARCOS: ALGUNOS MIRAN!', becario: '¡BECARIOS DE SINERGIA! NO SE PARTEN: A GOLPES FUERTES' };
const ENCUENTROS = {
  entreno: { zona: 'cuartel', olas: [['n', 'n'], ['n', 'n', 's', 's']], de: 'tanque', titulo: ['ENTRENAMIENTO', 'J: GOLPE · K: SALTO · L: GIRO'],
    fin: () => decir([['tetera', '¡Bravo, cielo!', { happy: true }], ['rosa', 'No está mal. Tiene tres expedientes en el archivo (TAB).'], ['rosa', 'La fuente de la plaza, unos patitos perdidos y unas goteras en Molienda.'], ['ramiro', 'Cuac.']],
      () => decir([['rosa', 'Y tome: el mapa de las tuberías de A.G.U.A. Todas las alcantarillas de Almagre llevan a alguna parte.'], ['rosa', 'Las que ya conozca, claro. (M: EL MAPA)'], ['tetera', 'Por dentro huelen un poco, cielo. Tápese el pico.']],
        () => { PRG.f.mapa = true; cierraCaso('001'); G.hora = 10.5; G.pantalla = pantallaExpedientes; guarda();
          decir([['rosa', 'Su primer día ha terminado, Lagos. Ahora, a esperar a que suene el teléfono rojo.'], ['rosa', 'Mientras tanto, conozca Almagre. Y cuando quiera, duerma en su estanque: le avisaremos.'], ['narr', 'TIEMPO LIBRE. EL SIGUIENTE EXPEDIENTE LLEGA CUANDO DUERMAS EN EL ESTANQUE.']]); })) },
  fuente: { zona: 'plaza', olas: [['n', 'n', 'n'], ['n', 'chorro', 'n', 'chorro', 's']], de: 'fuente', titulo: ['LA FUENTE', '¡PELEA!'],
    fin: () => { PRG.f.fuenteGotas = true; guarda(); decir([['severino', 'Doy fe: se han ido. Pero la fuente sigue llorando.'], ['severino', '...Y ahora gruñe.', { wide: true }]], () => cine(ESC.leonSale(), () => empiezaEncuentro('leon'))); } },
  goteras: { zona: 'molienda', olas: [['charco', 'charco', 'n'], ['n', 'nube', 'n'], ['g', 'charco']], de: 'techo', titulo: ['GOTERAS', '¡PELEA!'],
    fin: () => { PRG.f.goteras = true; guarda(); decir([['valeria', '¡Ya no llueve! Ni siquiera esa nube de la cafetera.', { happy: true }], ['valeria', '...¿Vaporetta? ¿Por qué silbas así?', { wide: true }]], () => cine(ESC.vaporSale(), () => empiezaEncuentro('vapor'))); } },
  crecida: { zona: 'ribera', olas: [['barro', 'barro', 'n', 'barro'], ['granizo', 'granizo', 'granizo', 'chorro', 'g'], ['barroG', 'chorro', 'nube', 'barro', 'g']], de: 'rio', titulo: ['LA CRECIDA', '¡PELEA!'],
    fin: () => { PRG.f.crecidaOlas = true; guarda(); cine(ESC.reySale(), () => empiezaEncuentro('rey')); } },
  /* los jefes: una oleada de uno (y lo que él llame) */
  leon: { zona: 'plaza', olas: [['jefe:leon']], de: 'fuente', titulo: ['EL LEÓN DEL CAÑO', '¡PELEA!'], musica: 'jefe',
    fin: () => cine(ESC.leonCae(), () => { PRG.f.leon = true; guarda(); decir([['narr', 'LA LLAVE DE PASO SIGUE ABIERTA DEL TODO. ESTÁ DELANTE DEL PILÓN.']]); }) },
  olga: { zona: 'playa', olas: [['jefe:olga']], de: 'techo', titulo: ['OLGA LA OLA', '¡PELEA!'], musica: 'jefe',
    fin: () => cine(ESC.olgaCae(), () => { PRG.f.olga = true; PRG.f.pistaSilbato = true; guarda(); decir([['narr', 'EL PATITO YA PUEDE BAJAR DEL CASTILLO. Y OLGA HA DEJADO SU SILBATO EN LA ARENA: TIENE UNA GOTA GRABADA.']]); }) },
  vapor: { zona: 'molienda', olas: [['jefe:vapor']], de: 'techo', titulo: ['VAPORETTA', '¡PELEA!'], musica: 'jefe',
    fin: () => cine(ESC.vaporCae(), () => { PRG.f.vapor = true; PRG.f.pistaEtiqueta = true; G.R.hp = RAM.HP; guarda(); decir([['narr', 'EN EL DEPÓSITO DE VAPORETTA, UNA ETIQUETA: "REVISADA. G." Y UNA GOTA DIBUJADA.'], ['narr', 'HABLA CON VALERIA.']]); }) },
  hidrante: { zona: 'calle', olas: [['jefe:hidrante']], de: 'techo', titulo: ['DON HIDRANTE', '¡PELEA!'], musica: 'jefe',
    fin: () => cine(ESC.hidranteCae(), () => { PRG.f.hidrante = true; PRG.f.pistaTapa = true; G.hora = 23.2; guarda(); cierraCaso('006'); }) },
  riego: { zona: 'reserva', olas: [['nube', 'n', 'chorro'], ['chorro', 'nube', 'n', 's', 's'], ['g', 'chorro', 'nube']], de: 'techo', titulo: ['EL RIEGO', '¡PELEA!'],
    fin: () => { PRG.f.regaderaOlas = true; guarda(); decir([['hortensia', '¡Se han ido! Pero sigue lloviendo...', { wide: true }], ['hortensia', '...desde mi regadera.', { wide: true }]], () => cine(ESC.regaderaSale(), () => empiezaEncuentro('regadera'))); } },
  regadera: { zona: 'reserva', olas: [['jefe:regadera']], de: 'techo', titulo: ['DOÑA REGADERA', '¡PELEA!'], musica: 'jefe',
    fin: () => cine(ESC.regaderaCae(), () => { PRG.f.regadera = true; PRG.f.pistaRegadera = true; guarda(); decir([['narr', 'EN EL ASA DE DOÑA REGADERA, UNA GOTA GRABADA. HABLA CON HORTENSIA.']]); }) },
  telon: { zona: 'teatro', olas: [['n', 'n', 'chorro'], ['nube', 's', 's', 'n', 'chorro'], ['g', 'barro', 'nube']], de: 'techo', titulo: ['FUNCIÓN DE DIFUNTOS', '¡PELEA!'],
    fin: () => { PRG.f.telonOlas = true; guarda(); decir([['fermin', '¡Bravo! ¡Bravo! ...¿Y esa máscara que llora?', { wide: true }]], () => cine(ESC.tragediaSale(), () => empiezaEncuentro('tragedia'))); } },
  tragedia: { zona: 'teatro', olas: [['jefe:tragedia']], de: 'techo', titulo: ['DOÑA TRAGEDIA', '¡PELEA!'], musica: 'jefe',
    fin: () => cine(ESC.tragediaCae(), () => { PRG.f.tragedia = true; PRG.f.pistaEntrada = true; G.zonaOpt.teatro = {}; guarda(); decir([['narr', 'ENTRE LAS LÁGRIMAS, UNA ENTRADA DE TEATRO: FILA G. CON UNA GOTA EN EL SELLO. HABLA CON FERMÍN.']]); }) },
  rey: { zona: 'ribera', olas: [['jefe:rey']], de: 'rio', titulo: ['EL REY GOTÓN', '¡PELEA!'], musica: 'jefe',
    fin: () => cine(ESC.reyCae(), () => { PRG.f.crecida = true; PRG.f.rey = true; G.zonaOpt.ribera = { mud: .6 }; G.hora = 20.4; guarda(); decir([['narr', 'VUELVE AL CUARTEL: ROSA TE ESPERA.']]); }) },
};
function empiezaEncuentro(id, olas) {
  const E = ENCUENTROS[id] || { zona: G.zona, olas, de: 'techo', titulo: ['¡GOTERAS!', ''], fin: () => { G.R.hp = Math.min(RAM.HP, G.R.hp + 15); } };
  G.enc = { id, E, ola: -1, t0: G.t }; DIF.k = id === 'crecida' || id === 'rey' || id === 'telon' ? 1.25 : id === 'entreno' ? .7 : 1; DIF.atk = id === 'entreno' ? 1 : id === 'crecida' || id === 'telon' ? 3 : 2;
  /* antes de un jefe, Ramiro se sacude el agua: empieza con la vida entera */
  if (E.musica === 'jefe') { G.R.hp = RAM.HP; HPG = RAM.HP; }
  G.banner = { s1: E.titulo[0], s2: E.titulo[1], t0: G.t, t1: G.t + 2.2 }; sfxRound(); siguienteOla();
}
function siguienteOla() {
  const N = G.enc; N.ola++; const ola = N.E.olas[N.ola];
  ola.forEach((e, i) => G.spawnQ.push({ t: G.t + .9 + i * .5, e, de: N.E.de }));
}
function encuentroTick() {
  for (const q of G.spawnQ) if (!q.done && G.t >= q.t) { q.done = true; enemigoDe(q.e, q.de); }
  G.spawnQ = G.spawnQ.filter(q => !q.done);
  const N = G.enc; if (!N) return;
  /* un encuentro con «hasta» (proteger algo un rato): las oleadas vuelven a empezar hasta que se cumple, y entonces se evaporan todas */
  const ya = N.E.hasta && N.E.hasta(); if (ya) { G.spawnQ = []; for (const g of gotaVivas()) gotaMuere(g, 'evap', 1); }
  else { if (G.spawnQ.length || gotaVivas().length) return;
    if (N.ola < N.E.olas.length - 1 || N.E.hasta) { if (N.ola >= N.E.olas.length - 1) N.ola = -1; G.banner = { s1: N.E.hasta ? '¡MÁS GOTAS!' : `OLEADA ${N.ola + 2}`, s2: '', t0: G.t, t1: G.t + 1.2 }; siguienteOla(); return; } }
  G.enc = null; G.slow = .35; G.slowT = G.t; sfxOleada(); G.banner = { s1: '¡DESPEJADO!', s2: '', t0: G.t, t1: G.t + 1.6 }; N.E.fin();
}
/* un enemigo por su nombre (ver ENEM), con su pista la primera vez */
function enemigoDe(e, de) {
  if (e.startsWith('jefe:')) { const id = e.slice(5), R = G.R, Z = ZN(), D = JEFES[id], [x, z] = D.spawn ? D.spawn(R, Z) : [clamp(R.x + 340, Z.x0 + 100, Z.x1 - 100), R.z]; return jefeNew(id, x, z); }
  const [k, v, de2] = ENEM[e] || ENEM.n, B = PRG.f.bestiario || (PRG.f.bestiario = {}), id = e === 'charco' ? 'charco' : v;
  if (PISTA[id] && !B[id]) { B[id] = true; fxNota(PISTA[id], 2.6); }
  return gotaDe(k, de2 || de, v);
}
/* de dónde salen: del techo o del cielo (caen), de la fuente (saltan del pilón), del río (suben del agua), del tanque de la Tetera,
   o de un charco del suelo (se quedan tumbados, mirando) */
function gotaDe(k, de, v = 'agua') {
  const R = G.R, Z = ZN(), r = G.rng, side = r() < .5 ? -1 : 1;
  let x = clamp(R.x + side * (90 + r() * 180), Z.x0, Z.x1), z = Z.z0 + 20 + r() * (Z.z1 - Z.z0 - 40);
  if (de === 'fuente') { x = side * (120 + r() * 200); z = Math.min(Z.z1, 820); }
  if (de === 'rio') z = Z.z1 - r() * 60;
  if (de === 'tanque') { x = clamp(R.x + side * (120 + r() * 120), Z.x0 + 40, 300); }
  if (de === 'charco') { x = clamp(R.x + side * (170 + r() * 160), Z.x0 + 40, Z.x1 - 40); z = clamp(R.z + (r() - .5) * 80, Z.z0, Z.z1); }
  if (v === 'nube') { x = clamp(R.x + side * (260 + r() * 100), Z.x0, Z.x1); z = clamp(R.z, Z.z0, Z.z1); }
  if (de === 'lado') { x = clamp(R.x + side * (520 + r() * 160), Z.x0 + 20, Z.x1 - 20); }   // llegan andando desde un lado (los becarios)
  const g = gotaNew(x, z, k, { drop: de !== 'charco' && de !== 'lado', v }); g.side = Math.sign(x - R.x) || 1;
  if (de === 'charco') gotaSet(g, 'puddle');
  else if (v !== 'nube' && (de === 'fuente' || de === 'rio')) { g.y = 60 + r() * 60; g.vy = 420; }
  return g;
}
/* las goteras sueltas: de vez en cuando, por la calle, cae algo (cuando ya eres agente); cada zona tiene sus visitas */
const SUELTAS = { plaza: [['n', 'chorro'], ['n', 'n', 's']], calle: [['charco', 'charco', 'n'], ['n', 'n']], parque: [['nube', 'n'], ['n', 'n', 's']],
  playa: [['granizo', 'granizo', 'granizo'], ['nube', 'granizo', 'granizo']], ribera: [['barro', 'barro'], ['barro', 'n', 's']] };
function goterasSueltas(dt) {
  if (PRG.casos['001'] !== 'cerrado' || ZN().interior || G.zona === 'isla' || G.enc || enDialogo() || G.zona === 'ribera' && casoHoy() === '008' && !PRG.f.crecida) return;
  G.goteraT = (G.goteraT ?? 55) - dt;
  if (G.goteraT <= 0) { G.goteraT = 70 + G.rng() * 60; const L = SUELTAS[G.zona] || [['n', 'n']]; empiezaEncuentro('gotera', [L[Math.floor(G.rng() * L.length)]]); }
}
/* la pantalla de misión del cuartel: los expedientes del año, con su estado (cuScreen admite una función que pinta) */
function pantallaExpedientes(g, w, h, t) {
  g.textAlign = 'left'; g.font = '700 16px "Space Mono", ui-monospace, monospace'; g.fillStyle = 'rgb(140,240,220)'; g.fillText('EXPEDIENTES DEL AÑO', 18, 18);
  CASOS.filter(C => !C.episodio).forEach((C, i) => { const st = PRG.casos[C.id], y = 42 + i * 21, on = st === 'abierto' && Math.floor(t * 2) % 2;
    g.fillStyle = st === 'bloqueado' ? 'rgba(140,240,220,.25)' : st === 'cerrado' ? 'rgba(140,240,220,.55)' : 'rgb(200,255,240)'; g.font = '700 13px "Space Mono", ui-monospace, monospace';
    g.fillText(`${C.id}  ${st === 'bloqueado' ? '········' : C.titulo}`, 18, y);
    g.textAlign = 'right'; g.fillStyle = st === 'cerrado' ? 'rgb(255,120,100)' : on ? 'rgb(255,230,120)' : 'rgba(255,230,120,.6)'; g.fillText(st === 'cerrado' ? 'CERRADO' : st === 'abierto' ? 'ABIERTO' : '', w - 18, y); g.textAlign = 'left'; });
  g.textAlign = 'center';
}
