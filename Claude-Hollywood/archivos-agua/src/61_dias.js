/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LOS DÍAS DEL PRIMER AÑO (el calendario y las mañanas)
   Cada expediente es un día. Se llega a él durmiendo en el estanque (o con Rosa): se arranca la hoja del calendario
   hasta su fecha y empieza su mañana, como un capítulo de la serie:
     1 · la hoja del calendario (la fecha, la estación);
     2 · Almagre esa mañana: lo que pasa en el estanque, en la calle o en la plaza, y alguien que lo comenta;
     3 · ¡RIIING! El teléfono rojo del cuartel: Rosa explica el caso y la Tetera da el equipo del día (y, si es nueva, la herramienta).
   Al acabar, el expediente queda abierto y Ramiro está en el cuartel. El 001 (14 de marzo) es la intro de siempre, con su hoja.
   DIAS[id]: hora (a la que empieza), equipo (las herramientas de la misión: el selector solo deja esas), nueva (la que estrena),
   planos (la mañana en Almagre), cuartel (lo que se dice al teléfono) y mirada (después de la herramienta nueva, Rosa
   ve a Ramiro comerse el pan: Rosa es un pancito de masa madre).
   ===================================================================== */
const DIAS = {
  '002': { hora: 9.3, est: 'PRIMAVERA', equipo: ['migas'], nueva: 'migas',
    planos: () => [{ d: 7.6, zona: 'parque', hora: 8.4, x: ESTQ.x + 200, zoom: 2.0, zc: 760, yc: -40, sy: 70,
      actores: t => [aFlota(ESTQ.x, ESTQ.z, { blink: true }, { bob: Math.sin(t * 2) }), aNpc('anselmo', 3700, 560, {}, { flip: true })], encima: t => cineZzz(ESTQ.x + 10, 40, ESTQ.z, t),
      subs: [[.3, 'anselmo', 'Mira, Ramiro: "LA FUENTE DE LA PLAZA LLORA DESDE HACE TRES DÍAS". ¿Las fuentes lloran?'], [4.2, 'ramiro', '...Cuac.', { blink: true }], [5.6, 'narr', 'EN EL CUARTEL, SUENA EL TELÉFONO ROJO.']] }],
    cuartel: [['rosa', 'Lagos. Primer expediente de verdad: la fuente de la Plaza Mayor.'], ['rosa', 'Severino, el notario, dice que llora. Y que le guiña un ojo.'],
      ['tetera', 'Y tome, cielo: migas de pan explosivas. Lánceselas a las gotas. Y no se las coma.', { happy: true }], ['ramiro', 'Cuac.'], ['tetera', '...Se ha comido una, ¿verdad?']] },
  '003': { hora: 9.0, est: 'PRIMAVERA', equipo: ['migas', 'fedora'], nueva: 'fedora',
    planos: () => [{ d: 7.4, zona: 'parque', hora: 8.2, x: 3400, zoom: 1.7, zc: 700, sy: 90,
      actores: t => [aFlota(ESTQ.x, ESTQ.z, { wide: t > 4 }, { bob: Math.sin(t * 2) }), aNpc('teo', lerp(2600, 4200, clamp(t / 3.4)), 600, { clogs: true, cup: true, wide: true, legL: Math.floor(t * 8) % 2 ? 2 : 0 }), aNpc('anselmo', 3800, 560, { wide: t > 4 }, { flip: true })],
      subs: [[.2, 'teo', '¡Buenos días, Ramiro! ¡Llego tarde a la cocina!', { wide: true }], [3.6, 'anselmo', 'Uno, dos, tres... ¿Dónde están los otros tres patitos?', { wide: true }], [6.0, 'ramiro', '¡Cuac!', { wide: true, quack: true }]] }],
    cuartel: [['rosa', 'Tres patitos se han escapado del estanque, Lagos. Uno en Molienda, otro en la playa y otro en la Ribera.'], ['rosa', 'Tráigalos. En fila.'],
      ['tetera', 'Le he puesto un muelle a su fedora, cielo: lánzela y vuelve sola. Como los patitos.', { happy: true }], ['ramiro', 'Cuac.']] },
  '004': { hora: 10.0, est: 'EL PRIMER DÍA DEL VERANO', equipo: ['fedora', 'paraguas'], nueva: 'paraguas',
    planos: () => [{ d: 7.2, zona: 'calle', hora: 9.6, x: 7500, zoom: 1.7, zc: 600, sy: 110,
      actores: () => [aNpc('lucia', 7700, 610, {}, { flip: true }), aNpc('ivan', 7300, 600, { wide: true })],
      subs: [[.2, 'lucia', 'Hoy en Molienda llueve dentro. Y fuera hace sol. Me lo ha dicho mi café.'], [3.8, 'ivan', '¡Y a mí me ha salpicado un azucarillo!', { wide: true }]] }],
    cuartel: [['rosa', 'Goteras en Molienda, Lagos. Valeria está que trina.'], ['tetera', 'Un paraguas de la casa, cielo. Mantenga el botón y no le cae ni una gota. Ni un golpe, un ratito.', { happy: true }],
      ['rosa', 'Es un paraguas, Tetera.'], ['tetera', 'Es UN PARAGUAS, Rosa.']] },
  '005': { hora: 12.2, est: 'OLA DE CALOR', equipo: ['paraguas', 'silbato'], nueva: 'silbato',
    planos: () => [{ d: 7.6, zona: 'parque', hora: 12.0, x: ESTQ.x + 200, zoom: 2.0, zc: 760, yc: -40, sy: 70,
      actores: t => [aFlota(ESTQ.x, ESTQ.z, { wide: true, quack: Math.floor(t * 3) % 2 === 0 }, { bob: Math.sin(t * 2) }), aNpc('anselmo', 3700, 560, { sweat: true }, { flip: true })],
      subs: [[.3, 'anselmo', 'Cuarenta grados, Ramiro. Hasta el estanque suda.', { sweat: true }], [3.4, 'ramiro', 'Cuac...', { wide: true }], [4.8, 'narr', 'MIENTRAS, EN EL INVERNADERO, ALGUIEN RIEGA. Y RIEGA. Y RIEGA.']] }],
    cuartel: [['rosa', 'Ha llamado Hortensia, del Invernadero. Alguien riega sin parar y las plantas se ahogan.'], ['rosa', 'Con este calor, Lagos. Ahogarse.'],
      ['tetera', 'He afinado el silbato de Olga, cielo. Un pitido y las gotas se marean.', { happy: true }], ['ramiro', 'Cuac.'], ['tetera', 'Y póngase crema. Es un pato muy blanco.']] },
  '006': { hora: 22.3, est: 'LA ÚLTIMA NOCHE DEL VERANO', equipo: ['migas', 'fedora'], rFlag: 'rHidrante',
    planos: () => [{ d: 6.0, zona: 'calle', hora: 22.0, x: 7400, x2: 7000, zoom: 1.6, zc: 600, sy: 110,
      actores: t => [aNpc('ivan', lerp(8300, 6300, clamp(t / 4)), 600, { wide: true, mouthO: true, legL: Math.floor(t * 9) % 2 ? 2 : 0 }, { flip: true })],
      encima: t => { cineOno('¡CLONK!', 8500, 60, 600, t, 2.2, '#ff8a70'); cineOno('¡CLONK!', 8400, 60, 600, t, 3.0, '#ff8a70'); }, fx: [[2.2, sfxAterriza], [3.0, sfxAterriza]],
      subs: [[.3, 'ivan', '¡AYUDAAA! ¡UN HIDRANTE! ¡ME PERSIGUE UN HIDRANTE!', { wide: true, mouthO: true }]] }],
    cuartel: [['rosa', 'Lagos. Ha llamado Iván, el de la leche. Un hidrante va suelto por la calle Almagre.'], ['ramiro', 'Cuac.'], ['rosa', 'Es de noche. Lleve cuidado. Y no se moje.'], ['tetera', 'Es un pato, Rosa.'], ['rosa', '...Lleve cuidado igual.']] },
  '007': { hora: 20.2, est: 'NOCHE DE DIFUNTOS', equipo: ['fedora', 'paraguas', 'silbato'],
    planos: () => [{ d: 7.4, zona: 'plaza', hora: 19.8, x: 300, zoom: 1.9, zc: 640, sy: 100,
      actores: t => [aNpc('fermin', 300, 600, t < 3.4 ? { sheet: true } : { wide: true, mouthO: true, sweat: true }), aNpc('severino', 560, 680, {}, { flip: true })],
      subs: [[.3, 'fermin', '¡Buuuh! ¡Soy un fantasma!', { sheet: true }], [3.4, 'fermin', '¡AAAH! ¡Me he asustado yo solo!', { wide: true, mouthO: true }], [5.6, 'severino', 'Doy fe.']] }],
    cuartel: [['rosa', 'El Teatro Principal, Lagos. Función de difuntos... y el escenario se inunda.'], ['rosa', 'Dicen que una máscara llora. Se entra por la plaza.'], ['tetera', 'Lleve de todo, cielo. En los teatros nunca se sabe.', { happy: true }]] },
  '008': { hora: 19.1, est: 'LLUEVE DESDE HACE UNA SEMANA', equipo: ['migas', 'fedora', 'paraguas', 'silbato', 'pan'], nueva: 'pan', rFlag: 'rCrecida', mirada: true,
    planos: () => [{ d: 6.6, zona: 'ribera', hora: 18.6, x: 1000, zoom: 1.8, zc: 820, sy: 110, al: () => { G.zonaOpt.ribera = { storm: .4, rain: .5 }; },
      actores: () => [aNpc('mateo', 1100, 880, { worry: true })],
      subs: [[.3, 'mateo', 'El río viene crecido. Y hace un ruido raro...'], [3.4, 'mateo', '...Como si se riera.', { wide: true }]] }],
    cuartel: [['rosa', 'Llueve río arriba, Lagos. La Ribera se inunda al atardecer.'], ['rosa', 'Y dicen que el agua se ríe. Vaya a ver.'], ['tetera', 'Y abríguese, cielo. Que el río no perdona.'], ['tetera', 'Y tome: trozos de pan. Para reponer fuerzas a media pelea.', { happy: true }]] },
};
/* la hoja del calendario: la de ayer sale volando y queda la del día (mes en rojo, el número grande, la estación) */
function calendarioDraw(C, t, est) {
  const [dia, , ...mes] = C.fecha.split(' '), p = Math.round(H / 82), w = 32 * p, h = 40 * p, x = W / 2 - w / 2, y = H * .45 - h / 2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const hoja = (dx, dy, rot, a, sinTexto) => { ctx.save(); ctx.globalAlpha = a; ctx.translate(x + w / 2 + dx, y + dy); ctx.rotate(rot); ctx.fillStyle = '#000'; ctx.fillRect(-w / 2 - p / 2, -p / 2, w + p, h + p);
    ctx.fillStyle = '#f4eedc'; ctx.fillRect(-w / 2, 0, w, h); ctx.fillStyle = '#c8302c'; ctx.fillRect(-w / 2, 0, w, 9 * p);
    if (!sinTexto) { txt(mes.join(' ').replace('DE ', ''), 0, 2.4 * p, Math.round(p * .55), '#fff4e0', { align: 'c', sombra: false }); txt(dia, 0, 13 * p, Math.round(p * 2.3), '#2a2430', { align: 'c', sombra: false }); }
    ctx.fillStyle = '#6a5a4a'; for (const k of [-1, 1]) ctx.fillRect(k * w / 4 - p, -2 * p, 2 * p, 4 * p); ctx.restore(); };
  hoja(0, 0, 0, 1);
  if (t < 1.4) { const u = sm(clamp(t / 1.4)); hoja(u * W * .5, -u * H * .4, u * 1.6, 1 - u, true); }
  if (t > 1) { ctx.globalAlpha = clamp((t - 1) / .4); txt(est || '', W / 2, y + h + 5 * p, hpx(1.3), '#e8d9b0', { align: 'c' }); txt(`EXPEDIENTE ${C.id}`, W / 2, y - 6 * p, hpx(1.1), '#ffd84a', { align: 'c' }); }
  ctx.restore(); T0();
}
const planoCalendario = (C, est) => ({ d: 3.2, negro: true, musica: null, actores: t => [aDibuja(0, () => calendarioDraw(C, t, est))], fx: [[.05, sfxPagina]] });
/* la mañana de un expediente (el 001 tiene la intro de siempre, con su hoja delante) */
ESC.manana = id => {
  const C = CASOS.find(C => C.id === id), D = DIAS[id], gente = () => [aRam(150, 620, {}), aNpc('rosa', -150, 760), aNpc('tetera', 470, 744, { happy: true }, { flip: true })];
  let t0 = 1.2; const subs = D.cuartel.map(([w, s, f]) => { const S = [t0, w, s, f || {}]; t0 += 1 + s.length / 24; return S; });
  const planos = [...(C.episodio ? [] : [planoCalendario(C, D.est)]), ...D.planos(),
    { d: 2.2, zona: 'cuartel', hora: D.hora, x: -150, zoom: 2.6, zc: 760, yc: -30, sy: 40, actores: () => [aNpc('rosa', -150, 760, { wide: true })], fx: [[.1, sfxTelefono]], encima: t => cineOno('¡RIIING!', -40, 120, 740, t, .1, '#ff6a5a', 1.6) },
    { d: t0 + .6, x: 120, zoom: 1.4, zc: 660, sy: 100, actores: gente, subs, musica: 'cuartel' }];
  if (D.nueva) planos.push({ d: 3.6, x: 150, zoom: 3.0, zc: 620, yc: -40, sy: 20, musica: 'creditos', blanco: t => 1 - t / .35, fx: [[0, () => sfxEspia(1.5)]],
    actores: () => [aRam(150, 620, { p: 'guard', angry: true }), aDibuja(621, () => herrIcono(D.nueva, 190, 50, 620, 1.6))], card: { s1: 'NUEVA HERRAMIENTA', s2: `${HERR[D.nueva].nombre} · ${TOUCH ? 'HERR.: USAR' : 'I: USAR · Q: CAMBIAR'}`, t0: .3 } });
  if (D.mirada) planos.push(planoMirada());
  return { musica: 'titulo', zonaFin: 'cuartel', rFin: [150, 640], planos };
};
/* Ramiro se come un trozo de pan delante de Rosa (que es de pan). Silencio. Rosa le mira con los párpados a media asta. */
const planoMirada = () => ({ d: 9.6, x: 10, zoom: 2.4, zc: 690, yc: -30, sy: 60, musica: null,
  actores: t => { const ñam = t > 1 && t < 4.6, u = clamp((t - 1) / 3.6);
    return [aNpc('rosa', -120, 700, { tired: t > 2.2, wide: t > 1.2 && t <= 2.2 }), aRam(130, 690, { happy: ñam, quack: ñam && Math.floor(t * 9) % 2 === 0, wide: t > 5.6 && t < 7.4 }, { flip: true }),
      aDibuja(700, () => { if (t < 4.6) panTrozo(devAt(130 - 25, 27 + (ñam ? Math.sin(t * 16) * 1.5 : 0), 690), panTam(690, u)); })]; },
  encima: t => { cineOno('¡ÑAM!', 150, 90, 690, t, 1.1, '#e8b870', .8); cineOno('¡ÑAM!', 150, 90, 690, t, 2.6, '#e8b870', .8); cineOno('...', -120, 80, 700, t, 3.2, '#ffffff', 1.6); },
  subs: [[4.9, 'rosa', 'Lagos. ¿Usted sabe de qué estoy hecha yo?', { tired: true }], [7.2, 'ramiro', '...Cuac.', { wide: true }], [8.2, 'rosa', 'Siga. Siga. Yo no miro.', { tired: true }]] });
{ const intro = ESC.intro; ESC.intro = () => { const d = intro(); d.planos.unshift(planoCalendario(CASOS[0], 'PRIMAVERA')); d.planos[1].fundido = false; return d; }; }
/* dormir en el estanque (o decírselo a Rosa): la mañana del siguiente expediente */
function siguienteDia() {
  const id = casoSiguiente(); if (!id || casoHoy() || !DIAS[id]) return;
  sfxZambullida();
  cine(ESC.manana(id), () => { const D = DIAS[id]; abreCaso(id); G.hora = D.hora; G.zonaOpt = {}; G.ents = []; G.bocas = []; G.proj = []; G.arcos = []; G.peligros = [];
    if (D.rFlag) PRG.f[D.rFlag] = true; if (D.alAbrir) D.alAbrir(); if (D.nueva) darHerramienta(D.nueva); PRG.f.herrSel = D.equipo[D.equipo.length - 1];
    llega(); guarda(); decir([['narr', `${CASOS.find(C => C.id === id).episodio ? 'EPISODIO' : 'EXPEDIENTE ' + id} ABIERTO: ${CASOS.find(C => C.id === id).titulo}. EQUIPO DE HOY: ${D.equipo.map(h => HERR[h].corto).join(', ')}.`]]); });
}
