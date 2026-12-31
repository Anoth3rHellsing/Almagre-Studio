/* PEAJE 2D · el truco es la distancia: cuanto más lejos, más estrecho */
escena('entrada', { nombre: 'el peaje', monta: montaEntrada, luz: () => luzTarde(),
  vivo(t, D) { hojasTarde(D); if (t < K.vuelve) { if (t < K.sale) return accionInicio(t, D); accionInicio(K.sale - .01, D); return; }
    /* vuelve, paga y pasa */
    const s = t - K.pago, a = K.abre;
    D.actor('ski', { ...(t < a + .6 ? ruta(t, [[K.vuelve, -560, 226], [K.pago - .2, -96, 226]], { giro: -90, corre: true }) : ruta(t, [[a + .6, -96, 226], [a + 1.3, 0, 300], [a + 4.4, 0, 800]])), f: entre(s, .3, 1.9) ? { anim: 'mano' } : {}, desde: K.pago + .3 });
    const g = en01(t, a - .1, a + .5) * (1 - en01(t, a + .9, a + 1.2)), roba = t > a + .5;
    D.actor('brusca', { ...ruta(t, [[a - .8, -268, 262], [a + .3, -40, 214], [a + 1, -40, 214.5], [a + 1.9, -10, 330], [a + 4.6, 0, 760]], { giro: -90 }), f: entre(t, a + .3, a + 1) ? { anim: 'lameton' } : t < a - .8 ? { anim: 'masticar' } : {}, desde: a + .3 });
    D.actor('trasgo2', { en: [PX_T, PZ], giro: t > a - .4 && t < a + 1.7 ? -90 : 90, f: entre(s, 1.9, 3) ? { anim: 'hurra' } : {} }); if (!roba) llevaRegla(D, PX_T, PZ - 14, 0); else D.cosa(regla(), { en: [ruta(t, [[a + .5, 0, 214], [a + 1, 14, 214.5], [a + 1.9, 26, 330], [a + 4.6, 30, 760]]).en[0], 78, ruta(t, [[a + .5, 0, 211], [a + 1, 14, 211.5], [a + 1.9, 26, 327], [a + 4.6, 30, 757]]).en[1]], alabeo: 8, sombra: false });
    barrera(D, en01(t, a - .7, a));
    if (entre(s, .7, 1.7)) { const u = (s - .7), M_ = monedas(); D.cosa(M_[[0, 1, 2, 1][Math.floor(t * 14) % 4]], { en: [lerp(-62, 34, u), lerp(82, 70, u) + 95 * 4 * u * (1 - u) * .8, 214], vuela: true, sombra: false }); } } });
escena('camino', { nombre: 'el camino', monta: montaCamino, luz: () => luzTarde(17.4, { az: 145 }),
  vivo(t, D) { const s = t - K.camino; D.particulas({ tipo: 'hojas', x: [-700, 700], y: [0, 420], z: [120, 1400], n: 30 });
    D.actor('ski', { ...ruta(t, [[K.camino - .6, 24, 210], [K.camino + 6.3, 30, 2650]], { giro: 0 }), f: entre(s, 7, 8.8) ? { anim: 'alzar' } : entre(s, 14.2, 16.4) ? { anim: 'alzar' } : {}, desde: K.camino + (s > 14 ? 14.2 : 7) });
    D.actor('trasgo2', { en: [-106, 46, 132], giro: s < 2.4 ? 180 : -90 }); const u = en01(t, K.camino + 8.8, K.camino + 9.5) * (1 - en01(t, K.camino + 16.2, K.camino + 16.8));
    D.cosa(regla(), { en: [lerp(-80, -22, u), lerp(108, 101, u), 120], alabeo: lerp(-84, 0, u), id: 'regla', vuela: true, sombra: false });
    D.actor('brusca', { en: [178, 260], giro: 90, f: { anim: s < 9 ? 'masticar' : 'mirar' } }); } });
escena('puente', { nombre: 'el puente', monta: montaPuente, luz: t => luzTarde(18.3, { az: 160, el: 20 }),
  vivo(t, D) { hojasTarde(D, t > K.orilla ? 1180 : 200); if (t >= K.orilla) return accionOrilla(t, D, K.orilla); const c = K.puente, s = t - c, B = 16.8; accionPuente(t, D, c, B);
    /* por debajo de las piernas del ogro */
    if (s >= B) D.actor('ski', { ...ruta(t, [[c + B + 1, 390, 262], [c + B + 8.6, 690, 262]], { giro: -90 }), f: s < B + 1 ? { anim: 'agachado' } : { anim: 'arrastrarse' }, desde: c + B }); } });
