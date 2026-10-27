/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LOS EPISODIOS (después del primer año: las películas de la serie, jugables)
   Un episodio es un expediente más (CASOS, con episodio: true): se llega durmiendo en el estanque cuando acaba el año,
   su «mañana» es el prólogo de la película y el teléfono rojo, y al cerrarse abre sus sitios (las guaridas del mapa) y lo que
   la serie cuenta después. PRG.f.epis[id] = 'hecho'.
     E1 · LICENCIA PARA GRAZNAR  el estanque a las 23:47 (dos becarios con un vecino gris); el cuartel; la calle Almagre al
          amanecer, detrás del periódico (la furgoneta de Sinergia deja gris a Iván); el parachoques; la Isla Gris (el muelle y
          la caja de cartón); la guarida (la baldosa, la gelatina, el monólogo); la alarma; EL DOCTOR BEIGE; la palanca
          (el rayo arcoíris devuelve el color a los vecinos); el botón que no hay que pulsar; el paraguas; el epílogo.
          Al acabar: la Isla Gris y la guarida en el mapa, y la azotea del Hotel Medialuna (con su lavadora).
   ===================================================================== */
const EPIS_HECHO = id => !!(PRG.f.epis && PRG.f.epis[id] === 'hecho');
const EPISODIOS = { E1: 'graznar' };
CASOS.push({ id: 'E1', episodio: true, titulo: 'LICENCIA PARA GRAZNAR', fecha: 'UN AÑO DESPUÉS', lugar: 'LA CALLE ALMAGRE · LA ISLA GRIS', resumen: 'Vecinos convertidos en objetos grises. Un archivador al que ascendieron.' });
/* ---------- los sitios del episodio ---------- */
Object.assign(ZONAS, {
  isla: { nombre: 'LA ISLA GRIS', sub: 'EL MUELLE DE SINERGIA', x0: -900, x1: 900, z0: 650, z1: 880, cam: { zc: 760, zoom: 1.6, yc: -60, sy: 150 }, cx: [-500, 500],
    amb: 'mar', musica: 'isla', pinta: 'graznar',
    draw: (t, items) => drawIsla(t, { shore: true, items: put_ => { for (const [x, z, h] of CAJAS_MUELLE) put_(z, () => box3({ x0: x - 22, x1: x + 22, y0: -(h ?? 44) - (h ? 44 : 0), y1: h ? -44 : 0, z0: z - 20, z1: z + 20 }, { front: [196, 150, 96], top: [214, 172, 116], left: [166, 120, 74], right: [166, 120, 74] })); items(put_); } }) },
  guarida: { nombre: 'LA GUARIDA DE SINERGIA', sub: 'LA TORRE DE LA ISLA GRIS', interior: true, x0: -740, x1: 740, z0: 260, z1: 540, cam: { zc: 420, zoom: 1.45, yc: -60, sy: 140 }, cx: [-420, 420],
    amb: 'cuartel', musica: 'guarida', pinta: 'graznar',
    draw: (t, items) => guaridaJuego(t, items) },
});
PINTURAS.graznar = ['AMUEBLANDO LA OFICINA DEL DOCTOR BEIGE', [() => guaridaPaint(), () => { paintIsland(); utileriaGPaint(); }]];
const CAJAS_MUELLE = [[350, 780], [410, 800], [380, 760, 46]];
TAPAS.isla = { x: 0, z: 760 }; TAPAS.guarida = { x: -600, z: 420, puerta: true };
MAPA_N.isla = [.93, .88]; MAPA_ROT.isla = ['ISLA GRIS', -1]; MAPA_PADRE.guarida = 'isla'; MAPA_CAMINOS.push(['playa', 'isla']);
const MAPA_OCULTO = { isla: () => !EPIS_HECHO('graznar') };
/* la guarida en el juego: el rayo, la consola, la silla del Doctor, la gelatina y los vecinos grises en sus pedestales */
function guaridaJuego(t, items) {
  const F = PRG.f, rescate = F.gArcoiris ? clamp((G.rt - (G.gArcoT ?? -9)) / 2) : 0;
  drawGuarida(t, { dark: !!G.alarma && !F.drbeige, chair: F.gTrampa ? 1 : 0, ray: { charge: F.gArcoiris ? 0 : .5, alarm: !!G.alarma, rainbow: F.gArcoiris && !F.gBoton }, con: { lev: F.gArcoiris ? 1 : 0, cap: F.gBoton ? 1 : 0, press: !!F.gBoton },
    items: put_ => {
      /* la baldosa NO PISAR */
      put_(GU.JEL.z + 80, () => { const x = GU.JEL.x, z = GU.JEL.z, P = poly3([[x - 40, -.4, z - 30], [x + 40, -.4, z - 30], [x + 40, -.4, z + 30], [x - 40, -.4, z + 30]]); if (P) { ctx.fillStyle = F.gTrampa ? 'rgb(200,60,50)' : 'rgb(220,190,60)'; ctx.fill(P); } });
      if (G.qte) put_(GU.JEL.z - GU.JEL.d / 2, () => jellyBox(G.rt, { drop: 1, wob: .3 + G.qte.n * .12 }));
      /* los becarios de los cubículos (de espaldas, tecleando) mientras no suena la alarma */
      if (!G.alarma && !F.drbeige) for (const [i, [x, z]] of BEC_TECLEAN.entries()) put_(z, () => pxDraw('becario', { blink: (G.rt * .4 + i * .2) % 1 < .05 }, x, Math.floor(G.rt * 8 + i) % 2, z, {}));
      /* los vecinos convertidos, en su estantería de trofeos (el arcoíris les devuelve el color) */
      if (rescate < 1) for (const [x, z, id] of GU.TRO) put_(z, () => { box3({ x0: x - 30, x1: x + 30, y0: -20, y1: 0, z0: z - 24, z1: z + 24 }, { front: [80, 80, 86], top: [110, 110, 116] }); zapDraw(id, { wide: rescate > 0 }, x, 20, z, 1 - rescate, { rainbow: true }); });
      items(put_);
    } });
}
const BEC_TECLEAN = [[-620, 600], [-490, 600], [-360, 600], [-560, 800], [-300, 800]];
/* ---------- el día del episodio (su «mañana»: el prólogo de la película) ---------- */
DIAS.E1 = { hora: 7.4, est: '', equipo: ['migas', 'fedora', 'paraguas', 'silbato'], alAbrir: () => { PRG.f.periodico = true; asegura('guarida'); },
  planos: () => [
    { d: 7.8, zona: 'parque', hora: 23.8, x: 3400, zoom: 1.6, zc: 760, sy: 100, musica: null, al: () => { G.zonaOpt = {}; },
      actores: t => { const x = lerp(2700, 4300, clamp(t / 7.6)), mv = { legL: Math.floor(t * 8) % 2 ? 2 : 0 };
        return [aFlota(ESTQ.x, ESTQ.z, { coat: 'none', blink: t < 3.6, wide: t > 3.6 }, { bob: Math.sin(t * 2) }), aNpc('becario', x - 60, 600, mv), aNpc('becario', x + 60, 600, mv),
          aDibuja(601, () => plasticDraw('anselmo', {}, x, 30, 601, { rot: Math.PI / 2 }))]; },
      subs: [[.3, 'narr', 'EL ESTANQUE DEL PARQUE. LAS 23:47. UN AÑO DESPUÉS.'], [2.4, 'becario', '¿Y ese pato?'], [4.0, 'becario', 'Es un pato. Los patos no ven nada.'], [6.2, 'ramiro', 'Cuac.', { coat: 'none' }]] },
    { d: 4.6, x: ESTQ.x + 30, zoom: 3.4, zc: ESTQ.z, yc: -20, sy: 30,
      actores: t => t < 1.2 ? [aFlota(ESTQ.x, ESTQ.z, { coat: 'none' }, { bob: Math.sin(t * 2) - t * 10 })] : t < 2.2 ? [] : [aFlota(ESTQ.x, ESTQ.z, { angry: true }, { bob: Math.sin(t * 2) })],
      encima: t => { cineOno('¡GLUB!', ESTQ.x, 20, ESTQ.z, t, 1.1, '#bfe8ff'); cineOno('¡FLOP!', ESTQ.x, 60, ESTQ.z, t, 2.2, '#ffffff'); }, fx: [[1.1, sfxZambullida], [2.2, sfxPuff]],
      subs: [[2.6, 'ramiro', 'Esto huele a sinergia.', { angry: true }]] },
    { d: 3.6, negro: true, musica: 'creditos', fx: [[0, () => sfxEspia(2)]], card: { s1: 'LICENCIA PARA GRAZNAR', s2: 'EPISODIO 1 · DESPUÉS DEL PRIMER AÑO', t0: .2, col: '#ffd84a' } },
  ],
  cuartel: [['rosa', 'Llega tarde, Lagos.'], ['ramiro', 'Lagos. Ramiro Lagos.'], ['rosa', 'Ya sé cómo se llama. Trabaja aquí.'],
    ['rosa', 'Vecinos convertidos en objetos grises. Y un nombre: el Doctor Beige. Un archivador normal... hasta que lo ascendieron.'],
    ['tetera', 'Le he planchado el periódico de los agujeros, cielo. Y lleve el paraguas: las islas tienen ventanas.', { happy: true }],
    ['rosa', 'Al amanecer, vigile la calle Almagre. Delante de Molienda. Escondido.']] };
/* ---------- el objetivo del episodio ---------- */
function objetivoEpisodio() {
  const F = PRG.f;
  if (!F.gCalle) return F.gCalleVisto ? 'LOS BECARIOS DE SINERGIA: DELANTE DE MOLIENDA' : G.zona === 'calle' ? 'DELANTE DE MOLIENDA: ESCÓNDETE DETRÁS DEL PERIÓDICO Y VIGILA' : 'VE A LA CALLE ALMAGRE, DELANTE DE MOLIENDA';
  if (!F.gMuelle) return 'LA ISLA GRIS: LIMPIA EL MUELLE';
  if (!F.gCaja) return 'MÉTETE EN UNA CAJA DE SINERGIA (EN EL MUELLE)';
  if (!F.gTrampa) return 'DENTRO DE LA CAJA: CRUZA LA OFICINA HACIA LA CONSOLA';
  if (!F.drbeige) return G.qte ? '¡ROMPE LA GELATINA! (GOLPE, MUCHAS VECES)' : !F.gAlarma ? '¡ALARMA! LOS BECARIOS DE LA OFICINA' : 'EL DOCTOR BEIGE';
  if (!F.gArcoiris) return 'LA CONSOLA: TIRA DE LA PALANCA «INVERTIR SINERGIA»';
  return 'LA CONSOLA: EL BOTÓN «AUTODESTRUCCIÓN · NO PULSAR»';
}
/* ---------- lo que hay en cada sitio durante el episodio ---------- */
function episodioCosas(L) {
  const F = PRG.f, z = G.zona;
  if (casoHoy() !== 'E1') return;
  if (z === 'calle' && !F.gCalle) L.push({ x: 9300, z: 600, label: 'ESCONDERSE DETRÁS DEL PERIÓDICO Y VIGILAR', r: 140, rz: 80, actor: { z: 600, draw: () => cosaBrillo(9300, 20, 600, '255,240,180') },
    accion: () => F.gCalleVisto ? decir([['narr', '¡LOS BECARIOS DE LA FURGONETA SIGUEN AHÍ!']], () => empiezaEncuentro('gCalle')) : cine(ESC.gCalle(), () => { F.gCalleVisto = true; guarda(); empiezaEncuentro('gCalle'); }) });
  if (z === 'isla' && F.gMuelle && !F.gCaja) L.push({ x: 380, z: 740, label: 'METERSE EN UNA CAJA DE SINERGIA', r: 120, rz: 80, actor: { z: 742, draw: () => cosaBrillo(380, 30, 742, '255,230,170') },
    accion: () => cine(ESC.gCaja(), () => { F.gCaja = true; llegaTrasCine(); guarda(); }) });
  if (z === 'guarida' && F.drbeige && !F.gArcoiris) L.push({ x: 425, z: 540, label: 'TIRAR DE LA PALANCA: «INVERTIR SINERGIA»', r: 120, rz: 90, actor: null,
    accion: () => cine(ESC.gArcoiris(), () => { F.gArcoiris = true; G.gArcoT = G.rt; guarda(); }) });
  if (z === 'guarida' && F.gArcoiris && !F.gBoton) L.push({ x: 470, z: 540, label: 'PULSAR EL BOTÓN «AUTODESTRUCCIÓN · NO PULSAR»', r: 120, rz: 90, actor: null,
    accion: () => { F.gBoton = true; cine(ESC.gHuida(), finEpisodioGraznar); } });
}
/* al entrar: la isla (el muelle), la guarida con la caja (el becario de la bienvenida y la baldosa) */
function episodioAlEntrar(z) {
  const F = PRG.f; if (casoHoy() !== 'E1') return;
  if (z === 'isla' && F.gFurgo && !F.gMuelle) decir([['ramiro', 'Una isla con forma de grapadora. Qué sutil.'], ['narr', '¡LOS BECARIOS DEL MUELLE TE HAN VISTO!']], () => empiezaEncuentro('gMuelle'));
  if (z === 'guarida' && F.gCaja && !F.gTrampa) { G.R.caja = true; G.saludo = false; }
  /* si ha caído en la guarida, vuelve a la oficina: la reunión de emergencia sigue (o el Doctor le espera) */
  if (z === 'guarida' && F.gTrampa && !F.drbeige && !G.qte) { G.alarma = true; decir([['becario', '¡Ahí está otra vez! ¡A la sala de reuniones!', { wide: true }]], () => F.gAlarma ? cine(ESC.beigeSale(), () => empiezaEncuentro('drbeige')) : empiezaEncuentro('gAlarma')); }
}
/* cada paso del episodio que no es una cosa: el saludo del becario, la baldosa y la gelatina */
function episodioTick(R, hit) {
  const F = PRG.f; if (G.zona !== 'guarida' || casoHoy() !== 'E1') return false;
  if (R.caja && !G.saludo && R.x > -420) { G.saludo = true; decir([['becario', '¿Eres el nuevo? Aquí no se ríe.'], ['ramiro', 'Cuac.'], ['becario', 'Eso ha sido casi una risa. Siga.']]); return true; }
  if (R.caja && !F.gTrampa && R.x > GU.JEL.x - 50) { R.caja = false; F.gTrampa = true; R.x = GU.JEL.x; R.z = clamp(GU.JEL.z, ZN().z0, ZN().z1); cine(ESC.gGelatina(), () => { G.qte = { n: 0, need: 12 }; guarda(); }); return true; }
  /* la gelatina: a golpes (o saltando) hasta que revienta */
  if (G.qte) { if (hit.atk || hit.jump || hit.spc) { G.qte.n++; sacude(2); sfxPloc(.6); fxOno(['¡ÑIC!', '¡BLOB!', '¡ÑAC!'][G.qte.n % 3], R.x + (G.rng() - .5) * 60, 90, R.z, '#a0f080', .4); }
    if (G.qte.n >= G.qte.need) { G.qte = null; sacude(14); sfxBoom(); fxOno('¡SPLOTCH!', R.x, 110, R.z, '#a0f080', 1.4); fxSalpica(R.x, 40, R.z, 2.4, false, false); G.alarma = true;
      decir([['becario', '¡Alto! ¡Rellene el formulario de fuga!', { wide: true }]], () => empiezaEncuentro('gAlarma')); }
    return true; }
  return false;
}
/* el final: el epílogo, el sello y lo que se abre */
function finEpisodioGraznar() {
  cine(ESC.gEpilogo(), () => { const F = PRG.f; llegaTrasCine(); (F.epis || (F.epis = {})).graznar = 'hecho'; G.alarma = false; G.R.caja = false; F.visitadas.isla = true; F.visitadas.guarida = true;
    cierraCaso('E1'); G.hora = 9; guarda();
    decir([['narr', 'EPISODIO 1 CERRADO. LA ISLA GRIS Y LA GUARIDA YA SALEN EN EL MAPA.'], ['narr', 'Y EN EL HOTEL MEDIALUNA, DOÑA PAZ HA ABIERTO LA PUERTA DE LA AZOTEA. ALGUIEN ESTÁ MONTANDO UNA ANTENA...']]); });
}
/* una cinemática que acaba en otra zona: se llega de verdad (se limpia la pelea y salta lo que pase al entrar) */
function llegaTrasCine() { G.ents = []; G.fx = []; G.proj = []; G.arcos = []; G.bocas = []; G.peligros = []; G.sombrero = null; llega(); }
/* ---------- los encuentros del episodio ---------- */
Object.assign(ENCUENTROS, {
  gCalle: { zona: 'calle', olas: [['becario', 'becario', 'becario'], ['becario', 'becario', 'becario', 'becario']], de: 'lado', titulo: ['¡BECARIOS DE SINERGIA!', '¡PELEA!'],
    fin: () => cine(ESC.gFurgo(), () => { PRG.f.gCalle = true; PRG.f.gFurgo = true; G.hora = 19.2; llegaTrasCine(); guarda(); }) },
  gMuelle: { zona: 'isla', olas: [['becario', 'becario', 'becario'], ['becario', 'becario', 'becario', 'becario', 'becario']], de: 'lado', titulo: ['EL MUELLE', '¡PELEA!'],
    fin: () => { PRG.f.gMuelle = true; guarda(); decir([['narr', 'EN EL MUELLE QUEDAN CAJAS DE SINERGIA VACÍAS. CON DOS RANURAS. DEL TAMAÑO DE UN PATO.']]); } },
  gAlarma: { zona: 'guarida', olas: [['becario', 'becario', 'becario', 'becario'], ['becario', 'becario', 'becario', 'becario', 'becario']], de: 'lado', titulo: ['¡ALARMA!', 'REUNIÓN DE EMERGENCIA'],
    fin: () => { PRG.f.gAlarma = true; guarda(); cine(ESC.beigeSale(), () => empiezaEncuentro('drbeige')); } },
  drbeige: { zona: 'guarida', olas: [['jefe:drbeige']], de: 'lado', titulo: ['EL DOCTOR BEIGE', '¡PELEA!'], musica: 'jefe',
    fin: () => cine(ESC.beigeCae(), () => { PRG.f.drbeige = true; G.alarma = false; G.R.hp = RAM.HP; guarda(); decir([['narr', 'EL DOCTOR BEIGE HA HUIDO A SU CÁPSULA. LA CONSOLA ESTÁ JUNTO AL RAYO.']]); }) },
});
/* ======================================================================
   EL DOCTOR BEIGE (jefe): un archivador de tres cajones con Grapita. Grapas en abanico, el Rayo Sinergia de lado (si toca,
   Ramiro se queda gris un rato: lento y sin poder pegar), embestida con los cajones abiertos (y se le atascan: ahí),
   Grapita como bumerán y, en la fase 2, una reunión de becarios.
   ====================================================================== */
JEFES.drbeige = { voz: { base: 150, onda: 'square' }, cara: f => elencoCanvas('beige', { laugh: f.talk || f.quack, wide: f.wide, angry: !f.happy }), spawn: (R, Z) => [clamp(R.x + 380, Z.x0 + 120, Z.x1 - 120), R.z],
  nombre: 'EL DOCTOR BEIGE', lema: 'UN ARCHIVADOR AL QUE ASCENDIERON', hp: 300, k: 1, w: 46, h: 120, sombra: 26, clonk: '¡CLANK!', clonkF: 1.1, fase2: '¡EL DOCTOR BEIGE CONVOCA UNA REUNIÓN!', dist: 280, vel: 120,
  golpes: { grapas: MOV.arcos({ n: 3, n2: 5, sep: 110, r: 44, dmg: 7, tipo: 'grapa', h: 180, sfx: () => sfxClonk(1.6) }),
    rayo: MOV.chorro({ eje: 'x', len: 820, dmg: 8, av: 1.0, col: 'rgba(150,226,255,.85)', y: 70, alDar: R => { R.gris = G.t + 2.6; fxOno('¡RENDERIZADO!', R.x, 90, R.z, '#b8c4cc', 1); } }),
    cajones: MOV.carga({ vel: 700, dmg: 12, despues: 'atascado', ono: '¡CLANK CLANK!' }), grapita: MOV.bumeran({ dist: 560, dmg: 9, pinta: (x, y, z, rot) => grapita(x, y, z, G.t, Math.sin(rot) > 0) }),
    reunion: MOV.llamada({ e: ['becario', 'becario'], de: 'lado', ono: '¡REUNIÓN!' }) },
  ciclo: ['grapas', 'cajones', 'rayo', 'grapas', 'cajones'], ciclo2: ['rayo', 'reunion', 'cajones', 'grapita', 'cajones', 'grapas'], flojo: { atascado: 2.5 }, textoFlojo: { atascado: '¡MI... ERGONOMÍA!' },
  vul: g => g.st === 'atascado', update: jefeMovil,
  actorCine: (f, x, y, z, o = {}) => ({ z, draw: () => { pxShadow('beige', x, z, y); pxDraw('beige', { laugh: f.talk, wide: f.wide, angry: !f.happy }, x, y, z, { flip: true, sq: o.sy }); grapita(x - 40, 52, z - 2, G.rt, !!f.talk); } }),
  alAvisar(g, m) { if (m === 'reunion' && gotaVivas().length > 3) gotaSet(g, 'grapas_av', { mov: 'grapas' }); if (m === 'rayo') sfxVapor(.4); },
  actor(g) { const st = g.st, muere = st === 'muere', a = muere ? 1 - clamp((g.stT - 1.2) / .6) : 1, white = G.t - g.flash < .08;
    const f = { angry: !muere && st !== 'atascado', laugh: st === 'grapas' || st === 'reunion_av', wide: st.endsWith('_av') || st === 'atascado', point: st === 'rayo' || st === 'rayo_av', legL: g.anda ? Math.floor(G.t * 8) % 2 * 2 : 0 };
    return { z: g.z, draw: () => { pxShadow('beige', g.x, g.z, g.y); pxDraw('beige', f, g.x + (st === 'atascado' ? Math.sin(G.t * 30) * 3 : 0), g.y, g.z, { flip: g.face > 0, a, rot: st === 'carga' || st === 'cajones' ? g.dir * .12 : 0 });
      if (white) { ctx.save(); ctx.globalAlpha = .5; pxDraw('beige', f, g.x, g.y, g.z, { flip: g.face > 0, a: .5 }); ctx.restore(); }
      if (st !== 'grapita' && !muere) grapita(g.x + (g.face > 0 ? 40 : -40), 52, g.z - 2, G.t, st === 'grapas' || st === 'grapas_av');
      if (st.endsWith('_av')) avisoPx(g.x, g.y + 140, g.z); jefeMovilFx(g); } }; },
};
/* la grapa en arco (las de Grapita) */
function grapaDraw(x, y, z, rot) { const p = devAt(x, y, z), s = Math.max(2, cellAt(z) * 1.2); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = '#1e1a1e'; ctx.fillRect(-5 * s, -3 * s, 10 * s, 5 * s); ctx.fillStyle = '#c8ccd4'; ctx.fillRect(-4 * s, -2 * s, 8 * s, s); ctx.fillRect(-4 * s, -2 * s, s, 3 * s); ctx.fillRect(3 * s, -2 * s, s, 3 * s); ctx.restore(); T0(); }
/* ---------- las cinemáticas del episodio ---------- */
const VAN_Z = 960;
Object.assign(ESC, {
  /* la calle al amanecer: Iván saluda al periódico; la furgoneta; el rayo */
  gCalle: () => ({ musica: null, planos: [
    { d: 6.0, zona: 'calle', hora: 7.4, x: 9200, zoom: 2.0, zc: 600, sy: 100,
      actores: t => [aDibuja(600, () => newspaper(t, 9300, 600, {})), aNpc('ivan', lerp(8600, 9150, clamp(t / 3)), 610, { legL: t < 3 ? Math.floor(t * 8) % 2 * 2 : 0 })],
      subs: [[1.8, 'ivan', 'Buenos días, señor periódico.'], [4.2, 'ramiro', 'Cuac.']] },
    { d: 7.4, x: 9100, zoom: 1.4, zc: 700, sy: 110, fx: [[4.6, () => sfxVapor(1)], [4.6, sfxPuff]],
      actores: t => [aDibuja(VAN_Z, () => bill(PROPX.van, lerp(7600, 9000, sm(clamp(t / 2.2))), 0, VAN_Z)), aDibuja(600, () => newspaper(t, 9300, 600, {})),
        aNpc('becario', 9000, 760, {}, {}), aDibuja(610, () => zapDraw('ivan', { wide: true }, 9150, 0, 610, clamp((t - 4.6) / 1.2), {})),
        aDibuja(700, () => { if (t > 4.4 && t < 5.4) zapBolt(t, [9000, -40, 760], [9150, -40, 610], 1); })],
      subs: [[2.4, 'becario', '¿Tiene un minuto para hablar de productividad?'], [4.0, 'ivan', '¿Eh?', { wide: true }]] },
    { d: 4.0, x: 9300, zoom: 3.0, zc: 600, yc: -30, sy: 40, actores: () => [aRam(9300, 600, { angry: true }), aDibuja(612, () => plasticDraw('ivan', {}, 9150, 0, 612))],
      subs: [[.4, 'ramiro', 'Esto se acaba de volver personal.', { angry: true }]] },
  ] }),
  /* el parachoques: la furgoneta se lleva a Iván (gris) y a Ramiro colgado; la Isla Gris, nadando */
  gFurgo: () => ({ musica: 'pelea', zonaFin: 'isla', rFin: [-300, 760], planos: [
    { d: 4.4, zona: 'calle', x: 9400, x2: 10600, zoom: 1.3, zc: 760, sy: 120,
      actores: t => { const vx = lerp(9000, 11600, clamp((t - .6) / 3.6)); return [aDibuja(VAN_Z, () => bill(PROPX.van, vx, 0, VAN_Z)), aRam(vx - 200, VAN_Z - 2, { p: 'guard', wide: true }, { y: 20 + Math.abs(Math.sin(t * 9)) * 6 })]; },
      encima: t => cineOno('¡VRRRUM!', 9800, 140, VAN_Z, t, .5, '#ffffff'), subs: [[.4, 'ramiro', 'Cuac.', { angry: true }]] },
    { d: 2.4, negro: true, card: { s1: 'LA ISLA GRIS', s2: 'AL ATARDECER', t0: .1 } },
    { d: 5.2, zona: 'isla', hora: 19.2, x: 0, zoom: 1.3, zc: 600, sy: 120, musica: 'isla',
      actores: t => [aDibuja(560, () => swimDuck(t, lerp(-600, -300, clamp(t / 4.6)), 560, { f: { blink: (t * .4) % 1 < .05 } }))],
      subs: [[.6, 'narr', 'RAMIRO NADA HASTA LA ISLA. CON LA FEDORA PUESTA.']] },
  ] }),
  gCaja: () => ({ musica: null, planos: [
    { d: 3.6, zona: 'isla', x: 380, zoom: 2.6, zc: 760, sy: 80, actores: t => [aDibuja(762, () => boxDisguise(t, 380, 762, { lift: 1 - sm(clamp(t / 1.6)), walking: t > 2.2 }))],
      encima: t => cineOno('¡FLOP!', 380, 70, 762, t, 1.6), fx: [[1.6, sfxPuff]], subs: [[2.2, 'narr', 'UNA CAJA CON PATAS ENTRA EN LA TORRE DE SINERGIA.']] },
  ], zonaFin: 'guarida', rFin: [-650, 420] }),
  /* la baldosa, la gelatina y el monólogo */
  gGelatina: () => ({ musica: null, planos: [
    { d: 2.2, x: GU.JEL.x, zoom: 2.4, zc: GU.JEL.z, sy: 60, fx: [[.3, sfxToc], [1.1, sfxPloc]], actores: t => [aDibuja(GU.JEL.z - 40, () => jellyBox(t, { drop: clamp((t - .6) / .5), squash: t > 1.1 ? .4 * Math.exp(-(t - 1.1) * 4) * Math.cos((t - 1.1) * 18) : 0 })), ...(t < 1.1 ? [aDibuja(GU.JEL.z, () => boxDisguise(t, GU.JEL.x, GU.JEL.z, {}))] : [aRam(GU.JEL.x, GU.JEL.z + 1, { wide: true })])],
      encima: t => { cineOno('¡CLIC!', GU.JEL.x, 30, GU.JEL.z, t, .3); cineOno('¡SPLURT!', GU.JEL.x, 150, GU.JEL.z, t, 1.1, '#a0f080', 1.2); } },
    { d: 14.4, x: 80, zoom: 1.5, zc: 600, sy: 100, musica: 'guarida',
      actores: t => [aRam(GU.JEL.x, GU.JEL.z + 1, { wide: t < 6 }), aDibuja(GU.JEL.z - 40, () => jellyBox(t, { drop: 1, wob: .3 })), aNpc('beige', GU.CHAIR.x - 40, GU.CHAIR.z - 90, { laugh: t > 11.6 && t < 13 }, { flip: true }), aDibuja(GU.CHAIR.z - 92, () => grapita(GU.CHAIR.x - 80, 52, GU.CHAIR.z - 92, t, true))],
      subs: [[.3, 'beige', 'Agente Lagos. Le esperaba.'], [2.4, 'ramiro', 'Lagos. Ramiro Lagos.'], [3.8, 'beige', 'Eso he dicho.'], [5.4, 'beige', 'Mi plan: un Almagre gris. En 3D. Inanimado. Corporativo.'],
        [8.6, 'ramiro', 'Su plan tiene un fallo.'], [10.0, 'beige', '¿Cuál?'], [10.8, 'ramiro', 'Es aburridísimo.'], [12.2, 'beige', '¡Exacto! Le dejo con el rayo cargando. Tengo una reunión.', { laugh: true }]] },
  ] }),
  beigeSale: () => escenaSale('drbeige', { zona: 'guarida', pos: [260, 0, 460], ram: [-160, 420], zc: 420, zoom: 1.3, ono1: '¡CLANK!', ono2: '¡¿QUIÉN?!', col: '#d8c8a0',
    subs: [[.2, 'beige', '¿Quién ha roto mi gelatina de lima?', { wide: true }], [3.0, 'ramiro', 'Cuac.'], [4.0, 'beige', '¡Grapita, al ataque! ¡Esto va al acta!', { laugh: true }]], dur: 7.6 }),
  beigeCae: () => escenaCae('drbeige', { zona: 'guarida', pos: [220, 0, 460], ram: [-80, 420], zc: 420, zoom: 1.5, cara: t => ({ wide: true, happy: false }),
    subs: [[.2, 'beige', '¡Mi... ergonomía!', { wide: true }], [2.4, 'ramiro', 'Reunión terminada.'], [4.4, 'beige', '¡Esto no ha terminado, Lagos! ¡Mi cápsula!', { wide: true }]], dur: 6.6 }),
  /* la palanca: el rayo sale arcoíris y devuelve el color a los vecinos */
  gArcoiris: () => ({ musica: 'creditos', planos: [
    { d: 3.4, negro: true, actores: t => [aDibuja(0, () => consolaTop(t, { lev: sm(clamp((t - .6) / .8)), txt: '00:42' }))], fx: [[.8, sfxCoge]] },
    { d: 7.8, x: 420, zoom: 1.4, zc: 700, sy: 110, al: () => { G.gArcoT = G.rt; },
      actores: t => GU.TRO.map(([x, z, id], i) => aDibuja(z, () => { box3({ x0: x - 30, x1: x + 30, y0: -20, y1: 0, z0: z - 24, z1: z + 24 }, { front: [80, 80, 86], top: [110, 110, 116] }); zapDraw(id, { wide: t > 3, happy: t > 4 }, x, 20, z, 1 - clamp((t - .6 - i * .4) / 1.4), { rainbow: true }); })),
      encima: t => rayBeam(t, 1, true), fx: [[.5, () => sfxVapor(1.2)]],
      subs: [[3.2, 'ivan', '...eche. ¿Qué me perdí?', { wide: true }], [5.0, 'anselmo', '¡Vuelvo a tener piernas!', { happy: true }], [6.6, 'beige', '¡¿Quién ha tocado mi trimestre?!', { wide: true }]] },
  ] }),
  /* el botón, el paraguas y la explosión (y el Doctor que sale volando) */
  gHuida: () => ({ musica: 'creditos', zonaFin: 'parque', rFin: [3500, 600], planos: [
    { d: 3.0, negro: true, actores: t => [aDibuja(0, () => consolaTop(t, { lev: 1, cap: 1, press: t > 1.2, txt: t > 1.2 ? '00:10' : '00:42', alarm: t > 1.2 }))], fx: [[1.2, sfxNo], [1.3, () => sfxEspia(2.4)]] },
    { d: 9.4, zona: 'isla', x: 300, zoom: 1.0, zc: 1600, sy: 40, yc: -400, fx: [[3.2, sfxBoom], [3.3, () => sacude(20)]],
      actores: t => [aDibuja(800, () => glideDuck(t, lerp(0, 600, clamp(t / 9)), lerp(700, 220, clamp(t / 9)), lerp(1400, 800, clamp(t / 9)), { f: { shades: true, quack: t > 7 && t < 7.6 } }))],
      encima: t => { const c = toPx(PJ(IS.X, -380, IS.Z)), R_ = 1500 * PS(IS.Z) * U; islandBoom(t, t - 3.2, c[0], c[1], R_);
        if (t > 4.4 && t < 7.4) { const u = (t - 4.4) / 3, bx = lerp(c[0], W * 1.1, u), by = c[1] - Math.sin(u * PI) * H * .45, cell = Math.max(1, Math.round(H / 260)); blitPx(elencoCanvas('beige', { party: true, laugh: true }), bx, by, cell, { rot: u * 9 }); } },
      subs: [[1.0, 'narr', 'AUTODESTRUCCIÓN EN DIEZ... NUEVE...'], [4.8, 'beige', '¡WIIIIIII!', { laugh: true }], [7.0, 'ramiro', 'Cuac.', { shades: true }]] },
  ] }),
  /* el epílogo, en el estanque, por la mañana */
  gEpilogo: () => ({ musica: 'titulo', zonaFin: 'parque', rFin: [3500, 600], planos: [
    { d: 9.6, zona: 'parque', hora: 8.0, x: 3400, zoom: 1.7, zc: 700, sy: 90,
      actores: t => [aFlota(ESTQ.x, ESTQ.z, { coat: 'none', blink: (t * .4) % 1 < .05 }, { bob: Math.sin(t * 2) }), aNpc('teo', lerp(2600, 4300, clamp(t / 3)), 600, { clogs: true, cup: true, legL: Math.floor(t * 8) % 2 * 2 }), aNpc('ivan', 3700, 580, { happy: true }, { flip: true })],
      subs: [[.3, 'teo', '¡Buenos días, Ramiro!', { happy: true }], [3.0, 'ivan', 'Anoche soñé que era minimalista.'], [6.0, 'ramiro', 'Cuac.', { coat: 'none' }]] },
    { d: 3.0, x: ESTQ.x, zoom: 3.6, zc: ESTQ.z, yc: -20, sy: 30, actores: t => [aFlota(ESTQ.x, ESTQ.z, { blink: t > 1.4 && t < 1.7 }, { bob: Math.sin(t * 2) })], fx: [[1.4, () => sfxEspia(1)]] },
    { d: 4.4, negro: true, musica: 'creditos', card: { s1: 'LICENCIA PARA GRAZNAR', s2: 'RAMIRO LAGOS VOLVERÁ EN «SOLO SE NADA DOS VECES»', t0: .2 } },
  ] }),
});
