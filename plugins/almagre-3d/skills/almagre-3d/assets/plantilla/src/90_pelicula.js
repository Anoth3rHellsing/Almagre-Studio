/* PLANTILLA · «La hora dorada» (22 s): dos escenas y seis planos. La película es este objeto; los tiempos viven aquí */
const TEMA = [[0, 69, 1], [1, 73, 1], [2, 76, 1.5], [3.5, 78, .5], [4, 76, 2], [6, 73, 1], [7, 71, 1], [8, 69, 2], [10, 66, 1], [11, 69, 1], [12, 73, 1.5], [13.5, 71, .5], [14, 69, 2], [16, 64, 1], [17, 69, 3]];
const FILM = {
  titulo: 'La hora dorada', DUR: 22, acabado: 'pintado',
  tomas: [
    { t0: 0, escena: 'taller', nombre: 'el taller vacío', entra: 'negro', dur: 1.2, camara: t => travel(t, [[0, { ojo: [150, 170, -90], mira: [-60, 90, 330], fov: 46 }], [4.4, { ojo: [40, 105, -60], mira: [-50, 70, 330], fov: 42 }]]) },
    { t0: 4.4, escena: 'taller', nombre: 'Teo al sol', camara: t => temblor(encuadra('taller', 5.5, ['teo'], { plano: 'entero', angulo: 32 - (t - 4.4) * 3, picado: 5, lado: .8, apertura: .9 }), t, .5) },
    { t0: 7.4, escena: 'taller', nombre: 'se enciende la lámpara', camara: t => travel(t, [[7.4, { ojo: [-215, 128, 90], mira: [70, 82, 400], fov: 44, apertura: .3 }], [10.4, { ojo: [-150, 118, 130], mira: [80, 86, 400], fov: 42, apertura: .3 }]]) },
    { t0: 10.4, escena: 'muelle', nombre: 'el muelle', entra: 'disolver', dur: 1.2, camara: t => travel(t, [[10.4, { ojo: [330, 190, -60], mira: [0, 60, 620], fov: 44 }], [15.4, { ojo: [120, 96, 160], mira: [0, 48, 760], fov: 40 }]]) },
    { t0: 15.4, escena: 'muelle', nombre: 'Teo y el farol', camara: t => ({ ...orbita({ centro: [4, 52, 770], radio: [250, 215], angulo: [38, 16], alto: 26, fov: 38 }, (t - 15.4) / 6.6), apertura: .7 }) },
  ],
  dialogos: [{ t: 5.4, who: 'teo', mood: 'normal', txt: 'Ahora la luz rebota de verdad.', face: { happy: true }, hold: .5 }, { t: 17.2, who: 'teo', mood: 'sueno', txt: 'Y el mar también.', face: { happy: true }, hold: 1 }],
  rotulos: [{ t0: 1.4, t1: 4, big: '18:40', small: 'EL TALLER' }, { t0: 11.8, t1: 14.6, big: '19:05', small: 'EL MUELLE' }],
  audioInit: () => { auBed('sala', AU.brown, 'lowpass', 180, .5); auBed('mar', AU.brown, 'lowpass', 520, .4); },
  beds: (t, n) => { const m = sm((t - 10.2) / 1.4); bedSet('sala', .06 * (1 - m), n); bedSet('mar', .16 * m * (.7 + .3 * Math.sin(t * .9)), n); },
  events: () => { const E = [], q = 60 / 66; for (const [b, n, d] of TEMA) { E.push([1 + b * q, at => tone(NT(n), at, d * q, .055, 'triangle', null, AU.bM)]); if (b % 2 === 0) E.push([1 + b * q, at => tone(NT(n - 24), at, 1.8 * q, .06, 'sine', null, AU.bM, .03)]); } for (let t = .7; t < 4.6; t += .3) E.push([t, at => stepTap(at, .7, 1500)]); for (let t = 10.8; t < 16.5; t += .36) E.push([t, at => stepTap(at, .8, 900)]); E.push([6.2, at => tone(1800, at, .04, .05, 'square')]); return E; },
  fade: t => 1 - sm((t - 20.2) / 1.7), encima: t => fadeTo('#000', sm((t - 20.6) / 1.3)),
};
bootFilm();
