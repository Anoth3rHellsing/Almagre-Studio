/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LOS JEFES NUEVOS EN ESCENA Y LOS SECRETOS DEL MODO LIBRE
   Las cinemáticas de Doña Regadera (005) y Doña Tragedia (007), con el mismo molde: «sale» (aparece con su temblor y su
   cartel, y dos o tres frases) y «cae» (el chiste de después, y la pista con la gota).
   Los tres jefes secretos solo despiertan después del primer año (modo libre). Se encuentran mirando lo que no se debe:
     · el sótano de la Mansión Ulloa: «MIRAR LA BAÑERA» (Don Evaristo ya avisó);
     · la azotea del Hotel Medialuna: «ABRIR LA LAVADORA» (Lola la oye protestar de noche);
     · la cocina de Brasa y Bruma: «DESTAPAR LA OLLA» (Teo no la toca nunca).
   Antes del modo libre, esas cosas solo dan una pista. Cada uno vencido se apunta en PRG.f.secretos (y en el archivo).
   ===================================================================== */
/* un jefe en una cinemática: su sprite (o, si es un personaje del elenco, como el Doctor Beige, su dibujo de siempre) */
function jefeCine(id, f, x, y, z, o = {}) { const D = JEFES[id]; return D.actorCine ? D.actorCine(f, x, y, z, o) : aJefe(D.cara(f), x, y, z, D.k * (o.k ?? 1), o); }
/* el molde: aparece (crece desde el suelo con un temblor), su cartel y la conversación */
function escenaSale(id, o) {
  const D = JEFES[id], [x, y, z] = o.pos, cara = f => D.cara(f), cam = { x: o.camX ?? (x + o.ram[0]) / 2, zoom: o.zoom ?? 1.6, zc: o.zc ?? z, sy: o.sy ?? 120 };
  return { musica: null, planos: [
    { d: 2.6, zona: o.zona, hora: o.hora, ...cam, sacude: t => t > .5 ? 3 : 0, al: o.al, actores: () => [aRam(o.ram[0], o.ram[1], { wide: true }), ...(o.gente ? o.gente(0) : [])],
      encima: t => cineOno(o.ono1 || '¡GLU GLU!', x, (y || 0) + 120, z, t, .5, '#bfe8ff', 1.2), fx: [[.5, sfxGlub]] },
    { d: 2.4, x, zoom: (o.zoom ?? 1.6) + .7, zc: z, sy: o.sy2 ?? 60, sacude: t => t < 1.2 ? 5 : 0,
      actores: t => [jefeCine(id, { wide: t < .6, talk: t > .6 }, x, y || 0, z, { sy: .1 + .9 * sm(clamp(t / .7)), sombra: D.sombra })], fx: [[.3, sfxPuff], [.4, sfxRugido]],
      encima: t => cineOno(o.ono2 || '¡AAAH!', x, (y || 0) + D.h + 40, z, t, .5, '#ffd84a', 1.4) },
    { d: 3.0, x, zoom: (o.zoom ?? 1.6) + .3, zc: z, sy: o.sy3 ?? 110, musica: 'jefe', fx: [[0, sfxJefe]], actores: () => [jefeCine(id, { talk: true }, x, (y || 0) + Math.abs(Math.sin(G.rt * 6)) * 5, z)], card: { s1: D.nombre, s2: D.lema, t0: .15, col: o.col } },
    { d: o.dur ?? 9, ...cam, musica: 'jefe', actores: t => [jefeCine(id, { talk: Math.floor(t * 8) % 2 === 0 }, x, y || 0, z), aRam(o.ram[0], o.ram[1], { p: t > (o.dur ?? 9) - 2 ? 'guard' : 'stand', angry: t > (o.dur ?? 9) - 2 }), ...(o.gente ? o.gente(t) : [])], subs: o.subs },
  ] };
}
function escenaCae(id, o) {
  const D = JEFES[id], [x, y, z] = o.pos;
  return { musica: 'titulo', planos: [
    { d: o.dur ?? 9, zona: o.zona, x: o.camX ?? (x + o.ram[0]) / 2, zoom: o.zoom ?? 1.9, zc: o.zc ?? z, sy: o.sy ?? 110, al: o.al,
      actores: t => [jefeCine(id, o.cara ? o.cara(t) : { happy: t > 2 }, x, y || 0, z, { k: o.k }), aRam(o.ram[0], o.ram[1], {}), ...(o.gente ? o.gente(t) : [])], subs: o.subs },
  ] };
}
Object.assign(ESC, {
  regaderaSale: () => escenaSale('regadera', { zona: 'reserva', pos: [60, 0, 860], ram: [-160, 620], zc: 640, zoom: 1.3, sy: 130, ono1: '¡FSSSHHH!', ono2: '¡A REGAR!', col: '#8fe0a0',
    gente: () => [aNpc('hortensia', 200, 720, { wide: true }, { flip: true })],
    subs: [[.2, 'hortensia', '¡Mi regadera! ¡La de toda la vida!', { wide: true }], [2.6, 'regadera', '¡Cuarenta grados, Hortensia! ¡Las plantas tienen SED!', { talk: true }], [5.4, 'ramiro', 'Cuac.'], [6.4, 'regadera', '¡Y tú también! ¡Ven, que te riego!', { talk: true }]] }),
  regaderaCae: () => escenaCae('regadera', { zona: 'reserva', pos: [60, 0, 800], ram: [-140, 640], zc: 620, zoom: 1.5, cara: t => ({ happy: t > 3 }),
    gente: () => [aNpc('hortensia', 200, 700, { happy: true }, { flip: true })],
    subs: [[.2, 'regadera', 'Yo solo quería que nadie pasara sed...'], [3.0, 'hortensia', 'Los martes y los viernes, querida. Por la mañana. Como siempre.', { happy: true }], [6.2, 'regadera', '...¿Y los domingos un poquito?', { happy: true }], [8.0, 'ramiro', 'Cuac.']], dur: 9.6 }),
  tragediaSale: () => escenaSale('tragedia', { zona: 'teatro', pos: [200, 40, 2000], ram: [-150, 1850], zc: 1900, zoom: 1.0, sy: 130, camX: 0, ono1: '¡BUAAAH!', ono2: '¡SNIF!', col: '#c8a0f0',
    al: () => { G.zonaOpt.teatro = { house: .1, wash: { col: [150, 170, 255], k: .6 }, screen: 'luna', fog: .5, foot: .4 }; },
    gente: () => [aNpc('fermin', -300, 1950, { wide: true, mouthO: true, sweat: true })],
    subs: [[.2, 'fermin', '¡La máscara del telón! ¡Está viva! ¡Y llora!', { wide: true, mouthO: true }], [2.8, 'tragedia', 'Cada función lloro... y nadie aplaude. ¡NADIE!', { wide: true }], [5.6, 'ramiro', 'Cuac.'], [6.6, 'tragedia', '¿Eso es una crítica? ¡BUAAAH!', { wide: true }]] }),
  tragediaCae: () => escenaCae('tragedia', { zona: 'teatro', pos: [150, 40, 2000], ram: [-120, 1860], zc: 1900, zoom: 1.1, camX: -60, cara: t => ({ happy: t > 4.6, wide: t < 4.6 }),
    gente: t => [aNpc('fermin', -300, 1950, { happy: t > 4.6, wide: t < 4.6 })],
    encima: null, subs: [[.2, 'tragedia', 'Snif... ¿Nadie se ríe nunca conmigo?', { wide: true }], [3.0, 'ramiro', '...Cuac.'], [4.4, 'fermin', '¡JA, JA, JA! ¡El pato ha dicho cuac!', { happy: true }], [6.4, 'tragedia', '¡JA, JA! ¡Cuac! ¡Qué gracia!', { happy: true }], [8.4, 'narr', 'DESDE ESA NOCHE, LA MÁSCARA DEL TELÓN SONRÍE. CASI SIEMPRE.']], dur: 11 }),
  banyeraSale: () => escenaSale('banyera', { zona: 'sotano', pos: [220, 0, 520], ram: [-160, 420], zc: 440, zoom: 1.5, ono1: '¡GLUB GLUB!', ono2: '¡QUIÉN ME DESPIERTA!', col: '#bfe8ff',
    subs: [[.2, 'banyera', '¡Cien años! ¡Cien años sin que nadie me vacíe!', { talk: true }], [3.4, 'ramiro', 'Cuac.'], [4.4, 'banyera', '¿Un pato? ¡Por fin alguien que se baña! ¡ADENTRO!', { talk: true }]] }),
  banyeraCae: () => escenaCae('banyera', { zona: 'sotano', pos: [200, 0, 520], ram: [-120, 430], zc: 460, zoom: 1.6,
    subs: [[.2, 'banyera', 'Glu... Qué alivio. Cien años de agua fría, ¿sabes?'], [3.4, 'banyera', 'Dile a Don Evaristo que me compre sales. De lavanda.', { happy: true }], [6.4, 'ramiro', 'Cuac.']], dur: 7.6 }),
  lavadoraSale: () => escenaSale('lavadora', { zona: 'azotea', pos: [200, 0, 600], ram: [-160, 520], zc: 560, zoom: 1.1, camX: -40, ono1: '¡BRRRRRUM!', ono2: '¡CENTRIFUGADO!', col: '#e88cbe',
    gente: () => [aNpc('lola', -330, 470, { wide: true })],
    subs: [[.2, 'lola', '¡Es la lavadora del hotel! ¡Lleva toda la semana protestando!', { wide: true }], [3.2, 'lavadora', '¡Calcetines desparejados! ¡TODOS! ¡Cada lavado, uno menos!', { talk: true }], [6.2, 'ramiro', 'Cuac.'], [7.0, 'lavadora', '¡Tú tienes cara de habértelos llevado!', { talk: true }]], dur: 9.4 }),
  lavadoraCae: () => escenaCae('lavadora', { zona: 'azotea', pos: [180, 0, 600], ram: [-100, 540], zc: 560, zoom: 1.15, camX: -40, gente: () => [aNpc('lola', -300, 470, { happy: true })],
    subs: [[.2, 'lavadora', 'Fin del programa... ¿Y los calcetines?'], [2.8, 'lola', '¡Estaban en la antena! Los usaba para tapar el viento del micro.', { happy: true }], [6.0, 'lavadora', '...Programa corto, entonces.', { happy: true }]], dur: 8 }),
  ollaSale: () => escenaSale('olla', { zona: 'cocina', pos: [200, 0, 350], ram: [-100, 320], zc: 330, zoom: .85, sy: 100, camX: 0, ono1: '¡FIIIIIU!', ono2: '¡A FUEGO VIVO!', col: '#ffb070',
    gente: () => [aNpc('teo', -230, 300, { wide: true, clogs: true })],
    subs: [[.2, 'teo', '¡Ramiro, no! ¡Esa olla no se destapa! ¡Nunca!', { wide: true }], [3.0, 'olla', '¡Doce horas de caldo y nadie me da las gracias!', { talk: true }], [6.0, 'ramiro', 'Cuac.'], [7.0, 'olla', '¡Ni un cuac! ¡Un plato de sopa vas a ser!', { talk: true }]], dur: 9.4 }),
  ollaCae: () => escenaCae('olla', { zona: 'cocina', pos: [200, 0, 350], ram: [-60, 320], zc: 330, zoom: .9, sy: 100, camX: 0, gente: () => [aNpc('teo', -220, 300, { happy: true, clogs: true })],
    subs: [[.2, 'olla', 'Pfff... Doce horas de caldo...'], [2.6, 'teo', '¡Y es el mejor caldo de Almagre! Gracias, Olla. De verdad.', { happy: true }], [5.6, 'olla', '...¿De verdad? Snif. Qué detalle.', { happy: true }], [7.6, 'ramiro', 'Cuac.', { happy: true }]], dur: 8.8 }),
});
/* ---------- los secretos ---------- */
const SECRETOS = [
  { id: 'banyera', zona: 'sotano', x: 300, z: 560, label: 'MIRAR LA BAÑERA', pista: 'UNA BAÑERA CON PATAS DE LEÓN, LLENA HASTA ARRIBA. ALGO BURBUJEA DENTRO. (MEJOR VOLVER CUANDO SEAS UN AGENTE DE VERDAD.)' },
  { id: 'lavadora', zona: 'azotea', x: 300, z: 640, label: 'ABRIR LA LAVADORA', pista: 'LA LAVADORA DEL HOTEL TIEMBLA SOLA. DENTRO SE OYE: "...UNO MENOS...". (MEJOR VOLVER MÁS ADELANTE.)' },
  { id: 'olla', zona: 'cocina', x: 380, z: 400, label: 'DESTAPAR LA OLLA', pista: 'UNA OLLA EXPRÉS QUE SILBA BAJITO. TEO HA PEGADO UN PAPEL: "NO TOCAR. NUNCA." (MEJOR VOLVER MÁS ADELANTE.)' },
];
for (const S of SECRETOS) ENCUENTROS[S.id] = { zona: S.zona, olas: [['jefe:' + S.id]], de: 'techo', titulo: [JEFES[S.id].nombre, '¡JEFE SECRETO!'], musica: 'jefe',
  fin: () => cine(ESC[S.id + 'Cae'](), () => { PRG.f.secretos[S.id] = true; G.R.hp = RAM.HP; guarda(); const n = Object.keys(PRG.f.secretos).length;
    decir([['narr', `JEFE SECRETO VENCIDO: ${JEFES[S.id].nombre}. (${n} DE ${SECRETOS.length})`]].concat(n === SECRETOS.length ? [['narr', 'LOS TRES. EN EL CUARTEL, LA TETERA YA ESTÁ HACIENDO OTRA TARTA DE PAN.']] : [])); }) };
/* lo que se puede mirar (y, en el modo libre, despertar) */
function secretosZona(L) {
  const F = PRG.f;
  for (const S of SECRETOS) { if (S.zona !== G.zona || F.secretos[S.id] || (S.zona === 'azotea' && !EPIS_HECHO('medialuna'))) continue;
    L.push({ x: S.x, z: S.z, label: S.label, r: 110, rz: 90, actor: { z: S.z + 2, draw: () => cosaBrillo(S.x, 30, S.z, F.final ? '255,150,150' : '200,240,255') },
      accion: () => F.final ? cine(ESC[S.id + 'Sale'](), () => empiezaEncuentro(S.id)) : decir([['narr', S.pista]]) }); }
}
function jefeSecretoAlEntrar(z) { if (PRG.f.final && SECRETOS.some(S => S.zona === z && !PRG.f.secretos[S.id] && (z !== 'azotea' || EPIS_HECHO('medialuna')))) fxNota('AQUÍ HAY ALGO QUE NO DEBERÍA MOVERSE...', 2.4); }
