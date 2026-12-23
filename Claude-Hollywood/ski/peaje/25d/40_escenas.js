/* PEAJE 2.5D · el truco es el papel: de canto, SKI no tiene ancho; tumbado, no tiene alto */
const deCanto = u => ({ vuelta: { de: -90, a: 90, u: u * .5 }, fijo: u > .02 });
escena('entrada', { nombre: 'el peaje', monta: montaEntrada, luz: () => luzTarde(),
  vivo(t, D) { hojasTarde(D); if (t < K.canto) return accionInicio(t, D); const s = t - K.canto, p = K.pasa, u = en01(s, 0, .55);
    /* de canto: gira como un naipe y se queda en una raya. Luego pasa entre el poste y la barrera */
    const r = ruta(t, [[p, -108, 226], [p + 1.4, 0, 292], [p + 5.4, 0, 860]]); D.actor('ski', { en: r.en, giro: -90, ...deCanto(u), f: { anim: 'reposo', i: 0 } });
    const mira = s < 3 ? 90 : s < 4.2 ? -90 : s < 10.8 ? 90 : 90, m = en01(s, 11, 11.6) * (1 - en01(s, 16.4, 17)), x = lerp(PX_T, PX_T - 8, m), rb = p + 2.6;
    D.actor('trasgo2', { ...(s < 6.2 ? { en: [x, PZ] } : ruta(t, [[K.canto + 6.2, PX_T, PZ], [K.canto + 7, 20, 214], [K.canto + 9.4, 20, 213], [K.canto + 10.2, PX_T, PZ]], { giro: 90 })), giro: s < 6.2 ? mira : 90 });
    if (t < rb) llevaRegla(D, x, PZ - 14, m); barrera(D, en01(t, p + 2.4, p + 3.2));
    const b = ruta(t, [[p + 1.2, -268, 262], [p + 2.3, -30, 214], [p + 2.9, -30, 214.5], [p + 3.8, -6, 330], [p + 5.8, 0, 640]], { giro: -90 }); D.actor('brusca', { ...b, f: entre(t, p + 2.3, p + 2.9) ? { anim: 'lameton' } : t < p + 1.2 ? { anim: 'masticar' } : {}, desde: p + 2.3 });
    if (t >= rb) D.cosa(regla(), { en: [b.en[0] + 44, 78, b.en[1] - 4], alabeo: 8, sombra: false }); } });
escena('puente', { nombre: 'el puente', monta: montaPuente, luz: t => luzTarde(18.3, { az: 160, el: 20 }),
  vivo(t, D) { hojasTarde(D, t > K.orilla ? 1180 : 200); if (t >= K.orilla) return accionOrilla(t, D, K.orilla); const c = K.puente, s = t - c, B = 16.8; accionPuente(t, D, c, B, B + 6.4);
    /* se deja caer hacia atrás, plano como un cromo; Brusca lo empuja, como una alfombra, por debajo del ogro */
    if (s >= B) { const u = clamp((s - B) / .5), b = ruta(t, [[c + B + 6.4, 210, 290], [c + B + 7.2, 262, 240], [c + B + 10.8, 700, 240]], { giro: -90 }), x = Math.max(390, b.en[0] + 128); if (s >= B + 6.4) D.actor('brusca', { ...b, f: s > B + 7.2 ? { anim: 'empuja' } : {} }); D.cosa(cuadro('ski', { anim: 'reposo', i: 0 }), { en: [x, 6.5, 262 - 60 * u * u], inclina: 90 * u * u, id: 'ski', sombra: true }); if (entre(s, B + .5, B + 1.3)) D.particulas({ tipo: 'polvo', x: [x - 90, x + 90], y: [2, 40], z: [200, 320], n: 40 }); } } });
