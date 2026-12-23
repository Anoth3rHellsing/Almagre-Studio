/* PEAJE · Almagre 2.5D (1:28) */
const VOL = 2, E1 = (t, S, o) => encuadra('entrada', t, S, o), C0 = K.puente, O0 = K.orilla, Q0 = K.canto;
const FILM = { titulo: 'Peaje · Almagre 2.5D', DUR: K.DUR, pixel: 2.6,
  tomas: [
    { t0: 0, escena: 'entrada', nombre: 'el camino', entra: 'negro', dur: 1, camara: t => travel(t, [[0, { ojo: [-980, 430, -760], mira: [-160, 60, 420], fov: 42 }], [5.4, { ojo: [-300, 215, -500], mira: [-10, 95, 300], fov: 40 }]]) },
    { t0: 5.5, escena: 'entrada', nombre: 'alto', camara: t => E1(7, ['ski', 'trasgo2'], { plano: 'entero', aire: 1.05, angulo: 18, picado: 8 }) },
    { t0: 9.4, escena: 'entrada', nombre: 'la tarifa', camara: t => travel(t, [[9.4, { ojo: [-600, 120, -120], mira: [-440, 140, 322], fov: 30 }], [12.4, { ojo: [-510, 135, -60], mira: [-440, 145, 322], fov: 28 }]]) },
    { t0: 12.4, escena: 'entrada', nombre: 'el peajero', camara: t => E1(13, ['trasgo2'], { plano: 'medio', lado: -.3, aire: 1.25, angulo: -20 }) },
    { t0: 14.5, escena: 'entrada', nombre: 'la medida', camara: t => E1(17, ['ski', 'trasgo2'], { plano: 'medio', aire: 1.12, angulo: 12 + (t - 14.5) * -2.4 }) },
    { t0: 22.2, escena: 'entrada', nombre: 'una moneda', camara: t => E1(23, ['ski'], { plano: 'medio', angulo: 16 }) },
    { t0: 26.4, escena: 'entrada', nombre: 'de canto', camara: t => E1(7, ['ski', 'trasgo2'], { plano: 'entero', aire: 1.08, techo: .2 }) },
    { t0: Q0 + 4.2, escena: 'entrada', nombre: 'aquí', camara: t => { const u = en01(t, Q0 + 4.2, Q0 + 9.6), a = lerp(0, 34, u) * PI / 180, d = 560; return { ojo: [-50 + Math.sin(-a) * d, 175, 226 - Math.cos(a) * d], mira: [-50, 104, 226], fov: 32 }; } },
    { t0: Q0 + 11, escena: 'entrada', nombre: 'cero palmos', camara: () => ({ ojo: [-60, 140, -190], mira: [-60, 112, 226], fov: 32 }) },
    { t0: K.pasa - .3, escena: 'entrada', nombre: 'pase', camara: t => travel(t, [[K.pasa - .3, { ojo: [-330, 230, -260], mira: [0, 80, 330], fov: 36 }], [K.puente, { ojo: [-120, 260, -210], mira: [6, 60, 420], fov: 36 }]]) },
    { t0: C0, escena: 'puente', nombre: 'el puente', entra: 'mosaico', camara: t => travel(t, [[C0, { ojo: [-1020, 150, -700], mira: [-560, 20, 260], fov: 42 }], [C0 + 3.4, { ojo: [-330, 260, -700], mira: [-60, 20, 260], fov: 40 }], [C0 + 6.9, { ojo: [170, 110, -480], mira: [440, 80, 260], fov: 38 }]]) },
    { t0: C0 + 6.9, escena: 'puente', nombre: 'el ogro', camara: () => encuadra('puente', C0 + 8, ['ski', 'ogro'], { plano: 'entero', aire: 1, angulo: -20 }) },
    { t0: C0 + 12.3, escena: 'puente', nombre: 'por el alto', camara: t => travel(t, [[C0 + 12.3, { ojo: [720, 90, -90], mira: [850, 150, 366], fov: 30 }], [C0 + 14.1, { ojo: [780, 100, -40], mira: [850, 154, 366], fov: 29 }]]) },
    { t0: C0 + 14.1, escena: 'puente', nombre: '¿en serio?', camara: () => encuadra('puente', C0 + 15, ['ski'], { plano: 'medio', lado: -.4, angulo: -18 }) },
    { t0: C0 + 16.7, escena: 'puente', nombre: 'cero', camara: t => { const u = en01(t, C0 + 16.7, C0 + 24); return { ojo: [lerp(300, 400, u), lerp(300, 420, u), -330], mira: [480, 70, 262], fov: 36 }; } },
    { t0: O0, escena: 'puente', nombre: 'la otra orilla', entra: 'mosaico', camara: () => encuadra('puente', O0 + .5, ['ski', 'brusca'], { plano: 'entero', aire: 1.2, angulo: 18, picado: 9 }) },
    { t0: O0 + 3, escena: 'puente', nombre: 'Brusca', camara: () => encuadra('puente', O0 + 3.2, ['brusca'], { plano: 'entero', aire: .95, lado: -.4, angulo: 24 }) },
    { t0: O0 + 4.6, escena: 'puente', nombre: 'corre', camara: () => encuadra('puente', O0 + .5, ['ski', 'brusca'], { plano: 'entero', aire: 1.2, angulo: -16, picado: 9 }) }],
  dialogos: [...DIAL_A, { t: Q0 + 2, who: 'trasgo2', txt: '¿Señor?' }, { t: Q0 + 4.5, who: 'ski', txt: 'Aquí.' }, { t: Q0 + 7.2, who: 'trasgo2', txt: 'No le veo el ancho.' }, { t: Q0 + 9.4, who: 'ski', txt: 'Exacto.' }, { t: Q0 + 11.8, who: 'trasgo2', txt: '...Cero palmos.' }, { t: Q0 + 13.9, who: 'ski', txt: '¿Y cuánto es por cero?' }, { t: Q0 + 16.4, who: 'trasgo2', txt: '...Pase.' },
    ...dialPuente(C0, O0), { t: C0 + 19, who: 'ogro', txt: '¿Oiga?' }, { t: C0 + 20.7, who: 'ski', txt: 'Aquí abajo.' }, { t: C0 + 22.7, who: 'ogro', txt: '...Cero.' }].sort((a, b) => a.t - b.t),
  audioInit: audioPeaje, beds: camasPeaje, encima: encimaPeaje, fade: t => 1 - en01(t, K.DUR - .5, K.DUR),
  events: () => { const E = sonidoComun(), p = K.pasa; E.push([Q0, at => { paperFlip(at, 1.6); whoosh(at, .4, .5); }]); E.push([Q0 + .55, at => tone(NT(98), at, .7, .04, 'triangle', null, AU.bM)]); pregunta(E, Q0 + 1.4, 45, 44); pregunta(E, Q0 + 6, 43, 42); pasos(E, Q0 + 6.3, Q0 + 7, .24, .4, 700); pasos(E, Q0 + 9.5, Q0 + 10.2, .24, .4, 700); E.push([Q0 + 11.5, at => palo(at, 1)]); platillo(E, Q0 + 15.6);
    marcha(E, p, { n: 16 }); E.push([p, at => paperFlip(at, .8)]); E.push([p + 2.4, at => creak(at, .9)]); E.push([p + 2.7, at => { palo(at, .8); tone(NT(74), at, .08, .05, 'square', NT(86)); }]); E.push([C0 + 17.3, plof]); pregunta(E, C0 + 18.4, 41, 40); for (let i = 0; i < 4; i++) E.push([C0 + 24.8 + i * .6, at => cloth(at, .5, .8)]); platillo(E, C0 + 24.1); return E; } };
bootFilm();
