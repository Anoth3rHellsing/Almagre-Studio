/* PEAJE · Almagre 2D (1:30) */
const VOL = 2, E1 = (t, S, o) => encuadra('entrada', t, S, o), C0 = K.puente, O0 = K.orilla;
const FILM = { titulo: 'Peaje · Almagre 2D', DUR: K.DUR, pixel: 2.6,
  tomas: [
    { t0: 0, escena: 'entrada', nombre: 'el camino', entra: 'negro', dur: 1, camara: t => travel(t, [[0, { ojo: [-560, 330, -820], mira: [-300, 150, 300], fov: 42 }], [5.4, { ojo: [-30, 205, -520], mira: [-20, 130, 300], fov: 40 }]]) },
    { t0: 5.5, escena: 'entrada', nombre: 'alto', camara: t => E1(7, ['ski', 'trasgo2'], { plano: 'entero', aire: 1.05 }) },
    { t0: 9.4, escena: 'entrada', nombre: 'la tarifa', camara: t => travel(t, [[9.4, { ojo: [-430, 150, -190], mira: [-440, 150, 322], fov: 26 }], [12.4, { ojo: [-430, 150, -120], mira: [-440, 150, 322], fov: 26 }]]) },
    { t0: 12.4, escena: 'entrada', nombre: 'el peajero', camara: t => E1(13, ['trasgo2'], { plano: 'medio', lado: -.3, aire: 1.25 }) },
    { t0: 14.5, escena: 'entrada', nombre: 'la medida', camara: t => E1(17, ['ski', 'trasgo2'], { plano: 'medio', aire: 1.12 }) },
    { t0: 22.2, escena: 'entrada', nombre: 'una moneda', camara: t => E1(23, ['ski'], { plano: 'medio' }) },
    { t0: K.camino, escena: 'camino', nombre: 'se aleja', camara: t => travel(t, [[K.camino, { ojo: [20, 176, -330], mira: [20, 142, 400], fov: 36 }], [K.camino + 8, { ojo: [6, 168, -280], mira: [6, 138, 400], fov: 34 }]]) },
    { t0: K.camino + 8.8, escena: 'camino', nombre: 'dos dedos', camara: () => ({ ojo: [-20, 130, -250], mira: [-22, 120, 120], fov: 15 }) },
    { t0: K.camino + 14, escena: 'camino', nombre: 'pues eso', camara: () => ({ ojo: [6, 168, -280], mira: [6, 138, 400], fov: 34 }) },
    { t0: K.vuelve, escena: 'entrada', nombre: 'se paga', camara: () => E1(7, ['ski', 'trasgo2'], { plano: 'entero', aire: 1.12, techo: .2 }) },
    { t0: K.abre + .1, escena: 'entrada', nombre: 'la regla vuela', camara: t => travel(t, [[K.abre + .1, { ojo: [0, 160, -330], mira: [10, 112, 300], fov: 34 }], [K.puente, { ojo: [0, 170, -240], mira: [6, 112, 300], fov: 34 }]]) },
    { t0: C0, escena: 'puente', nombre: 'el puente', entra: 'mosaico', camara: t => travel(t, [[C0, { ojo: [-640, 40, -820], mira: [-600, 20, 260], fov: 40 }], [C0 + 6.9, { ojo: [330, 70, -640], mira: [380, 50, 260], fov: 38 }]]) },
    { t0: C0 + 6.9, escena: 'puente', nombre: 'el ogro', camara: () => encuadra('puente', C0 + 8, ['ski', 'ogro'], { plano: 'entero', aire: 1, picado: 9 }) },
    { t0: C0 + 12.3, escena: 'puente', nombre: 'por el alto', camara: t => travel(t, [[C0 + 12.3, { ojo: [850, 160, -150], mira: [850, 158, 366], fov: 26 }], [C0 + 14.1, { ojo: [850, 160, -100], mira: [850, 158, 366], fov: 26 }]]) },
    { t0: C0 + 14.1, escena: 'puente', nombre: '¿en serio?', camara: () => encuadra('puente', C0 + 15, ['ski'], { plano: 'medio', lado: -.4 }) },
    { t0: C0 + 16.7, escena: 'puente', nombre: 'un palmo', camara: () => encuadra('puente', C0 + 8, ['ski', 'ogro'], { plano: 'entero', aire: 1, lado: .15, picado: 13 }) },
    { t0: O0, escena: 'puente', nombre: 'la otra orilla', entra: 'mosaico', camara: () => encuadra('puente', O0 + .5, ['ski', 'brusca'], { plano: 'entero', aire: 1.2 }) },
    { t0: O0 + 3, escena: 'puente', nombre: 'Brusca', camara: () => encuadra('puente', O0 + 3.2, ['brusca'], { plano: 'entero', aire: .95, lado: -.4 }) },
    { t0: O0 + 4.6, escena: 'puente', nombre: 'corre', camara: () => encuadra('puente', O0 + .5, ['ski', 'brusca'], { plano: 'entero', aire: 1.2 }) }],
  dialogos: [...DIAL_A, { t: K.camino + 2.4, who: 'trasgo2', txt: '¿Adónde va?' }, { t: K.camino + 7, who: 'ski', txt: '¿Y AHORA?', mood: 'grito' }, { t: K.camino + 9.9, who: 'trasgo2', txt: '...Dos dedos.' }, { t: K.camino + 11.9, who: 'trasgo2', txt: 'Eso no llega ni a palmo.' }, { t: K.camino + 14.4, who: 'ski', txt: '¡PUES ESO!', mood: 'grito' },
    { t: K.pago + .9, who: 'trasgo2', txt: 'Se redondea a una.' }, ...dialPuente(C0, O0), { t: C0 + 19, who: 'ogro', txt: '...Un palmo.' }, { t: C0 + 21, who: 'ski', txt: 'No me queda suelto.' }, { t: C0 + 23.4, who: 'ogro', txt: '...Pase, pase.' }].sort((a, b) => a.t - b.t),
  audioInit: audioPeaje, beds: camasPeaje, encima: encimaPeaje, fade: t => 1 - en01(t, K.DUR - .5, K.DUR),
  events: () => { const E = sonidoComun(), c = K.camino, a = K.abre; pasos(E, c, c + 3, .3, .5, 700); pasos(E, c + 3, c + 6, .3, .2, 700); marcha(E, c + .2, { mel: false, n: 18, v: .5 }); pregunta(E, c + 8.9, 45, 40); E.push([c + 9.5, at => palo(at, 1)]); platillo(E, c + 13.7); marcha(E, K.vuelve, { n: 6, q: .24 }); pasos(E, K.vuelve, K.pago - .2, .2, .6, 700);
    E.push([K.pago + .7, moneda]); E.push([K.pago + 1.7, moneda]); E.push([a - .7, at => creak(at, .9)]); E.push([a + .5, at => { palo(at, .8); tone(NT(74), at, .08, .05, 'square', NT(86)); }]); pasos(E, a + .8, a + 3.6, .36, .5, 1050); for (let i = 0; i < 9; i++) E.push([C0 + 17.9 + i * .8, at => cloth(at, .5, .7)]); platillo(E, C0 + 25.3); return E; } };
bootFilm();
