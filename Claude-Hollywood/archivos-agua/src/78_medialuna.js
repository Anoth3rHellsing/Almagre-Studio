/* =====================================================================
   ARCHIVOS DE A.G.U.A. · EPISODIO 2: FRECUENCIA MEDIALUNA (después de «Licencia para graznar»)
   La película es la primera historia triste de Almagre y no tiene villano: aquí Ramiro es quien echa una mano.
     el prólogo  Ciudad Rejilla a las 23:58, la cabina de Radio Chicle (el contador en cero, el becario: «Reestructuración»),
                 el autobús «hasta donde llegue», el contenedor de la calle Almagre al amanecer y Doña Paz («aquí nadie se
                 queda en la calle»); luego el teléfono rojo: lleva una semana lloviendo y la chica quiere una antena.
     las piezas  Lola necesita tres (cobre, una válvula, una varilla): Teo (que es de cobre, y no), Molienda (la válvula de
                 repuesto de Vaporetta, tras unas goteras) y Fermín (la antena de su tele: una semana sin sustos).
                 Con dos, la calle se llena de nubarrones.
     el tejado   Lola suelda y la antena sube (la barra rosa); si una gota llega al soldador, ¡PUF! y baja. Al acabar,
                 DOÑA BORRASCA: siete días lloviendo y nadie la mira. Rayos (círculos), chaparrón (franja), granizo, viento
                 y nubarrones; tras los rayos se queda sin chispa y baja: ahí.
     el final    la primera emisión (0 → 1 oyente: Doña Paz), Almagre escucha (Molienda, el estanque, el hotel completo),
                 el neón RADIO MEDIALUNA 88.8 y, en Rejilla, el becario: «...Temazo».
   Al acabar: la azotea abierta con la antena (y la lavadora del hotel, el jefe secreto), Lola en el 88.8.
   PRG.f: mLola, mPiezas [], mCalle, mSubir, mAntena, mBorrasca · ML.prog: lo que lleva soldado (0…1).
   ===================================================================== */
EPISODIOS.E2 = 'medialuna';
CASOS.push({ id: 'E2', episodio: true, titulo: 'FRECUENCIA MEDIALUNA', fecha: 'UNA SEMANA DE LLUVIA', lugar: 'EL HOTEL MEDIALUNA · LA AZOTEA', resumen: 'Una radio sin oyentes. Un hotel donde nadie se queda en la calle.' });
const ML = { prog: 0, puf: -9 };
const EN_E2 = () => casoHoy() === 'E2';
/* ---------- los sitios del prólogo (solo salen en las cinemáticas): Ciudad Rejilla y la cabina de Radio Chicle ---------- */
Object.assign(ZONAS, {
  rejilla: { nombre: 'CIUDAD REJILLA', sub: 'SINERGIA S.A.', x0: -1200, x1: 1800, z0: 500, z1: 760, cam: { zc: 600, zoom: 1.4, yc: -110, sy: 120 }, cx: [-600, 1200], amb: 'calle', musica: null, pinta: 'rejilla',
    draw: (t, items) => { drawRejilla(t, { lolaWin: true, items }); lluviaEncima(t, 1); } },
  cabina: { nombre: 'RADIO CHICLE', sub: 'CIUDAD REJILLA', interior: true, x0: -300, x1: 300, z0: 300, z1: 700, cam: { zc: 600, zoom: 1.4, yc: -110, sy: 0 }, cx: [0, 0], amb: 'cuartel', musica: null, pinta: 'rejilla',
    draw: (t, items) => drawCabina(t, { ...(G.zonaOpt.cabina || { onAir: true }), items: put_ => { put_(CB.SEAT.z + 2, () => stool(CB.SEAT.x, CB.SEAT.z + 4, 46)); put_(CB.DESK.z0 - 1, () => micArm(CB.SEAT.x + 30, 96, CB.DESK.z1 + 10)); items(put_); } }) },
});
PINTURAS.rejilla = ['ENCENDIENDO CIUDAD REJILLA (BAJO LA LLUVIA)', [() => rejillaPaint(), () => cabinaPaint()]];
/* ---------- la lluvia de la semana: encima de lo pintado, en la calle y en los sitios al aire libre ---------- */
function lluviaEncima(t, k = 1, col = '200,210,236') {
  if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
  for (const [n, sp, len, a, w] of [[90, 900, 22, .18, .8], [60, 1300, 34, .26, 1.1], [26, 1800, 60, .32, 1.6]]) { ctx.strokeStyle = `rgba(${col},${a * k})`; ctx.lineWidth = w * U * 1.4; ctx.beginPath();
    for (let i = 0; i < n; i++) { const x = (hsh(i, sp) * W + t * sp * .06 * U) % (W + 100) - 50, y = ((hsh(i, sp + 1) * H + t * sp * U) % (H + 80)) - 40; ctx.moveTo(x, y); ctx.lineTo(x - len * .1 * U, y + len * U); } ctx.stroke(); }
  ctx.restore(); T0();
}
const LLUEVE_AQUI = ['calle', 'plaza', 'parque', 'ribera', 'playa', 'azotea'];
function climaVelo(zona) { if (EN_E2() && !PRG.f.mBorrasca && LLUEVE_AQUI.includes(zona)) lluviaEncima(G.rt, zona === 'azotea' ? 1 : .7); }
/* ---------- el día del episodio: el prólogo de la película y el teléfono rojo ---------- */
const LOLA_X = AZ.CRATE.x + 86, LOLA_Z = AZ.CRATE.z;   // en la azotea, junto al kit (mira hacia él)
const lolaBaila = (t, f = {}) => { const beat = Math.floor(t * 132 / 60) % 2; return { phones: true, happy: beat === 0, sing: beat === 1, blink: (t * .45) % 1 < .05, ...f }; };
DIAS.E2 = { hora: 8.2, est: '', equipo: ['migas', 'fedora', 'paraguas', 'silbato', 'pan'], alAbrir: () => { asegura('hotel'); },
  planos: () => [
    { d: 7.2, zona: 'rejilla', hora: 23.97, x: 300, musica: null, cam: t => camKeys(t, [[0, { x: 300, y: -170, zoom: .8, ty: 140 }], [1.2, { x: 300, y: -170, zoom: .8, ty: 140 }], [7.0, { x: 0, y: -4215, zoom: 3.6, ty: 0 }]]),
      fx: [[.1, sfxLluvia], [3.4, sfxLluvia]], subs: [[.5, 'narr', 'CIUDAD REJILLA, DE SINERGIA S.A. LAS 23:58. LLUEVE.'], [4.0, 'narr', 'ARRIBA DEL TODO, UNA SOLA VENTANA ROSA.']] },
    { d: 9.4, zona: 'cabina', x: 0, zoom: 1.4, zc: 600, yc: -110, sy: 0, musica: 'chicle', al: () => { G.zonaOpt.cabina = { onAir: true, listeners: 0, desk: { music: true, spin: true, lines: () => false } }; },
      actores: t => [aDibuja(CB.SEAT.z, () => pxDraw('lola', t < 4.4 || t > 6.6 ? lolaBaila(t) : { phones: true, wide: true }, CB.SEAT.x, CB.SEAT.y + (t < 4.4 ? Math.abs(Math.sin(t * PI * 132 / 60)) * 4 : 0), CB.SEAT.z, { rot: t < 4.4 ? Math.sin(t * PI * 132 / 60) * .06 : 0 }))],
      subs: [[.4, 'lola', '¡Holiii, Rejilla! Esto es Radio Chicle... ¡y esto es un temazo!', { happy: true }], [4.6, 'lola', '...¿Hola? ¿Alguien?', { wide: true }], [6.8, 'lola', 'Seguro que están todos dormidos. Literal.', { happy: true }]] },
    { d: 9.2, zona: 'cabina', x: -60, zoom: 1.6, zc: 560, yc: -80, sy: 10, musica: null,
      actores: t => { const C = G.zonaOpt.cabina || (G.zonaOpt.cabina = {}); Object.assign(C, { onAir: t < 7.8, ledOff: t > 7.8, listeners: 0, desk: { music: false, spin: false, lines: () => false } });
        const bx = lerp(-420, -150, sm(clamp(t / 1.6))), bz = lerp(390, 470, sm(clamp(t / 1.6)));
        return [aDibuja(CB.SEAT.z, () => pxDraw('lola', { phones: t < 7, wide: t > 2.6 && t < 4.6, sad: t > 4.6, tears: t > 8, blink: (t * .45) % 1 < .05 }, CB.SEAT.x, CB.SEAT.y, CB.SEAT.z, {})),
          aDibuja(bz, () => { pxShadow('becario', bx, bz, 0); pxDraw('becario', { legL: t < 1.6 ? Math.floor(t * 8) % 2 * 2 : 0 }, bx, 0, bz, {}); })]; },
      fx: [[7.8, () => sfxNo()]],
      subs: [[.6, 'becario', 'Señorita Frecuencia. Reestructuración.'], [2.8, 'lola', '¿Y mis oyentes?', { wide: true }], [4.6, 'becario', 'Cero, señorita. Nadie la escucha.'], [6.8, 'lola', '...Me despido, por si acaso.', { sad: true }]] },
    { d: 7.0, negro: true, musica: null, actores: t => [aDibuja(0, () => busInterior(t, { rain: 1, face: { sad: t < 4, blink: t > 5.4, sleep: t > 5.6 } }))], fx: [[.2, sfxEstatica], [2.6, sfxEstatica]],
      subs: [[.4, 'narr', 'UN AUTOBÚS NOCTURNO. 3,40 EN MONEDAS. EL BILLETE DICE: «HASTA DONDE LLEGUE».'], [3.8, 'lola', 'Hasta donde llegue. Me gusta cómo suena.', { sad: true }]] },
    { d: 3.8, negro: true, musica: 'medialuna', fx: [[0, sfxEstatica]], card: { s1: 'FRECUENCIA MEDIALUNA', s2: 'EPISODIO 2 · UNA SEMANA DE LLUVIA', t0: .2, col: '#ff8cc6' } },
    { d: 7.4, zona: 'calle', hora: 6.2, x: HX - 760, zoom: 2.0, zc: 660, sy: 100, musica: null,
      actores: t => { const lx = lerp(HX - 1300, HX - 840, sm(clamp(t / 2.6))); return [aDibuja(560, () => dumpster(HX - 700, 560, t > 2.8)), aDibuja(640, () => { if (t > 3.6) kitBox(HX - 800, lerp(80, 30, clamp((t - 3.6) / .6)), 640, t, { ant: .3 }); }),
        aNpc('lola', lx, 630, { wide: t > 2.8 && t < 3.6, happy: t > 4.4, legL: t < 2.6 ? Math.floor(t * 8) % 2 * 2 : 0 })]; },
      fx: [[2.8, sfxPuerta]], subs: [[.4, 'narr', 'ALMAGRE. LAS 6:10. UNA CALLE QUE NO CONOCE.'], [4.4, 'lola', 'Hola, preciosa. ¿También te tiraron?', { happy: true }]] },
    { d: 11.2, zona: 'hotel', x: 0, zoom: 1.9, zc: 560, sy: 100, musica: null,
      actores: t => [aNpc('lola', -160, 520, { sad: t < 3, happy: t > 5.6, wide: t > 3 && t < 4 }), aDibuja(521, () => kitBox(-110, 30, 521, t, { ant: .3 })), aNpc('paz', HL.PAZ.x, HL.PAZ.z, { happy: t > 3 }, { y: HL.PAZ.y, flip: true })],
      fx: [[.2, sfxCoge]], subs: [[.3, 'lola', 'Tengo cero dólares. Y una radio rota. Bueno, dos, contándome a mí.', { sad: true }], [3.6, 'paz', '¿De radio? ¡Ay, mija!', { happy: true }],
        [5.6, 'paz', 'Habitación siete. Pagas cuando puedas. Aquí nadie se queda en la calle.', { happy: true }]] },
  ],
  cuartel: [['rosa', 'Lagos. Lleva una semana lloviendo, y en el Hotel Medialuna hay una huésped nueva.'], ['rosa', 'Una radio. Sin oyentes, sin frecuencia y sin un céntimo. Quiere poner una antena en el tejado.'],
    ['tetera', 'Con este tiempo, las gotas no la dejan ni soldar, cielo. Échele una mano.', { happy: true }], ['rosa', 'No es un caso, Lagos. ...Pero vaya.']] };
/* ---------- las piezas de la antena y el objetivo ---------- */
const PIEZAS_ML = [{ id: 'cobre', nombre: 'UN ROLLO DE CABLE DE COBRE', pista: 'COBRE (TEO)', zona: 'estudio' }, { id: 'valvula', nombre: 'UNA VÁLVULA DE REPUESTO', pista: 'VÁLVULA (MOLIENDA)', zona: 'molienda' },
  { id: 'varilla', nombre: 'UNA VARILLA DE ANTENA', pista: 'VARILLA (FERMÍN)', zona: 'piso' }];
const piezasML = () => PRG.f.mPiezas || (PRG.f.mPiezas = []);
const faltanML = () => PIEZAS_ML.filter(p => !piezasML().includes(p.id));
function damePiezaML(id) { const P = piezasML(); if (P.includes(id)) return; P.push(id); sfxCoge(); fxNota(`${PIEZAS_ML.find(p => p.id === id).nombre} (${P.length}/3)`, 2.2); guarda(); }
function objetivoMedialuna() {
  const F = PRG.f, n = piezasML().length;
  if (!F.mLola) return G.zona === 'hotel' ? 'HABLA CON LOLA, EN LA RECEPCIÓN' : 'VE AL HOTEL MEDIALUNA (AL FINAL DE LA CALLE ALMAGRE)';
  if (n < 3) return `PIEZAS DE LA ANTENA ${n}/3: ${faltanML().map(p => p.pista).join(' · ')}`;
  if (!F.mSubir) return 'VUELVE AL HOTEL: LOLA TE ESPERA CON LAS PIEZAS';
  if (!F.mAntena) return G.enc ? `PROTEGE A LOLA MIENTRAS SUELDA · ANTENA ${Math.round(clamp(ML.prog) * 100)} %` : 'SUBE A LA AZOTEA: LOLA VA A MONTAR LA ANTENA';
  return 'DOÑA BORRASCA, SOBRE LA ANTENA';
}
/* las zonas con algo que hacer (la «!» del mapa) */
function mapaObjetivosML(S) {
  const F = PRG.f; if (!EN_E2()) return;
  if (!F.mLola || (piezasML().length === 3 && !F.mSubir)) S.add('hotel');
  else if (piezasML().length < 3) for (const p of faltanML()) S.add(p.zona);
  else S.add('hotel');
}
/* ---------- lo que hay en cada sitio durante el episodio (y después) ---------- */
function medialunaCosas(L) {
  const F = PRG.f, z = G.zona, e2 = EN_E2(), hecho = EPIS_HECHO('medialuna');
  const cambia = (who, accion) => { const c = L.find(c => c.who === who); if (c) c.accion = accion; };
  if (z === 'hotel' && e2 && !F.mSubir) {
    L.push(npc('lola', -170, 470, { happy: piezasML().length === 3, sad: !F.mLola }, { accion: hablaLolaHotel }));
    L.push({ x: -120, z: 470, label: '', actor: { z: 471, draw: () => kitBox(-120, 30, 471, G.rt, { ant: .3 }) } });
    cambia('paz', () => decir(F.mLola ? [['paz', 'Pregunta por la calle, cielo. Aquí todo el mundo tira algo que a otro le sirve.'], ['paz', 'Y llévate el paraguas, que cae a mares.']] : [['paz', 'La chica de la habitación siete es de radio, como yo de pequeña. Háblale, anda.', { happy: true }]]));
  }
  if (z === 'hotel' && hecho) cambia('paz', () => decir([['paz', '¡Completo, cielo! ¡Por primera vez en veinte años!', { happy: true }], ['paz', 'Y la radio de abajo ya no suena a vieja: suena a Lola.', { happy: true }]]));
  if (z === 'estudio' && e2 && F.mLola && !piezasML().includes('cobre'))
    L.push(npc('teo', 200, 480, { clogs: true }, { accion: () => decir([['teo', '¡Ramiro! ¿Cobre, dices? ...Yo soy de cobre.', { wide: true }], ['ramiro', 'Cuac.'], ['teo', 'Ni hablar. Pero el extractor de la cocina se quedó con un rollo de cable de sobra. Llévatelo.', { happy: true }]], () => damePiezaML('cobre')) }));
  if (z === 'molienda' && e2 && F.mLola && !piezasML().includes('valvula'))
    cambia('valeria', () => decir([['valeria', '¿Una válvula? Vaporetta tiene una de repuesto... pero no presta nada.'], ['valeria', 'Y encima, con tanta lluvia, ¡vuelven las goteras!', { wide: true }], ['narr', '¡DEL TECHO DE MOLIENDA CAEN GOTAS CON CARA!']], () => empiezaEncuentro('mMolienda')));
  if (z === 'piso' && e2 && F.mLola && !piezasML().includes('varilla'))
    cambia('fermin', () => decir([['fermin', '¿La antena de mi tele? ¡Pero sin tele no me asusto con las de miedo!', { wide: true }], ['ramiro', 'Cuac.'], ['fermin', '...Bueno. A lo mejor me viene bien una semana sin sustos.'], ['narr', 'FERMÍN DESENROSCA LA ANTENA DE CONEJO DE SU TELE. LE TIEMBLA UN POCO LA MANO.']], () => damePiezaML('varilla')));
  if (z === 'azotea') {
    const i = L.findIndex(c => c.who === 'lola'); if (i >= 0) L.splice(i, 1);
    if (e2 && F.mSubir) {
      L.push({ x: LOLA_X, z: LOLA_Z, who: 'lola', label: 'HABLAR CON LOLA', accion: () => decir(F.mAntena ? [['lola', '¡Esa nube nos mira, pato! Literal, nos mira.', { wide: true }]] : [['lola', '¡Tú las gotas, yo el soldador! Literal, equipo.', { happy: true }]]), actor: { z: LOLA_Z, draw: lolaSoldando } });
      L.push(npc('paz', AZ.CHAIR.x, AZ.CHAIR.z + 10, { happy: true }, { y: 30, label: 'HABLAR CON DOÑA PAZ', accion: () => decir([['paz', 'Yo vigilo el termo de la tila, cielo. Tú vigila el cielo.', { happy: true }]]) }));
    }
    if (hecho) L.push({ x: LOLA_X, z: LOLA_Z, who: 'lola', label: 'HABLAR CON LOLA', actor: { z: LOLA_Z, draw: () => pxDraw('lola', lolaBaila(G.rt, { happy: true }), LOLA_X, 0, LOLA_Z, { flip: true, rot: Math.sin(G.rt * 4.4) * .05 }) },
      accion: () => decir([['lola', '¡Radio Medialuna, 88.8! ¿Quieres pedir una canción, pato?', { happy: true, phones: true }], ['ramiro', 'Cuac.'], ['lola', '¡Marchando «Cuac» en versión extendida! Literal.', { happy: true, phones: true }]]) });
  }
}
function hablaLolaHotel() {
  const F = PRG.f;
  if (!F.mLola) return decir([['lola', '¡Un pato con gabardina! ¿Eres de la radio?', { wide: true }], ['ramiro', 'Lagos. Ramiro Lagos.'], ['lola', 'Literal, me encanta.', { happy: true }],
    ['lola', 'Para que esto vuelva a sonar me faltan tres cosas: un cable de cobre, una válvula y una varilla para la antena.'], ['paz', 'Pregunta por la calle, cielo. Aquí todo el mundo tira algo que a otro le sirve.', { happy: true }]],
    () => { F.mLola = true; piezasML(); guarda(); });
  if (piezasML().length < 3) return decir([['lola', `Me faltan: ${faltanML().map(p => p.nombre.toLowerCase()).join(', ')}. ¡Tú puedes, pato!`, { happy: true }]]);
  decir([['lola', '¡Las tres! ¡Literal, las tres!', { happy: true }], ['paz', 'Pues al tejado, mija. La llave de la azotea está debajo del felpudo.', { happy: true }], ['narr', 'LA PUERTA DE LA AZOTEA ESTÁ ABIERTA (ARRIBA, A LA DERECHA DE LA RECEPCIÓN).']],
    () => { F.mSubir = true; G.hora = Math.max(G.hora, 20.4); guarda(); });
}
/* Lola soldando junto al kit: chispas, la barra de la antena y el hollín si le ha caído una gota */
function lolaSoldando() {
  const t = G.rt, puf = t - ML.puf < 1.4, suelda = G.enc && G.enc.id === 'mAntena';
  pxShadow('lola', LOLA_X, LOLA_Z, 0); pxDraw('lola', { wide: puf, happy: !puf && PRG.f.mAntena, blink: (t * .45) % 1 < .05 }, LOLA_X, 0, LOLA_Z, { flip: true });
  if (suelda && !puf) { const s = Math.max(1, Math.round(cellAt(LOLA_Z) * .8)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < 6; i++) { const k = Math.floor(t * 14) + i, p = devAt(AZ.CRATE.x + 14 + (hsh(k, 1) - .5) * 30, 64 + hsh(k, 2) * 26, LOLA_Z - 2); ctx.fillStyle = ['#fff4b0', '#ffb050', '#b4dcff'][k % 3]; ctx.fillRect(Math.round(p[0]), Math.round(p[1]), s, s); }
    ctx.restore(); T0(); if (Math.floor(t * 6) % 3 === 0) LGF(...PJ(AZ.CRATE.x + 14, -70, LOLA_Z), 40 * PS(LOLA_Z), '255,220,140', .5); }
  if (suelda || (EN_E2() && !PRG.f.mAntena)) barraAntena(LOLA_X - 40, LOLA_Z);
}
function barraAntena(x, z) {
  const p0 = devAt(x, 150, z), w = Math.round(H * .17), p = [clamp(p0[0], w / 2 + 12, W - w / 2 - 12), clamp(p0[1], H * .2, H * .7)], h = Math.max(4, Math.round(H * .012)), q = hpx(.9);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(p[0] - w / 2 - 2, p[1] - 2, w + 4, h + 4); ctx.fillStyle = '#3a2a3a'; ctx.fillRect(p[0] - w / 2, p[1], w, h);
  ctx.fillStyle = G.rt - ML.puf < .5 ? '#ff5050' : '#ff8cc6'; ctx.fillRect(p[0] - w / 2, p[1], Math.round(w * clamp(ML.prog)), h);
  txt(`ANTENA ${Math.round(clamp(ML.prog) * 100)} %`, p[0], p[1] - 9 * q, q, '#ff8cc6', { align: 'c' }); ctx.restore(); T0();
}
/* lo que pasa al entrar: la calle con dos piezas (nubarrones), la azotea (la antena y Doña Borrasca, también tras caer) */
function medialunaAlEntrar(z) {
  const F = PRG.f; if (!EN_E2()) return;
  if (z === 'calle' && piezasML().length >= 2 && !F.mCalle && !G.enc) decir([['narr', 'EL CIELO SE PONE NEGRO. LA LLUVIA TRAE COMPAÑÍA.']], () => empiezaEncuentro('mCalle'));
  if (z === 'azotea' && F.mSubir && !F.mAntena && !G.enc) { if (!F.mTejado) cine(ESC.mTejado(), () => { F.mTejado = true; llegaTrasCine(); guarda(); empiezaEncuentro('mAntena'); }); else decir([['lola', '¡Volviste! Sigo soldando. ¡Que no me llueva!', { happy: true }]], () => empiezaEncuentro('mAntena')); }
  if (z === 'azotea' && F.mAntena && !F.mBorrasca && !G.enc) cine(ESC.borrascaSale(), () => empiezaEncuentro('borrasca'));
}
/* cada paso: mientras se suelda, la antena sube; las gotas van a por el soldador y, si llegan, ¡PUF! */
function medialunaTick(dt) {
  if (!G.enc || G.enc.id !== 'mAntena') return false;
  ML.prog = Math.min(1, ML.prog + dt / 38);
  for (const g of gotaVivas()) { if (g.v === 'jefe' || g.v === 'nube' || g.st === 'dead') continue;
    if (g.st === 'idle' && g.y <= 1) { const dx = LOLA_X - g.x, dz = LOLA_Z - g.z, d = Math.hypot(dx, dz) || 1; g.x += dx / d * 48 * dt; g.z += dz / d * 30 * dt; }
    if (Math.abs(g.x - LOLA_X) < 60 && Math.abs(g.z - LOLA_Z) < 44 && g.y < 30) { gotaMuere(g, 'evap', 1); ML.prog = Math.max(0, ML.prog - .1); ML.puf = G.rt; sfxPuff(); sacude(4); fxOno('¡PUF!', LOLA_X, 110, LOLA_Z, '#cccccc', 1); fxOno('¡MI SOLDADOR!', LOLA_X, 140, LOLA_Z, '#ff8cc6', .9); } }
  return false;
}
/* el final: el epílogo, el sello y lo que se abre */
function finEpisodioMedialuna() {
  const F = PRG.f; llegaTrasCine(); (F.epis || (F.epis = {})).medialuna = 'hecho'; G.zonaOpt = {}; ML.radio = undefined; cierraCaso('E2'); G.hora = 22.8; guarda();
  decir([['narr', 'EPISODIO 2 CERRADO. RADIO MEDIALUNA SUENA EN TODA ALMAGRE, EN EL 88.8.'], ...(F.secretos.lavadora ? [] : [['narr', 'AQUÍ ARRIBA, LA LAVADORA DEL HOTEL TIEMBLA SOLA. DICE QUE LE FALTAN CALCETINES...']])]);
}
/* ---------- los encuentros del episodio ---------- */
Object.assign(ENCUENTROS, {
  mMolienda: { zona: 'molienda', olas: [['n', 'n', 's'], ['nube', 'n', 's', 's']], de: 'techo', titulo: ['¡GOTERAS EN MOLIENDA!', 'OTRA VEZ'],
    fin: () => decir([['valeria', '¡Fuera goteras! Y mira lo que ha escupido Vaporetta del susto...', { happy: true }], ['narr', 'UNA VÁLVULA DE LATÓN, BRILLANTE.'], ['valeria', 'Dile a la chica de la radio que ponga algo para bailar.', { happy: true }]], () => damePiezaML('valvula')) },
  mCalle: { zona: 'calle', olas: [['nube', 'n', 'n'], ['granizo', 'n', 'nube', 's', 's']], de: 'cielo', titulo: ['¡LLUEVE A CÁNTAROS!', 'Y LAS GOTAS TIENEN CARA'],
    fin: () => { PRG.f.mCalle = true; guarda(); } },
  mAntena: { zona: 'azotea', olas: [['n', 'n', 's'], ['nube', 'n', 's', 's'], ['n', 'n', 'granizo'], ['g', 'n', 's'], ['nube', 'n', 'n', 's']], de: 'cielo', titulo: ['¡QUE NO LE LLUEVA AL SOLDADOR!', 'PROTEGE A LOLA'], musica: 'chicle',
    hasta: () => ML.prog >= 1, fin: () => { PRG.f.mAntena = true; G.R.hp = RAM.HP; guarda(); cine(ESC.borrascaSale(), () => empiezaEncuentro('borrasca')); } },
  borrasca: { zona: 'azotea', olas: [['jefe:borrasca']], de: 'cielo', titulo: ['DOÑA BORRASCA', '¡PELEA!'], musica: 'jefe',
    fin: () => cine(ESC.borrascaCae(), () => { PRG.f.mBorrasca = true; G.R.hp = RAM.HP; guarda(); cine(ESC.mEmision(), finEpisodioMedialuna); }) },
});
/* ======================================================================
   DOÑA BORRASCA (jefe): el nubarrón de toda la semana, enorme, con cara. Flota sobre la azotea y llueve sin parar.
   Rayos (círculos rojos: fuera de ellos, o el paraguas) y, después, se queda SIN CHISPA y baja: ahí. Chaparrón (una franja
   a lo ancho, se sale de lado), granizo en arco, un golpe de viento que empuja y, en la fase 2, más nubarrones.
   ====================================================================== */
const MOV_RAYOS = (o = {}) => ({ av: o.av ?? 1.1, dur: .5, despues: o.despues,
  ini: (g, R, Z) => { g.gs = [[R.x, R.z]]; const n = g.fase === 2 ? (o.n2 ?? 4) : (o.n ?? 2); for (let i = 0; i < n; i++) g.gs.push([clamp(R.x + (G.rng() - .5) * 600, Z.x0 + 40, Z.x1 - 40), clamp(R.z + (G.rng() - .5) * 200, Z.z0, Z.z1)]); g.hitR = false; },
  aviso: g => { for (const [x, z] of g.gs) peligro({ t: 'circ', x, z, r: 64 }); },
  run(g, dt, R) { if (g.stT < dt * 1.5) { sfxTrueno(); sacude(10); }
    for (const [x, z] of g.gs) { peligro({ t: 'circ', x, z, r: 64 }); if (!g.hitR && R.alive && Math.hypot(R.x - x, (R.z - z) * 2.4) < 72 && R.y < 90 && ramRecibe(R, o.dmg ?? 11, Math.sign(R.x - x) || 1, { down: true })) { g.hitR = true; fxOno('¡ZZZAP!', R.x, 90, R.z, '#fff6a0', 1); } } },
  dibuja: (g, u) => rayosDraw(g, u) });
const MOV_CHAPARRON = (o = {}) => ({ av: o.av ?? 1.0, dur: .9, despues: o.despues, ini: (g, R, Z) => { g.tx = clamp(R.x, Z.x0 + 100, Z.x1 - 100); g.hitR = false; },
  aviso: (g, R, Z) => peligro({ t: 'rect', x0: g.tx - (o.ancho ?? 120), x1: g.tx + (o.ancho ?? 120), z0: Z.z0 - 20, z1: Z.z1 + 20 }),
  run(g, dt, R, Z, u) { const P = { t: 'rect', x0: g.tx - (o.ancho ?? 120), x1: g.tx + (o.ancho ?? 120), z0: Z.z0 - 20, z1: Z.z1 + 20 }; peligro(P); if (g.stT < dt * 1.5) sfxLluvia();
    if (!g.hitR && u > .25 && R.alive && R.x > P.x0 && R.x < P.x1 && R.y < 60 && ramRecibe(R, o.dmg ?? 10, Math.sign(R.x - g.tx) || 1, { down: true })) { g.hitR = true; fxOno('¡CHAPARRÓN!', R.x, 80, R.z, '#bfe8ff', 1); } },
  dibuja: (g, u) => cortinaLluvia(g.tx, o.ancho ?? 120, u) });
const MOV_VIENTO = (o = {}) => ({ av: o.av ?? .6, dur: o.dur ?? 2.4, despues: o.despues, ini: (g, R) => { g.vdir = Math.sign(R.x - g.x) || 1; sfxSwing(2); },
  run(g, dt, R) { if (R.alive && !R.paraguas && R.st !== 'down' && R.st !== 'getup') { R.x += g.vdir * (o.vel ?? 170) * dt; zonaLimita(R); } },
  dibuja: (g, u) => vientoDraw(g, u) });
JEFES.borrasca = { voz: { base: 98, onda: 'sawtooth' }, cara: f => nubeCanvas({ angry: !f.happy, wide: f.wide, talk: f.talk || f.quack, hit: !!f.x, osc: !f.happy }), spawn: (R, Z) => [clamp(R.x + 300, Z.x0 + 220, Z.x1 - 220), clamp(R.z, Z.z0 + 40, Z.z1 - 40)],
  nombre: 'DOÑA BORRASCA', lema: 'SIETE DÍAS LLOVIENDO Y NADIE LA MIRA', hp: 320, k: 1.7, w: 70, h: 110, sombra: 40, clonk: '¡PLOF!', clonkF: 1, fase2: '¡DOÑA BORRASCA SE PONE ELÉCTRICA!', dist: 200, vel: 120, simetrico: true,
  golpes: { rayos: MOV_RAYOS({ n: 2, n2: 4, dmg: 11, despues: 'descargada' }), chaparron: MOV_CHAPARRON({ dmg: 10 }), granizo: MOV.arcos({ n: 4, n2: 6, sep: 100, r: 42, dmg: 7, h: 320, sfx: () => sfxPlic() }),
    viento: MOV_VIENTO({ vel: 170 }), nubes: MOV.llamada({ e: ['nube', 'n'], de: 'cielo', ono: '¡MÁS NUBES!' }) },
  ciclo: ['granizo', 'chaparron', 'rayos', 'granizo', 'rayos'], ciclo2: ['viento', 'rayos', 'nubes', 'chaparron', 'rayos', 'granizo'], flojo: { descargada: 2.6 }, textoFlojo: { descargada: '¡SIN CHISPA!' },
  vul: g => g.st === 'descargada', update: (g, dt, R, toR, Z) => { jefeMovil(g, dt, R, toR, Z); g.x = clamp(g.x, Z.x0 + 220, Z.x1 - 220); },   // dentro del tejado (y de la cámara)
  alAvisar(g, m) { if (m === 'nubes' && gotaVivas().length > 3) gotaSet(g, 'rayos_av', { mov: 'rayos' }); if (m === 'rayos') sfxTrueno(.4); },
  actor(g) { const st = g.st, baja = st === 'descargada' ? sm(clamp(g.stT / .4)) * (1 - sm(clamp((g.stT - 2.1) / .4))) : 0, alto = lerp(80, 4, baja) + Math.sin(G.t * 2) * 6;
    const f = { angry: st !== 'descargada' && st !== 'muere', hit: st === 'descargada' || st === 'muere' || G.t - g.flash < .15, wide: st.endsWith('_av'), talk: st === 'rayos' || st === 'chaparron' || st === 'nubes' || st === 'viento', ph: Math.floor(G.t * 4) % 2, osc: g.fase === 2 || st === 'rayos_av' };
    return jefePose(g, nubeCanvas(f), { dy: alto, rot: st === 'descargada' ? Math.sin(G.t * 9) * .05 : 0, sx: 1 + .03 * Math.sin(G.t * 3), sy: 1 - .03 * Math.sin(G.t * 3), despues: () => { if (st !== 'descargada' && st !== 'muere') lluviaBajo(g.x, alto, g.z, JEFES.borrasca.w * 1.4); jefeMovilFx(g); } }); },
  actorCine: (f, x, y, z, o = {}) => ({ z, draw: () => { const alto = (f.happy ? 30 : 80) + Math.sin(G.rt * 2) * 6; sombraPx(x, z, 0, 40, 1.5); spritePose(nubeCanvas({ angry: !f.happy, wide: f.wide, talk: f.talk, hit: f.happy, osc: !f.happy, ph: Math.floor(G.rt * 4) % 2 }), x, y + alto, z, { k: 1.7 * (o.k ?? 1), foot: 15, sy: o.sy ?? 1 });
    if (!f.happy) lluviaBajo(x, alto, z, 90); } }),
};
/* la lluvia que suelta por debajo (rayas que caen hasta el suelo) */
function lluviaBajo(x, alto, z, ancho) { const t = G.rt; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgba(170,210,240,.7)'; ctx.lineWidth = Math.max(1, cellAt(z) * .7); ctx.beginPath();
  for (let i = 0; i < 18; i++) { const xx = x - ancho + hsh(i, 3) * ancho * 2, u = (t * 2.6 + hsh(i, 5)) % 1, y0 = alto * (1 - u), a = devAt(xx, y0, z), b = devAt(xx - 3, Math.max(0, y0 - 20), z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  ctx.stroke(); ctx.restore(); T0(); }
/* los rayos: un zigzag blanco desde arriba hasta cada círculo, y el fogonazo */
function rayosDraw(g, u) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineJoin = 'round';
  for (const [i, [x, z]] of g.gs.entries()) { const pts = []; for (let k = 0; k <= 7; k++) { const y = lerp(900, 0, k / 7), dx = k && k < 7 ? (hsh(k + i * 9, Math.floor(G.rt * 20)) - .5) * 60 : 0; pts.push(devAt(x + dx, y, z)); }
    for (const [w, c] of [[10, 'rgba(255,240,140,.5)'], [4, 'rgba(255,255,255,.95)']]) { ctx.strokeStyle = c; ctx.lineWidth = w * PS(z) * U; ctx.beginPath(); pts.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); } }
  if (u < .3) { ctx.fillStyle = `rgba(255,255,240,${.35 * (1 - u / .3)})`; ctx.fillRect(0, 0, W, H); }
  ctx.restore(); T0();
}
/* el chaparrón: una cortina de agua a lo ancho del tejado */
function cortinaLluvia(x, w, u) { const Z = ZN(), z = (Z.z0 + Z.z1) / 2, k = clamp(u * 3); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgba(160,200,240,.8)'; ctx.lineWidth = Math.max(1, cellAt(z) * .8); ctx.beginPath();
  for (let i = 0; i < 70; i++) { const xx = x - w + hsh(i, 11) * w * 2, zz = Z.z0 + hsh(i, 12) * (Z.z1 - Z.z0), yy = ((G.rt * 900 + hsh(i, 13) * 600) % 600) * k, a = devAt(xx, 600 - yy, zz), b = devAt(xx, Math.max(0, 560 - yy), zz); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  ctx.stroke(); ctx.restore(); T0(); }
/* el viento: rayas blancas que cruzan el tejado */
function vientoDraw(g, u) { const Z = ZN(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(240,244,255,${.5 * Math.sin(u * PI)})`; ctx.lineWidth = Math.max(1, U * 2); ctx.beginPath();
  for (let i = 0; i < 16; i++) { const zz = Z.z0 + hsh(i, 21) * (Z.z1 - Z.z0), xx = ((G.rt * 900 * g.vdir + hsh(i, 22) * 1600) % 1600 + 1600) % 1600 - 800, a = devAt(xx, 30 + hsh(i, 23) * 120, zz), b = devAt(xx - g.vdir * 120, 30 + hsh(i, 23) * 120, zz); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  ctx.stroke(); ctx.restore(); T0(); }
/* ---------- los sonidos del episodio ---------- */
function sfxTrueno(v = 1) { if (!sOK()) return; const at = auT(); nz(at, 1.6, { type: 'lowpass', f: 900, f2: 120, vol: .3 * v, atk: .01 }); nz(at + .03, .25, { type: 'highpass', f: 2500, vol: .12 * v }); tn(58, at, 1.2, .16 * v, 'sine', 32); }
function sfxEstatica() { if (!sOK()) return; const at = auT(); nz(at, 1.4, { f: 2600, q: .6, vol: .06, atk: .05 }); for (let k = 0; k < 16; k++) nz(at + hsh(k, 9) * 1.4, .01, { type: 'highpass', f: 5000, vol: .05 }); }
/* ---------- las cinemáticas del episodio ---------- */
Object.assign(ESC, {
  /* el tejado: Lola enseña su «oficina», Doña Paz sube tila y empieza a llover fuerte */
  mTejado: () => ({ musica: null, zonaFin: 'azotea', rFin: [-160, 600], planos: [
    { d: 11.6, zona: 'azotea', hora: 20.6, x: -20, zoom: 1.6, zc: 600, sy: 110,
      actores: t => [aDibuja(LOLA_Z, () => pxDraw('lola', { happy: t < 5.6, wide: t > 5.6 && t < 8, blink: (t * .45) % 1 < .05 }, LOLA_X, 0, LOLA_Z, { flip: true })), aNpc('paz', AZ.CHAIR.x, AZ.CHAIR.z + 10, { happy: true }, { y: 30 }), aRam(-160, 620, { angry: t > 8.6 })],
      encima: t => { if (t > 9) lluviaEncima(G.rt, clamp((t - 9) / 1.5)); }, fx: [[9.0, sfxLluvia], [9.6, () => sfxTrueno(.6)]],
      subs: [[.4, 'lola', '¡Mi oficina nueva! Con vistas y todo.', { happy: true }], [3.0, 'paz', 'Te he subido tila, mija. Y una manta, que viene agua.', { happy: true }], [5.8, 'lola', 'Si me llueve en el soldador... ¡PUF! Adiós radio.', { wide: true }],
        [8.6, 'ramiro', 'Cuac.', { angry: true }], [9.8, 'narr', 'PROTEGE A LOLA MIENTRAS MONTA LA ANTENA.']] },
  ] }),
  /* la antena, lista... y la nube de toda la semana que se engancha en ella */
  borrascaSale: () => escenaSale('borrasca', { zona: 'azotea', pos: [160, 0, 640], ram: [-200, 560], zc: 600, zoom: 1.1, camX: -20, sy: 150, sy2: 170, sy3: 180, ono1: '¡BRRROOOM!', ono2: '¡NADIE ME ESCUCHA!', col: '#a8b4d8',
    al: () => { sfxTrueno(); }, gente: () => [aDibuja(LOLA_Z, () => pxDraw('lola', { wide: true }, LOLA_X - 120, 0, LOLA_Z - 60, { flip: true }))],
    subs: [[.2, 'lola', '¡Antena lista! ...Y una nube gigante encima. Literal.', { wide: true }], [3.0, 'borrasca', '¡Siete días lloviendo y NADIE me mira! ¡Todos con paraguas!', { talk: true }], [6.6, 'ramiro', 'Cuac.'], [7.4, 'borrasca', '¡Y ahora una antena! ¡Para que no se me oiga tronar!', { talk: true }]], dur: 10.4 }),
  borrascaCae: () => escenaCae('borrasca', { zona: 'azotea', pos: [180, 0, 640], ram: [-120, 560], zc: 600, zoom: 1.3, camX: -20, sy: 150, cara: t => ({ happy: t > 6, x: t < 6, wide: t > 2 && t < 6 }), k: .6,
    gente: t => [aDibuja(LOLA_Z, () => pxDraw('lola', { happy: t > 2, blink: (t * .45) % 1 < .05 }, LOLA_X, 0, LOLA_Z, { flip: true }))],
    subs: [[.2, 'borrasca', 'Plic...', { x: true }], [1.8, 'lola', 'Oye, nube. ¿Tú también llevas una semana hablando sola?'], [5.2, 'borrasca', '...Plic.', { wide: true }], [6.6, 'lola', 'Pues la primera canción va para ti. Quédate a escuchar.', { happy: true }]], dur: 10 }),
  /* la primera emisión, Almagre escucha, el hotel completo, el neón y el epílogo en Rejilla */
  mEmision: () => ({ musica: null, zonaFin: 'azotea', rFin: [-160, 600], planos: [
    { d: 8.6, zona: 'azotea', hora: 22.4, x: 40, zoom: 2.2, zc: 580, sy: 90, al: () => { ML.radio = 0; },
      actores: t => [aDibuja(LOLA_Z, () => pxDraw('lola', { phones: true, sad: t > 5.6, blink: (t * .45) % 1 < .05 }, LOLA_X, 0, LOLA_Z, { flip: true })), aRam(-120, 600, {}), aNpc('paz', AZ.CHAIR.x, AZ.CHAIR.z + 10, { blink: true }, { y: 30 })],
      subs: [[.4, 'lola', 'Hola... ¿Almagre?', { phones: true }], [2.6, 'lola', 'Esto es Radio Medialuna, en el 88.8. Desde un tejado.', { phones: true }], [6.0, 'narr', 'EL CONTADOR DE OYENTES: 0.']] },
    { d: 6.8, x: AZ.CRATE.x + 10, zoom: 4.0, zc: AZ.CRATE.z, yc: -62, sy: 10, al: () => { ML.radio = 0; },
      actores: t => { ML.radio = t > 1.4 ? 1 : 0; return [aDibuja(LOLA_Z, () => pxDraw('lola', { phones: true, wide: t > 1.4 && t < 4.2, happy: t > 4.2, tears: t > 4.6 }, LOLA_X, 0, LOLA_Z, { flip: true }))]; },
      fx: [[1.5, sfxTelefono]], subs: [[2.4, 'paz', 'Te escucho, mija. Ponme algo bonito.', { happy: true }], [4.4, 'lola', '¡Una oyente! ¡Literal, una!', { happy: true, tears: true }]] },
    { d: 9.4, x: 0, zoom: 1.5, zc: 600, sy: 110, musica: 'medialuna',
      actores: t => { const b = Math.floor(t * 100 / 60) % 2; return [aDibuja(LOLA_Z, () => pxDraw('lola', lolaBaila(t), LOLA_X, 0, LOLA_Z, { flip: true, rot: Math.sin(t * 4.4) * .06 })), aRam(-120, 600, { happy: true, quack: b === 0 && t > 6 }, { rot: Math.sin(t * 3.3) * .08 }), aNpc('paz', AZ.CHAIR.x, AZ.CHAIR.z + 10, { happy: true, tears: true }, { y: 30 })]; },
      subs: [[.4, 'lola', 'Esta va para Doña Paz, que me abrió la puerta cuando yo no tenía ni frecuencia.', { happy: true, phones: true }], [5.0, 'lola', 'Y para ti, que me escuchas. Uno ya es un montón.', { happy: true, phones: true }]] },
    { d: 5.6, zona: 'molienda', hora: 22.5, x: 300, zoom: 1.6, zc: 650, sy: 110,
      actores: t => { const b = Math.floor(t * 100 / 60) % 2; return [aNpc('valeria', 330, 590, { happy: true, legL: b * 2 }, { y: b * 4, flip: true }), aNpc('teo', 220, 585, { clogs: true, happy: true, legL: (1 - b) * 2 }), aNpc('ivan', 520, 600, { happy: true }, { flip: true })]; },
      subs: [[.5, 'valeria', '¡Súbele, Teo! ¡Súbele!', { happy: true }], [3.0, 'ivan', 'Es la chica del hotel. Dicen que la escuchó una sola persona.']] },
    { d: 5.0, zona: 'parque', hora: 20.2, x: ESTQ.x, zoom: 2.4, zc: ESTQ.z, sy: 70,
      actores: t => [aFlota(ESTQ.x - 60, ESTQ.z, { coat: 'none', happy: true }, { bob: Math.sin(t * 5) * 1.4 }), ...[0, 1, 2].map(i => aPat(ESTQ.x + 40 + i * 34, ESTQ.z + 30, { happy: true }, { flip: true, y: Math.abs(Math.sin(t * 5 + i)) * 6 }))],
      subs: [[.6, 'narr', 'EN EL ESTANQUE, HASTA LOS PATITOS SE MECEN.']] },
    { d: 5.4, zona: 'hotel', hora: 22.8, x: 60, zoom: 1.8, zc: 600, sy: 100, al: () => { ML.completo = true; }, actores: () => [aNpc('paz', HL.PAZ.x, HL.PAZ.z, { happy: true, tears: true }, { y: HL.PAZ.y, flip: true })],
      subs: [[.5, 'paz', '¡Completo! ¡Por primera vez en veinte años!', { happy: true }]] },
    { d: 7.0, zona: 'calle', hora: 23.0, x: HX, zoom: .9, zc: 900, sy: 160, yc: -900, al: () => { ML.neon = true; },
      encima: t => fuegosML(t), fx: [[.6, () => sfxBoom()], [1.6, () => sfxBoom()], [2.6, () => sfxBoom()]], subs: [[.5, 'narr', 'RADIO MEDIALUNA · 88.8 · DESDE EL TEJADO DEL HOTEL']] },
    { d: 6.4, zona: 'cabina', x: 0, zoom: 1.6, zc: 600, yc: -100, sy: 10, al: () => { G.zonaOpt.cabina = { grey: true, onAir: true, listeners: 0, desk: { music: false, spin: false, lines: () => false } }; },
      actores: t => [aDibuja(CB.SEAT.z, () => pxDraw('becario', { legL: Math.floor(t * 100 / 60) % 2 * 2, blink: t > 2 && t < 2.3 }, CB.SEAT.x, CB.SEAT.y, CB.SEAT.z, {}))],
      subs: [[.5, 'narr', 'CIUDAD REJILLA. LA MISMA CABINA: AHORA, COTIZACIONES 24 HORAS.'], [3.4, 'becario', '...Temazo.']] },
    { d: 4.6, negro: true, card: { s1: 'FRECUENCIA MEDIALUNA', s2: '88.8 · ALMAGRE', t0: .2, col: '#ff8cc6' } },
  ] }),
});
/* seis fuegos artificiales en los colores de la radio, sobre el hotel */
function fuegosML(t) { const C = ['255,140,198', '120,255,255', '255,214,80', '255,140,198', '180,140,255', '120,255,255'];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 6; i++) { const a = t - (.6 + i * .8); if (a < 0 || a > 1.8) continue; const cx = W * (.18 + .13 * i), cy = H * (.2 + .08 * (i % 2)), r = H * .13 * sm(clamp(a / .8)), s = Math.max(2, Math.round(H / 220));
    ctx.fillStyle = `rgba(${C[i]},${1 - clamp((a - .9) / .9)})`; for (let k = 0; k < 16; k++) { const ang = k / 16 * TAU, x = cx + Math.cos(ang) * r, y = cy + Math.sin(ang) * r + a * a * H * .03; ctx.fillRect(Math.round(x), Math.round(y), s, s); } }
  ctx.restore(); T0(); }
/* ---------- la música de Lola: «Chicle» (el pop de Rejilla) y «Medialuna» (el mismo gancho, cálido) ---------- */
const LOLA_HOOK = [[0, 67, 1], [1, 71, 1], [2, 74, 1], [3, 71, 1], [4, 72, 1], [5, 71, 1], [6, 69, 2], [8, 64, 1], [9, 67, 1], [10, 71, 1], [11, 69, 1], [12, 67, 3], [15, 62, 1]];
const LOLA_CH = [[43, [59, 62, 67]], [38, [57, 62, 66]], [40, [59, 64, 67]], [36, [60, 64, 67]]];   // Sol · Re · Mim · Do
const mPalmas = (at, v = 1) => { for (let k = 0; k < 3; k++) nz(at + k * .011, .05, { f: 1500, q: 1.2, vol: .06 * v }, AU2.mus); };
function cChicle(at, s, c, q) {
  const [b, ch] = LOLA_CH[c % 4];
  if (s % 4 === 0) mBombo(at, .9); if (s === 4 || s === 12) { mCaja(at, .45); mPalmas(at, .8); } if (s % 2 === 1) mHat(at, .5);
  if (s % 2 === 0) mBajo(b + (s % 4 === 2 ? 12 : 0), at, q * 1.6, .6);
  if (s === 0 || s === 6 || s === 12) mPulsa(ch.map(n => n + 12), at, q * 1.8, .8, 'p25');
  if (c >= 2 && s % 2 === 0) for (const [, n, d] of notasEn(LOLA_HOOK, (c % 2) * 8 + s / 2)) mNota(n + 12, at, d * q * 2 * .9, .06, 'p25', { rel: .03 });
}
function cMedialuna(at, s, c, q) {
  const [b, ch] = LOLA_CH[c % 4];
  if (s === 0) mPad(ch, at, q * 16, 1.1); if (s === 0 || s === 8) mBajo(b, at, q * 6, .7); if (s === 12) mBajo(b + 7, at, q * 3, .4);
  if (c >= 2) { if (s === 4 || s === 12) mPalmas(at, .7); if (s % 4 === 2) mEscob(at, .6); if (s === 0 || s === 8) mBombo(at, .5); }
  if (s % 2 === 0) for (const [, n, d] of notasEn(LOLA_HOOK, (c % 2) * 8 + s / 2)) mCajita(n + 12, at, .9, d * q * 2 + .5);
}
Object.assign(CANC, {
  chicle: { nombre: '«CHICLE» (RADIO CHICLE, CIUDAD REJILLA)', bpm: 132, div: 4, bar: 16, len: 8, vuelta: 2, g: .66, paso: cChicle },
  medialuna: { nombre: '«MEDIALUNA» (RADIO MEDIALUNA, 88.8)', bpm: 100, div: 4, bar: 16, len: 8, vuelta: 2, g: .7, paso: cMedialuna },
});
/* la azotea en el juego: la antena crece mientras Lola suelda; tras el episodio, con su señal y las guirnaldas */
function azoteaJuego(t, items) {
  const F = PRG.f, hecho = EPIS_HECHO('medialuna'), mast = hecho || F.mAntena ? 520 : EN_E2() && F.mSubir ? lerp(40, 520, clamp(ML.prog)) : 0;
  drawAzotea(t, { items, night: G.hora > 19.5 || G.hora < 6.5, cityLit: .5, mast, signal: hecho || !!F.mBorrasca, lights: hecho || !!F.mBorrasca, kit: { on: hecho || !!F.mBorrasca, ant: .6, counter: ML.radio } });
}
