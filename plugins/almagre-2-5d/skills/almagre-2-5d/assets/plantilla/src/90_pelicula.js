/* PLANTILLA · «Una aventura de cartón» (22 s): tres escenas y seis planos. La película es este objeto; los tiempos viven aquí */
const TEMA = [[0, 62, 1], [1, 65, 1], [2, 69, 2], [4, 67, 1], [5, 65, 1], [6, 64, 2], [8, 62, 1], [9, 65, 1], [10, 69, 1.5], [11.5, 72, .5], [12, 74, 3], [16, 70, 1], [17, 69, 1], [18, 65, 2], [20, 67, 1], [21, 64, 1], [22, 62, 3]], BAJO = [38, 38, 36, 36, 34, 34, 33, 33, 34, 36, 38, 38];
const FILM = {
  titulo: 'Una aventura de cartón', DUR: 22, pixel: 2.6,
  tomas: [
    { t0: 0, escena: 'taberna', nombre: 'la taberna', entra: 'negro', dur: 1, camara: t => travel(t, [[0, { ojo: [210, 190, -250], mira: [-60, 90, 400], fov: 44 }], [4, { ojo: [60, 140, -170], mira: [10, 100, 400], fov: 42 }]]) },
    { t0: 4, escena: 'taberna', nombre: 'en la barra', camara: t => encuadra('taberna', 5, ['ski', 'teo', 'ramiro'], { plano: 'entero', angulo: lerp(-26, -14, sm((t - 4) / 3.6)) }) },
    { t0: 7.6, escena: 'bosque', nombre: 'el bosque', entra: 'mosaico', camara: t => ({ ojo: [lerp(-420, 330, sm((t - 7.6) / 4.6)), 170, lerp(-480, -300, sm((t - 7.6) / 4.6))], mira: [lerp(-420, 200, sm((t - 7.6) / 4.6)), 90, 240], fov: 42 }) },
    { t0: 12.4, escena: 'bosque', nombre: 'el cartel', camara: t => encuadra('bosque', 13, ['ski', 'brusca'], { plano: 'medio', angulo: 24, lado: -.5 }) },
    { t0: 14.6, escena: 'lago', nombre: 'el lago', entra: 'disolver', dur: 1, camara: t => travel(t, [[14.6, { ojo: [420, 260, -260], mira: [0, 60, 620], fov: 42 }], [18.8, { ojo: [190, 120, 60], mira: [30, 70, 640], fov: 40 }]]) },
    { t0: 18.8, escena: 'lago', nombre: 'el embarcadero', camara: t => encuadra('lago', 19, ['ski', 'ramiro'], { plano: 'entero', angulo: 28, picado: 14 }) },
  ],
  dialogos: [{ t: 4.4, who: 'ski', txt: '¿Aquí soy de papel?' }, { t: 12.6, who: 'ski', txt: '¡Al lago, Brusca!', mood: 'prisa' }, { t: 19.1, who: 'ramiro', txt: 'De cartón, y del bueno.', hold: 1 }],
  rotulos: [{ t0: 1, t1: 3.6, big: '21:30', small: 'LA TABERNA' }],
  audioInit: () => { auBed('fuego', AU.brown, 'lowpass', 420, .4); auBed('viento', AU.brown, 'bandpass', 700, .5); auBed('agua', AU.brown, 'lowpass', 560, .4); },
  beds: (t, n) => { bedSet('fuego', .14 * (1 - sm((t - 7.2) / .6)), n); bedSet('viento', .1 * sm((t - 7.4) / .6) * (1 - sm((t - 14.4) / 1)), n); bedSet('agua', .16 * sm((t - 14.4) / 1) * (.75 + .25 * Math.sin(t)), n); },
  events: () => { const E = [], q = .42; for (let v = 0; v < 2; v++) for (const [b, n, d] of TEMA) E.push([.6 + (b + v * 25) * q, at => { tone(NT(n + 12 * v), at, d * q * .9, .035, 'square', null, AU.bM); tone(NT(n - 12), at, d * q, .05, 'triangle', null, AU.bM); }]); for (let i = 0; i < 48; i++) E.push([.6 + i * q, at => tone(NT(BAJO[i >> 2]), at, .3, .075, 'triangle', null, AU.bM)]);
    for (let t = .9; t < 3.6; t += .34) E.push([t, at => stepTap(at, .7, 1300)]); for (let t = 7.8; t < 12.1; t += .24) E.push([t, at => stepTap(at, .8, 700)]); for (let t = 14.7; t < 17.5; t += .36) E.push([t, at => stepTap(at, .8, 1000)]); return E; },
  fade: t => 1 - sm((t - 20.6) / 1.3), encima: t => fadeTo('#000', sm((t - 20.8) / 1.1)),
};
bootFilm();
