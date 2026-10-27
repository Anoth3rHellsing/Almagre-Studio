/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LAS ESCENAS DE LOS JEFES Y EL FINAL
   Cada jefe: «Sale» (aparece, cartel con su nombre y su lema, dos o tres frases) y «Cae» (el chiste de después).
   Y el final del año: la tarta de pan, «Lagos. Ramiro Lagos.» y la carta que Rosa guarda en el cajón.
   ===================================================================== */
/* un jefe en una cinemática: su lienzo a su escala, con sombra */
const aJefe = (c, x, y, z, k, o = {}) => ({ z, draw: () => { sombraPx(x, z, y, o.sombra || 26, k * .9); spritePose(c, x, y, z, { k, foot: c.width / 2, flip: !!o.flip, rot: o.rot || 0, sx: o.sx || 1, sy: o.sy || 1, white: o.white || 0 }); if (o.despues) o.despues(); } });
/* el Rey Gotón (una gota grande con su chapa) y su versión diminuta del final */
const aRey = (x, y, z, k, f = {}, o = {}) => ({ z, draw: () => { sombraPx(x, z, y, 22, k * .9); const c = gotaCanvas({ angry: true, ph: Math.floor(G.rt * 5) % 2, ...f });
  spritePose(c, x, y, z, { k, foot: 9, sx: o.sx || 1, sy: o.sy || 1 }); spritePose(coronaCanvas(), x, y + 58 * k * (o.sy || 1) - 4, z + .1, { k: 1.4, foot: 9, rot: Math.sin(G.rt * 3) * .1 }); } });
/* la tarta de pan de la Tetera */
function tartaDraw(x, y, z) { const p = devAt(x, y, z), s = Math.max(2, cellAt(z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#2a1e18'; ctx.fillRect(p[0] - 9 * s, p[1] - 9 * s, 18 * s, 9 * s); ctx.fillStyle = '#d8a860'; ctx.fillRect(p[0] - 8 * s, p[1] - 8 * s, 16 * s, 7 * s); ctx.fillStyle = '#f4ead8'; ctx.fillRect(p[0] - 8 * s, p[1] - 8 * s, 16 * s, 2 * s);
  ctx.fillStyle = '#e04040'; ctx.fillRect(p[0] - s, p[1] - 12 * s, 2 * s, 4 * s); ctx.fillStyle = '#ffd84a'; ctx.fillRect(p[0] - s, p[1] - 14 * s, 2 * s, 2 * s); ctx.restore(); T0(); }
/* un bigote de espuma bajo el pico de Ramiro (después del capuchino) */
function bigoteEspuma(x, z, flip) { const p = devAt(x + (flip ? -1 : 1) * 15, 36, z), s = Math.max(2, cellAt(z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fbf6ea'; ctx.fillRect(p[0] - 4 * s, p[1], 8 * s, 2 * s); ctx.fillRect(p[0] - 5 * s, p[1] + s, 2 * s, 2 * s); ctx.fillRect(p[0] + 3 * s, p[1] + s, 2 * s, 2 * s); ctx.restore(); T0(); }
Object.assign(ESC, {
  /* ---------- 1 · EL LEÓN DEL CAÑO ---------- */
  leonSale: () => ({ musica: null, planos: [
    { d: 2.8, zona: 'plaza', x: 0, zoom: 1.5, zoom2: 1.7, zc: 760, sacude: t => t > .8 ? 3 : 0,
      actores: () => [aRam(-260, 640, { wide: true }), aNpc('severino', 260, 720, { wide: true }, { flip: true })],
      encima: t => { cineOno('¡GLU GLU!', 0, 120, 900, t, .6, '#bfe8ff', 1.2); cineOno('¡GLU GLU GLU!', 40, 160, 900, t, 1.6, '#bfe8ff', 1.1); }, fx: [[.6, sfxGlub], [1.6, sfxGlub]] },
    { d: 2.6, x: 0, zoom: 2.4, zc: 740, yc: -80, sy: 40, sacude: t => t < 1.2 ? 5 : 0,
      actores: t => [aJefe(leonCanvas({ boca: t > .5, wide: t < .5 }), 0, 0, 740, 1.7, { sy: .1 + .9 * sm(clamp(t / .6)), sombra: 30 })],
      encima: t => cineOno('¡GROAAAR!', 0, 200, 740, t, .5, '#ffd84a', 1.6), fx: [[.4, sfxRugido], [.4, sfxPuff]] },
    { d: 3.0, x: 0, zoom: 1.9, zc: 740, sy: 120, musica: 'jefe', fx: [[0, sfxJefe]],
      actores: () => [aJefe(leonCanvas({ boca: true }), 0, Math.abs(Math.sin(G.rt * 6)) * 6, 740, 1.7)], card: { s1: 'EL LEÓN DEL CAÑO', s2: 'ESCUPE MÁS QUE HABLA', t0: .15 } },
    { d: 8.6, x: -60, zoom: 1.5, zc: 700, sy: 120, musica: 'jefe',
      actores: t => [aJefe(leonCanvas({ boca: t > 4.6 && t < 6 ? true : Math.floor(t * 8) % 2 === 0 }), 0, 0, 740, 1.7), aRam(-260, 640, { p: t > 6.2 ? 'guard' : 'stand', angry: t > 6.2 }), aNpc('severino', 260, 720, { wide: true }, { flip: true })],
      subs: [[.2, 'severino', 'Doy fe de que esto no es normal.', { wide: true }], [2.0, 'ramiro', 'Cuac.'], [3.0, 'leon', '¡GLUB! ¡Tres días con algo atravesado y nadie me hace caso!', { talk: true }], [6.2, 'leon', '¿Cuac? ¡CUAC te voy a dar yo!', { talk: true }]] },
  ] }),
  leonCae: () => ({ musica: 'titulo', planos: [
    { d: 3.0, zona: 'plaza', x: -80, zoom: 2.0, zc: 700, sy: 100,
      actores: t => { const u = clamp((t - .9) / .9), a = []; a.push(aJefe(leonCanvas({ x: t < .9, boca: t >= .9 && t < 1.4 }), 0, 0, 740, 1.7, { rot: t < .9 ? Math.sin(t * 20) * .08 : 0 }), aRam(-220, 650, { wide: t > 1.8 }));
        if (t > .9 && u < 1) a.push(aDibuja(700, () => { const p = devAt(lerp(0, -200, u), 90 + 140 * 4 * u * (1 - u), lerp(740, 660, u)), s = Math.max(2, cellAt(700)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = '#c89a40'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.arc(p[0], p[1], 3 * s, 0, TAU); ctx.stroke(); ctx.restore(); T0(); }));
        return a; },
      encima: t => cineOno('¡PTUI!', 0, 140, 740, t, .9, '#ffffff', 1), fx: [[.9, sfxPtui], [1.85, sfxToc]] },
    { d: 8.2, x: -40, zoom: 1.6, zc: 700, sy: 110,
      actores: t => [aJefe(leonCanvas({}), 0, 0, 740, 1.7), aRam(-220, 650, {}), aNpc('severino', 260, 720, {}, { flip: true })],
      subs: [[.2, 'leon', '¡Ah! Mucho mejor. Tres días con una arandela en el gaznate.', { talk: true }], [3.0, 'leon', 'Toma, pato. Quédatela. Yo no quiero volver a verla.', {}], [5.6, 'severino', 'Doy fe... de que me voy a sentar.']] },
  ] }),
  /* ---------- 2 · OLGA LA OLA ---------- */
  olgaSale: () => ({ musica: null, planos: [
    { d: 3.0, zona: 'playa', x: 1760, zoom: 2.4, zc: 980, yc: -40, sy: 60,
      actores: () => [aDibuja(990, () => castilloDraw(1780, 990)), aPat(1750, 980, { blink: Math.floor(G.rt * 2) % 3 === 0 }, { y: 26 })], subs: [[.4, 'patito', '¡Pío!', { quack: true }]] },
    { d: 2.8, x: 1600, zoom: 1.2, zc: 900, sy: 150,
      actores: t => [aJefe(olgaCanvas({ wide: true }), 1700, 0, 1070, 1.9, { sy: .15 + .85 * sm(clamp(t / 1.2)), sombra: 40 }), aRam(1420, 760, { wide: t > 1 }), aDibuja(990, () => castilloDraw(1780, 990)), aPat(1750, 980, { wide: true }, { y: 26 })],
      encima: t => cineOno('¡PRRRIT!', 1700, 220, 1070, t, 1.3, '#ffffff', 1.2), fx: [[.2, sfxGlub], [1.3, sfxSilbato]] },
    { d: 3.0, x: 1650, zoom: 1.5, zc: 1000, sy: 140, musica: 'jefe', fx: [[0, sfxJefe]],
      actores: () => [aJefe(olgaCanvas({ boca: true }), 1700, 0, 1070, 1.9, { sx: 1 + .03 * Math.sin(G.rt * 3), sombra: 40 })], card: { s1: 'OLGA LA OLA', s2: 'SOCORRISTA. NADIE SABE DE QUIÉN', t0: .15, col: '#9fe3ff' } },
    { d: 9.2, x: 1580, zoom: 1.3, zc: 900, sy: 150, musica: 'jefe',
      actores: t => [aJefe(olgaCanvas({ boca: Math.floor(t * 8) % 2 === 0 }), 1700, 0, 1070, 1.9, { sombra: 40 }), aRam(1420, 760, { wide: t > 4 && t < 6 }), aDibuja(990, () => castilloDraw(1780, 990)), aPat(1750, 980, {}, { y: 26 })],
      subs: [[.2, 'olga', '¡Aquí no se baña nadie sin mi permiso! ¡Ni los patitos!', { talk: true }], [3.4, 'ramiro', 'Cuac.'], [4.4, 'olga', '¿Y ese bañador? ¿Una gabardina? ¡A LA DUCHA!', { talk: true, wide: true }], [7.4, 'patito', '¡Pío!', { wide: true }]] },
  ] }),
  olgaCae: () => ({ musica: 'titulo', planos: [
    { d: 8.6, zona: 'playa', x: 1600, zoom: 1.6, zc: 900, sy: 130,
      actores: t => [aJefe(olgaCanvas({ x: t < 1.5, boca: t > 1.5 && Math.floor(t * 6) % 2 === 0 }), 1600, 0, 960, .8, { sombra: 18 }), aRam(1420, 800, {}), aDibuja(990, () => castilloDraw(1780, 990)), aPat(1750, 980, { quack: t > 6.4 && t < 7 }, { y: 26 })],
      subs: [[.6, 'olga', 'Vale, vale... Baño permitido.', { x: true }], [3.2, 'olga', '...Pero con manguitos.', { talk: true }], [5.4, 'ramiro', 'Cuac.'], [6.4, 'patito', '¡Pío!', { quack: true }]] },
  ] }),
  /* ---------- 3 · VAPORETTA ---------- */
  vaporSale: () => ({ musica: null, planos: [
    { d: 3.4, zona: 'molienda', x: 280, zoom: 2.0, zc: 680, sy: 110, sacude: t => t > 1 ? 2 : 0,
      actores: t => [aJefe(vaporCanvas({ p: Math.min(4, Math.floor(t * 2)) }), 230, 105, 712, 1.2, { rot: Math.sin(t * 30) * .03 * (t > 1 ? 1 : 0) }), aNpc('valeria', VALC.x, VALC.z, { wide: true }, { y: VALC.y, flip: true })],
      encima: t => { cineOno('¡FIIIIIII!', 230, 260, 712, t, 1, '#ffffff', 1.6); if (t > 1) humito({ x: 230, y: 40, z: 712 }); }, fx: [[1, sfxSilbato], [2, sfxSilbato]],
      subs: [[.2, 'valeria', '¿Vaporetta? ¿Qué te pasa, bonita?', { wide: true }]] },
    { d: 1.6, x: 280, zoom: 1.6, zc: 620, sy: 130, sacude: t => t > .8 && t < 1.2 ? 9 : 0,
      actores: t => { const u = clamp(t / .8); return [aJefe(vaporCanvas({ p: 4, boca: true }), lerp(230, 340, u), 105 * (1 - u) + 120 * 4 * u * (1 - u), lerp(712, 590, u), lerp(1.2, 1.6, u)), aNpc('valeria', VALC.x, VALC.z, { wide: true, mouthO: true }, { y: VALC.y, flip: true })]; },
      encima: t => cineOno('¡CLONK!', 340, 120, 590, t, .8), fx: [[.8, sfxBrum]] },
    { d: 3.0, x: 340, zoom: 2.0, zc: 590, sy: 120, musica: 'jefe', fx: [[0, sfxJefe]],
      actores: () => [aJefe(vaporCanvas({ p: 4, calor: true }), 340, 0, 590, 1.6)], encima: () => humito({ x: 340, y: 0, z: 590 }), card: { s1: 'VAPORETTA', s2: 'CAFETERA EXPRÉS. MUY EXPRÉS', t0: .15, col: '#f0c0a0' } },
    { d: 10.2, x: 160, zoom: 1.7, zc: 600, sy: 120, musica: 'jefe',
      actores: t => [aJefe(vaporCanvas({ p: 3, boca: t > 2.4 && t < 3.6 }), 340, 0, 590, 1.6), aRam(-60, 540, { wide: t > 7.4 }), aNpc('valeria', VALC.x, VALC.z, {}, { y: VALC.y, flip: true })],
      encima: t => cineOno('¡PFFFIIII!', 340, 130, 590, t, 2.4, '#ffffff', 1.2), fx: [[2.4, () => sfxVapor(1)]],
      subs: [[.2, 'valeria', '¡Es italiana! ¡Tiene carácter!'], [3.6, 'valeria', 'Dice que hoy he hecho el café con agua de gotera. Y está ofendidísima.'], [7.4, 'ramiro', 'Cuac.'], [8.4, 'valeria', '...Ella dice lo mismo.']] },
  ] }),
  vaporCae: () => ({ musica: 'titulo', planos: [
    { d: 3.2, zona: 'molienda', x: 260, zoom: 2.2, zc: 590, sy: 110,
      actores: t => [aJefe(vaporCanvas({ p: 0, x: t < 1.6 }), 340, 0, 590, 1.6, { rot: t < 1.6 ? Math.sin(t * 24) * .05 : 0 }), aRam(150, 570, {})],
      encima: t => { if (t < 1.6) humito({ x: 340, y: 0, z: 590 }); cineOno('¡TIN!', 300, 60, 600, t, 2, '#ffd84a', .9); if (t > 2) tazaCapuchino(300, 600); }, fx: [[.4, sfxPfff], [2, sfxMoneda]] },
    { d: 9.6, x: 220, zoom: 2.4, zc: 580, sy: 100,
      actores: t => [aJefe(vaporCanvas({ p: 1 }), 340, 0, 590, 1.6), aRam(170, 570, { quack: t > 4 && t < 4.4 }), aNpc('valeria', VALC.x, VALC.z, { happy: t > 5.4 }, { y: VALC.y, flip: true })],
      encima: t => { if (t < 3.6) tazaCapuchino(220, 575); else bigoteEspuma(170, 570, false); },
      subs: [[.2, 'valeria', '...¿Eso es un capuchino? ¿Con un pato dibujado en la espuma?', { wide: true }], [3.6, 'ramiro', 'Cuac.'], [4.8, 'valeria', '¡Te ha quedado bigote!', { happy: true }], [6.6, 'valeria', 'Nunca me había salido uno tan bonito. Invita la casa. Para siempre.', { happy: true }]] },
  ] }),
  /* ---------- 4 · DON HIDRANTE ---------- */
  hidranteSale: () => ({ musica: null, planos: [
    { d: 4.0, zona: 'calle', x: 7200, zoom: 1.8, zc: 580,
      actores: () => [aRam(7050, 560, {}), aNpc('ivan', 7300, 600, { wide: true, mouthO: true }, { flip: true })],
      subs: [[.2, 'ivan', '¡Ramiro! ¡Corre! ¡El hidrante de la esquina se ha soltado!', { wide: true }]] },
    { d: 2.6, x: 7700, zoom: 1.5, zc: 580, sacude: t => (t % .5) < .1 ? 6 : 0,
      actores: t => [aJefe(hidranteCanvas({ boca: true }), 8100 - t * 180, Math.abs(Math.sin(t * 2 * PI)) * 14, 560, 1.8)],
      encima: t => { for (let k = 0; k < 5; k++) cineOno('¡PUM!', 8100 - k * 90, 40, 560, t, k * .5, '#ffffff', .4); }, fx: [[0, sfxAterriza], [.5, sfxAterriza], [1, sfxAterriza], [1.5, sfxAterriza], [2, sfxAterriza]] },
    { d: 3.0, x: 7650, zoom: 2.0, zc: 560, sy: 120, musica: 'jefe', fx: [[0, sfxJefe]],
      actores: () => [aJefe(hidranteCanvas({}), 7640, 0, 560, 1.8)], card: { s1: 'DON HIDRANTE', s2: 'TREINTA AÑOS SIN UN INCENDIO', t0: .15, col: '#ff9a8a' } },
    { d: 7.4, x: 7440, zoom: 1.5, zc: 580, sy: 130, musica: 'jefe',
      actores: t => [aJefe(hidranteCanvas({ boca: Math.floor(t * 8) % 2 === 0 && (t < 2.4 || t > 4.2) }), 7640, 0, 560, 1.8, { flip: false }), aRam(7200, 560, { p: t > 5 ? 'guard' : 'stand', angry: t > 5 }), aNpc('ivan', 7050, 600, { wide: true })],
      subs: [[.2, 'hidrante', '¡Por fin! ¡Algo que mojar!', { talk: true }], [2.6, 'ramiro', 'Cuac.'], [3.6, 'hidrante', '...Un pato. Bueno. Algo es algo.', {}]] },
  ] }),
  hidranteCae: () => ({ musica: 'titulo', planos: [
    { d: 12.4, zona: 'calle', x: 7480, zoom: 1.6, zc: 580, sy: 130,
      actores: t => [aJefe(hidranteCanvas({ sincap: t < 9, triste: t < 8.2, boca: t > 8.2 }), 7600, 0, 560, 1.8, { despues: () => { if (t > 8.2) { const g = { x: 7600, y: 0, z: 560, k: 1.8 }; surtidorTapa(g); } } }), aRam(7300, 560, {}), aNpc('ivan', 7150, 600, { happy: t > 3 })],
      encima: t => cineOno('¡FIUUU!', 7600, 220, 560, t, 8.4, '#bfe8ff', 1.4), fx: [[8.4, sfxChorro]],
      subs: [[.2, 'hidrante', 'Treinta años en esa esquina... y nadie me ha usado nunca.', { triste: true }], [3.2, 'ivan', '¡Pues yo te usaré para regar las macetas!', { happy: true }], [5.6, 'hidrante', '¿...De verdad? ¿Los martes?', { wide: true }], [7.4, 'ivan', 'Y los jueves.', { happy: true }], [9.6, 'narr', 'EN LA TAPA DEL HIDRANTE HAY UNA GOTA GRABADA. ALGUIEN LO DESENROSCÓ A PROPÓSITO.']] },
  ] }),
  /* ---------- 5 · EL REY GOTÓN ---------- */
  reySale: () => ({ musica: null, planos: [
    { d: 3.0, zona: 'ribera', x: 0, zoom: 1.4, zc: 860, sy: 150, sacude: t => 2 + t,
      actores: () => [aRam(-200, 700, { wide: true })], encima: t => { remolinoRey({ wx: 0, wz: 900 }); cineOno('¡GLUGLUGLU!', 0, 120, 900, t, .6, '#bfe8ff', 1.4); }, fx: [[.5, sfxGlub], [1.5, sfxGlub]] },
    { d: 2.6, x: 0, zoom: 1.8, zc: 860, yc: -100, sy: 90, sacude: t => t < 1.4 ? 6 : 0,
      actores: t => [aRey(0, 0, 880, 2.3, { wide: true }, { sy: .1 + .9 * sm(clamp(t / 1.2)) })], fx: [[0, sfxPuff], [.3, sfxRugido]] },
    { d: 3.0, x: 0, zoom: 1.6, zc: 860, sy: 140, musica: 'jefe', fx: [[0, sfxJefe]],
      actores: () => [aRey(0, 0, 880, 2.3, { talk: true })], card: { s1: 'EL REY GOTÓN', s2: 'SU CORONA ES UNA CHAPA', t0: .15, col: '#ffd84a' } },
    { d: 9.0, x: -80, zoom: 1.4, zc: 800, sy: 150, musica: 'jefe',
      actores: t => [aRey(0, 0, 880, 2.3, { talk: Math.floor(t * 8) % 2 === 0 && t < 5.6 }), aRam(-220, 700, { p: t > 6.8 ? 'bow' : 'stand' })],
      subs: [[.2, 'rey', '¡Arrodillaos ante el REY GOTÓN!', { talk: true }], [2.6, 'ramiro', 'Cuac.'], [3.6, 'rey', '¡Nada de cuac! ¡MAJESTAD!', { talk: true, wide: true }], [6.0, 'ramiro', 'Majestad. ...Cuac.']] },
  ] }),
  reyCae: () => ({ musica: 'titulo', planos: [
    { d: 11.6, zona: 'ribera', x: -40, zoom: 2.4, zc: 760, sy: 100,
      actores: t => [aRey(40, 0, 780, .45, { wide: t < 2, talk: Math.floor(t * 8) % 2 === 0 && t > 1 && t < 7 }), aRam(-100, 760, {})],
      subs: [[.6, 'rey', '...¿Me puedo quedar la corona?', { wide: true }], [3.0, 'ramiro', 'Cuac.'], [4.0, 'rey', 'Gracias. Me la dio un señor muy alto, con una gota en el sombrero.', { happy: true }], [7.6, 'narr', 'EL REY GOTÓN SE ESCURRE RÍO ABAJO. EN EL BARRO QUEDA OTRA ARANDELA CON UNA GOTA GRABADA.']] },
  ] }),
  /* ---------- EL FINAL DEL AÑO ---------- */
  final: () => ({ musica: 'cuartel', planos: [
    { d: 6.8, zona: 'cuartel', x: 170, zoom: 1.35, zc: 640, sy: 100, fundido: true,
      actores: () => [aRam(150, 620, {}), aNpc('rosa', -150, 760), aNpc('tetera', 470, 744, { happy: true }, { flip: true })],
      subs: [[.3, 'rosa', 'Seis expedientes en un año, Lagos. La agencia sigue abierta.'], [3.4, 'tetera', '¡Hay que celebrarlo, cielo! He hecho tarta.', { happy: true }]] },
    { d: 5.2, x: 300, zoom: 2.6, zc: 640, sy: 70, musica: 'titulo',
      actores: t => [aRam(250, 620, { wide: t > 1.6, quack: t > 3.4 && t < 3.8 }), aDibuja(630, () => tartaDraw(330, 0, 630))],
      subs: [[.2, 'tetera', 'De pan. Para usted. Con migas por encima.', { happy: true }], [3.4, 'ramiro', '¡Cuac!', { quack: true }]] },
    { d: 7.8, x: 0, zoom: 1.7, zc: 680, sy: 100,
      actores: () => [aRam(150, 620, {}), aNpc('rosa', -150, 760, { happy: true })],
      subs: [[.2, 'rosa', 'Buen trabajo, agente...'], [2.2, 'ramiro', 'Lagos. Ramiro Lagos.'], [4.4, 'rosa', '...Ya lo sé. Trabaja aquí.']] },
    { d: 5.6, negro: true, subs: [[.3, 'narr', 'ESA NOCHE LLEGA UNA CARTA PARA ROSA. UN SOBRE GRIS CON UN SELLO ROJO: "PRESUPUESTO EN REVISIÓN".']] },
    { d: 5.4, x: -150, zoom: 2.6, zc: 760, yc: -30, sy: 40, musica: null, fx: [[.2, () => sfxEspia(2.4)]],
      actores: () => [aNpc('rosa', -150, 760, { tired: true })],
      subs: [[.3, 'narr', 'Y EN EL REVÉS DEL SOBRE, OTRO SELLO, MÁS PEQUEÑO: UNA GOTA.']] },
    { d: 3.6, negro: true, fundidoFin: true, fx: [[.4, sfxSello]], actores: t => [aDibuja(0, () => { if (t > .4) txt('¡CLAC!', W / 2, H * .45, Math.round(H / 90), '#e8d9b0', { align: 'c' }); })],
      subs: [[1.2, 'narr', 'ROSA LEE LA CARTA. LA GUARDA EN EL CAJÓN. CIERRA EL CAJÓN.']] },
  ] }),
});
/* el capuchino con un pato en la espuma */
function tazaCapuchino(x, z) { const p = devAt(x, 0, z), s = Math.max(2, cellAt(z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#1e1a1a'; ctx.fillRect(p[0] - 7 * s, p[1] - 9 * s, 14 * s, 9 * s); ctx.fillStyle = '#f4f0e6'; ctx.fillRect(p[0] - 6 * s, p[1] - 8 * s, 12 * s, 7 * s); ctx.fillRect(p[0] + 6 * s, p[1] - 7 * s, 3 * s, 3 * s);
  ctx.fillStyle = '#c89a6a'; ctx.fillRect(p[0] - 6 * s, p[1] - 8 * s, 12 * s, 2 * s); ctx.fillStyle = '#fbf6ea'; ctx.fillRect(p[0] - 2 * s, p[1] - 8 * s, 3 * s, s); ctx.fillRect(p[0] + s, p[1] - 9 * s, s, s);
  ctx.restore(); T0(); }
