/* =====================================================================
   ARCHIVOS DE A.G.U.A. · LAS ESCENAS (el guion de las cinemáticas; el motor está en 57_cine.js)
   Cada una es una función que devuelve su definición. El objetivo, sobre todo: que dé risa.
     intro     Ramiro duerme en el estanque; una botella le da en la cabeza; Anselmo lo ve todo
     equipo    la Tetera le viste: gabardina, fedora y unas gafas que Rosa no aprueba
     (y las de los jefes, al presentarse y al caer: en 59_escenas_jefes.js)
   ===================================================================== */
const ESTQ = { x: 3350, z: 860 };
const ESC = {
  intro: () => ({ musica: 'titulo', planos: [
    { d: 4.2, zona: 'parque', hora: 7.2, x: 2900, x2: 3300, zoom: 1.3, zoom2: 1.7, zc: 820, yc: -40, sy: 60, fundido: true,
      actores: t => [aFlota(ESTQ.x, ESTQ.z, { blink: true, coat: 'none' }, { bob: Math.sin(t * 2) })], encima: t => cineZzz(ESTQ.x + 10, 40, ESTQ.z, t),
      subs: [[.5, 'narr', 'ALMAGRE. PRIMAVERA. EL ESTANQUE DEL PARQUE DEL INVERNADERO, A LAS SIETE Y CUARTO.']] },
    { d: 5.4, x: ESTQ.x + 60, zoom: 4.2, zc: ESTQ.z, yc: -20, sy: 30,
      actores: t => { const b = t < 3 ? ESTQ.x + 360 - 330 * sm(t / 3) : ESTQ.x + 30 + (t - 3) * 40, despierto = t > 3;
        return [aFlota(ESTQ.x, ESTQ.z, { blink: !despierto, wide: despierto && t < 4.4, quack: t > 3 && t < 3.5 }, { bob: Math.sin(t * 2) + (t > 3 && t < 3.4 ? -3 : 0) }),
          aDibuja(ESTQ.z + 2, () => botellaDraw(b, ESTQ.z + 4))]; },
      encima: t => { if (t < 3) cineZzz(ESTQ.x + 10, 40, ESTQ.z, t); cineOno('¡TOC!', ESTQ.x + 20, 70, ESTQ.z, t, 3, '#ffffff', .8); },
      fx: [[3, sfxToc], [3.1, () => sfxCuac(1.2)]],
      subs: [[3.2, 'ramiro', '¡CUAC!', { coat: 'none', quack: true, wide: true }], [4.4, 'narr', 'UNA BOTELLA. CON UN MENSAJE DENTRO. PARA UN PATO.']] },
    { d: 5.6, x: 4300, x2: 4250, zoom: 2.4, zc: 560, yc: -60, sy: 40,
      actores: () => [aNpc('anselmo', 4300, 560, {}, { flip: true })],
      subs: [[.3, 'anselmo', '¡Buenos días, Ramiro! ¿Te ha caído una botella en la cabeza?'], [3.0, 'anselmo', 'Será el reciclaje. Ahora lo tiran todo al estanque.']] },
    { d: 3.4, x: ESTQ.x - 40, zoom: 2.2, zc: 800, yc: -30, sy: 50, fundidoFin: true,
      actores: t => [aFlota(ESTQ.x - 40 * sm(t / 3), ESTQ.z - 30 * sm(t / 3), { coat: 'none' }, { bob: Math.sin(t * 2), flip: true }), aDibuja(822, () => botellaDraw(3300, 820))],
      subs: [[.2, 'narr', 'LA BOTELLA SE QUEDA EN LA ORILLA. RAMIRO SALE A LEERLA. (CON LA CALMA DE UN PATO.)']] },
  ] }),
  equipo: () => {
    const RX = 250, RZ = 610, cerca = { x: RX, zoom: 3.4, zc: RZ, yc: -40, sy: 20 };
    return { musica: 'titulo', planos: [
      { d: 3.4, zona: 'cuartel', x: 200, zoom: 1.5, zc: 640, sy: 90,
        actores: () => [aRam(RX, RZ, { coat: 'none', blink: true }), aNpc('tetera', 470, 744, { happy: true }, { flip: true }), aNpc('rosa', -150, 760)],
        subs: [[.3, 'tetera', 'Cierre los ojos, cielo. Y no se mueva, que esto va rápido.', { happy: true }]] },
      { d: 3.6, ...cerca,
        actores: t => [aRam(RX, RZ, t < .9 ? { coat: 'none', blink: true } : { coat: 'beige', nohat: true, blink: t < 1.6, wide: t >= 1.6 })],
        encima: t => { cinePuff(RX, 30, RZ, t, .7); cineOno('¡FLOP!', RX, 80, RZ, t, .8); }, fx: [[.7, sfxPuff]],
        subs: [[1.5, 'tetera', 'Gabardina beige. Impermeable. Doce bolsillos. Uno, para migas.']] },
      { d: 3.6, ...cerca,
        actores: t => [aRam(RX, RZ, t < .95 ? { coat: 'beige', nohat: true, wide: true } : { coat: 'beige', angry: t > 1.8 }), ...(t < .95 ? [aDibuja(RZ + 1, () => spritePose(fedoraCanvas(), RX + 2, 300 - 238 * sm(t / .95), RZ, { k: 1, foot: 7, rot: Math.sin(t * 9) * .3 }))] : [])],
        encima: t => cineOno('¡PLOF!', RX, 90, RZ, t, .95), fx: [[.95, sfxPuff], [.95, sfxCoge]],
        subs: [[1.3, 'tetera', 'Y la fedora. De ala ancha, para la lluvia. Que aquí llueve hacia arriba.']] },
      { d: 4.4, ...cerca, zoom: 2.8,
        actores: t => [aRam(RX, RZ, t > .3 && t < 3.0 ? { coat: 'beige', shades: true, p: 'guard' } : { coat: 'beige', p: t < 3 ? 'stand' : 'stand', wide: t >= 3 })],
        encima: t => { if (t > .3 && t < 1.2) cineOno('¡CLIN!', RX + 14, 66, RZ, t, .35, '#bfe8ff', .8); }, fx: [[.3, () => sfxEspia(1.2)], [3.0, () => sfxSwing(1)]],
        subs: [[.6, 'ramiro', 'Cuac.', { shades: true }], [1.6, 'rosa', 'Las gafas no. Eso es de otra agencia.'], [3.1, 'tetera', '...Me las quedo yo, cielo.', { happy: true }]] },
      { d: 4.0, x: RX, x2: RX + 20, zoom: 1.6, zoom2: 1.9, zc: RZ, musica: 'creditos',
        actores: () => [aRam(RX, RZ, { coat: 'beige', p: 'guard', angry: true })],
        blanco: t => 1 - t / .35, fx: [[0, () => sfxEspia(2)]], card: { s1: 'AGENTE LAGOS', s2: 'A.G.U.A. · EL PRIMER AÑO', t0: .3 } },
      { d: 6.2, x: 200, zoom: 1.5, zc: 640, sy: 90, musica: 'creditos',
        actores: () => [aRam(RX, RZ, { coat: 'beige' }), aNpc('tetera', 470, 744, { happy: true }, { flip: true }), aNpc('rosa', -150, 760)],
        subs: [[.2, 'rosa', '...¿Ya?'], [1.4, 'tetera', 'Me ha llevado toda la noche coserle el bolsillo de las migas.', { happy: true }], [4.4, 'ramiro', 'Cuac.']] },
    ] };
  },
};
