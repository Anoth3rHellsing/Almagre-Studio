/* =====================================================================
   DEMO · «La carta de las cuatro estaciones» (62 s). Una estación, un material: primavera en acuarela, verano en gouache, otoño en papel e invierno en tinta.
   Bórrala y escribe la tuya: 1) personajes, 2) escenas (capas + vivo), 3) FILM (tomas, diálogos, sonido), 4) bootFilm().
   ===================================================================== */
personaje('lia', { nombre: 'Lía', nina: true, alto: 190, ropa: '#c8452f', prenda: 'abrigo', pantalon: '#4a4a5e', pelo: '#3a2722', peinado: 'trenza', bufanda: '#f0b83f', voz: { base: 560, onda: 'triangle' } });
personaje('abuelo', { nombre: 'Abuelo', alto: 236, ropa: '#56697a', prenda: 'tunica', pelo: '#d9d4cc', barba: '#e4dfd6', sombrero: 'ala', colorSombrero: '#4d4350', lleva: 'baston', voz: { base: 210, onda: 'triangle' } });

const loma = (a, b, f = .004, s = 1) => x => a + b * Math.sin(x * f + s);
/* ---------- primavera ---------- */
const R1 = [[4, -560], [10.5, 40], [12.8, 40]];
escena('primavera', {
  estilo: 'acuarela', viento: .9, aire: { color: '#dfe6e4', k: .72 }, luz: [-.6, .8],
  capas: [
    [0, p => p.cielo(['#7fb0cf', '#bcd8de', '#f6e3c6', '#f9ecd8']).astro({ x: -430, y: 690, r: 44, color: '#fff2c4', halo: 230 })],
    [.1, p => p.nube({ x: 180, y: 640, ancho: 420 }).nube({ x: 560, y: 740, ancho: 260 })],
    [.18, p => p.monte({ y: 250, alto: 330, color: '#7f9db4', semilla: 3, nieve: true, funde: .4 })],
    [.32, p => p.monte({ y: 190, alto: 190, color: '#7fa08e', tipo: 'loma', semilla: 5, funde: .35 }).velo(170, 300, '#f4f1e4', .7)],
    [.55, p => { p.suelo({ y: loma(120, 28, .005), color: '#9db56a' }); for (const [x, h] of [[-640, 120], [-560, 150], [350, 130], [420, 165], [505, 120], [760, 150]]) p.arbol({ x, y: 112, alto: h, tipo: 'pino' }); p.casa({ x: -210, y: 128, ancho: 130, tejado: '#b9583f' }); p.mata({ x: -90, y: 122, ancho: 90, alto: 40 }); }],
    [1, p => { p.suelo({ y: loma(0, 14), color: '#8fae55', flor: '#c8c06a', hierba: 22 }); p.valla({ x: 330, x2: 760, y: loma(4, 14), alto: 60 }); p.arbol({ x: 250, y: 4, alto: 520, tipo: 'cerezo', mece: .5 }); p.flores({ y: loma(-24, 14), n: 60, fondo: 90 }); }],
    [1.4, p => p.hierba({ x2: -520, y: -200, alto: 190, color: '#5e7f3e', dens: 14 }).hierba({ x: 560, y: -200, alto: 190, color: '#5e7f3e', dens: 14 }), { blur: 3 }],
  ],
  vivo(t, D) { D.particulas('petalos', { n: 40 }); D.particulas('pajaros', { x: -700, y: 640, n: 7 }); const l = D.figura('lia', { ruta: R1, pose: t > 11 ? ['pie', 'agachado', clamp((t - 11) / .7) * (1 - clamp((t - 12.6) / .7))] : 'pie', cara: t > 13 ? 'sorpresa' : 'normal', lleva: t > 13.4 ? 'carta' : null });
    if (t < 12.3) D.pieza('sobre', p => p.forma([[-15, 0], [15, 3], [13, 21], [-17, 18]], '#fdf7e8', { alza: .3 }).trazo([[-17, 18], [-1, 9], [13, 21]], 1.4, '#9a8066', { recta: true }), { ...caida(t, l), caja: [-24, -6, 24, 28], vigila: true }); },
});
/* la carta baja del cielo como una hoja y queda en la hierba */
function caida(t) { const u = clamp((t - 5) / 5), q = 1 - u; return { x: 78 + 190 * q * Math.cos(t * 1.7), y: 8 + 640 * q * q + 30 * q * Math.abs(Math.sin(t * 1.7)), giro: 38 * q * Math.sin(t * 1.7 + .6) }; }
/* ---------- verano ---------- */
const R2 = [[16.5, -620], [27.5, 380]];
escena('verano', {
  estilo: 'gouache', viento: .5, tinte: { color: '#8c94d8', k: .62 }, luz: [.5, .8], aire: { color: '#4c66a0', k: .6 },
  capas: [
    [0, p => p.cielo(['#141c4c', '#2b3f86', '#6d6fae', '#d98f8a'], { estrellas: 130 }).astro({ x: 330, y: 700, r: 50, halo: 210, creciente: .22 })],
    [.2, p => p.monte({ y: 330, alto: 200, color: '#5a6ba6', semilla: 11 })],
    [.42, p => { p.monte({ y: 300, alto: 130, color: '#40558a', tipo: 'loma', semilla: 4 }); for (let i = 0; i < 26; i++) p.arbol({ x: -1000 + i * 82 + 20 * Math.sin(i * 5), y: 318, alto: 70 + 34 * hsh(i), tipo: i % 3 ? 'pino' : 'copa', color: '#3d5f6e' }); }],
    [.62, p => { p.suelo({ y: 268, color: '#4a6a56' }); [[-420, 150, '#e6c9a0'], [-255, 124, '#d9a58c'], [60, 170, '#e9d9b4'], [250, 128, '#c9b2a8']].forEach(([x, w, c], i) => p.casa({ x, y: 268, ancho: w, color: c, tejado: i % 2 ? '#8a4a52' : '#a65c42', luz: true })); p.farol({ x: -100, y: 266, alto: 100 }).farol({ x: 420, y: 266, alto: 100 }); }],
    [1, p => { p.puente({ x: -760, x2: 520, y: 40, alto: 90, color: '#a45a44' }); }],
    [1.45, p => { for (const x of [-560, -500, 500, 580]) p.arbol({ x, y: -330, alto: 520, tipo: 'bambu', color: '#35564e' }); }, { blur: 4 }],
  ],
  vivo(t, D) { D.agua({ y: 262, y0: -500, color: '#33508c', prof: .7, k: .34 }); for (let i = 0; i < 7; i++) { const x = -700 + i * 210 + t * 9, y = 120 - 46 * (i % 3) + Math.sin(t * 1.3 + i) * 4; D.pieza('farolillo', p => p.forma([[-15, 0], [15, 0], [18, 30], [-18, 30]], '#f6c26a').brilla([[-12, 3], [12, 3], [14, 26], [-14, 26]], '#ffc566', { halo: 60 }), { x, y, prof: .75, caja: [-80, -60, 80, 100], giro: Math.sin(t + i) * 4, z: i }); }
    D.figura('lia', { ruta: R2, lleva: 'farol', cara: 'feliz' }); D.particulas('luciernagas', { n: 30, y: 60, alto: 300 }); },
});
/* ---------- otoño ---------- */
const R3 = [[29, -520], [32.5, -150], [38.2, -120], [41.5, 420]];
escena('otono', {
  estilo: 'papel', viento: 1.4, luz: [-.5, .8], aire: { color: '#f4d3a0', k: .55 },
  capas: [
    [0, p => p.cielo(['#d9774f', '#eda35f', '#f6cd86', '#fbe6b8']).astro({ x: 260, y: 560, r: 92, color: '#fff3cf', halo: 200 })],
    [.2, p => p.monte({ y: 240, alto: 250, color: '#b9604a', semilla: 21 })],
    [.36, p => p.monte({ y: 190, alto: 180, color: '#a4513f', tipo: 'loma', semilla: 8 })],
    [.58, p => { p.suelo({ y: loma(120, 24, .006), color: '#8c4838' }); [[-560, '#d9772f'], [-430, '#c9502f'], [-60, '#e39a3a'], [330, '#c9502f'], [470, '#dd8433'], [650, '#b8452c']].forEach(([x, c], i) => p.arbol({ x, y: 118, alto: 170 + 40 * hsh(i), color: c })); }],
    [1, p => { p.suelo({ y: loma(0, 16, .005), color: '#6d3a33' }); p.arbol({ x: -330, y: 8, alto: 440, color: '#d2622d', mece: .4 }); p.arbol({ x: 250, y: 2, alto: 400, tipo: 'desnudo', tronco: '#4c2c2b', mece: .5 }); p.roca({ x: 590, y: -8, ancho: 120, color: '#8f7a74' }); }],
    [1.4, p => { p.mata({ x: -620, y: -190, ancho: 330, alto: 200, color: '#4c2a2c' }); p.mata({ x: 640, y: -200, ancho: 360, alto: 210, color: '#4c2a2c' }); }],
  ],
  vivo(t, D) { D.particulas('hojas', { n: 46, vel: 1.2 }); const l = D.figura('lia', { ruta: R3, lleva: t < 34 || t > 37.6 ? 'carta' : null, cara: t > 34 && t < 38 ? 'sorpresa' : 'normal', corre: t > 38, pose: t > 34 && t < 38 ? ['pie', 'saluda', clamp((t - 34) / .5)] : 'pie' });
    if (t > 34 && t < 37.6) { const u = clamp((t - 34) / 3.6), a = Math.sin(u * PI); D.pieza('sobre', p => p.forma([[-15, 0], [15, 3], [13, 21], [-17, 18]], '#fdf7e8', { alza: .4 }), { x: l.mano[0] + 240 * a * Math.cos(u * 7), y: l.mano[1] + 260 * a + 30 * Math.sin(u * 14) * a, giro: 60 * Math.sin(u * 9) * a, caja: [-28, -10, 28, 34] }); } },
});
/* ---------- invierno ---------- */
const R4 = [[43.5, -520], [48, -52]];
const INVIERNO = {
  estilo: 'tinta', viento: .4, luz: [-.4, .9], acento: '#c0301f', aire: { color: '#e4dbc7', k: .8 },
  capas: [
    [0, p => p.cielo(['#d9d2c2', '#e9e1cf', '#f1e9d8']).astro({ x: 330, y: 640, r: 62 })],
    [.16, p => p.monte({ y: 280, alto: 420, color: '#6b6f76', semilla: 31, escala: 1.3, funde: .7 })],
    [.32, p => p.monte({ y: 200, alto: 300, color: '#53565c', semilla: 14, funde: .7 }).velo(130, 330, '#f1e9d8', .8)],
    [.6, p => { p.suelo({ y: loma(110, 22, .005), color: '#e8e2d6' }); for (const [x, h] of [[-600, 190], [-520, 240], [-440, 170], [420, 210], [640, 260], [710, 190]]) p.arbol({ x, y: 106, alto: h, tipo: 'pino', color: '#3f444a' }); }],
    [1, p => { p.suelo({ y: loma(0, 10), color: '#f0ebe0', sombra: .25 }); p.casa({ x: 330, y: 4, ancho: 280, color: '#b9b0a2', tejado: '#4b4d54', puerta: '#4a4a4e', luz: true }); p.arbol({ x: -300, y: 4, alto: 430, tipo: 'desnudo', tronco: '#2c2a2e', mece: .25 }); p.roca({ x: -430, y: -6, ancho: 110, color: '#6a6a6e' }); }],
    [1.4, p => p.arbol({ x: -560, y: -260, alto: 420, tipo: 'bambu', color: '#33353a' }), { blur: 3 }],
  ],
  vivo(t, D) { D.niebla({ y0: 40, y1: 260, k: .5, prof: .7 }); D.particulas('humo', { x: 402, y: 190, k: .8, prof: 1 }); const bl = clamp((t - 53.6) / .6);
    D.figura('abuelo', { x: 75, flip: true, cara: t > 56 ? 'feliz' : 'normal', pose: t > 49.4 ? ['pie', 'ofrece', clamp((t - 49.4) / .7)] : 'pie', lleva: t > 50.3 ? 'carta' : t > 49.4 ? null : 'baston' });
    D.figura('lia', { ruta: R4, cara: t > 57 ? 'feliz' : 'normal', pose: t > 49.2 && t < 51.2 ? ['pie', 'ofrece', clamp((t - 49.2) / .7) * (1 - clamp((t - 50.5) / .7))] : t > 53.6 ? ['pie', 'senala', bl * (1 - clamp((t - 56) / .6))] : 'pie', lleva: t < 49.2 ? 'carta' : null }); D.particulas('nieve', { n: 150 }); },
};
escena('invierno', INVIERNO);
/* la última toma: el mismo lugar, ya pintado */
escena('final', { ...INVIERNO, estilo: 'acuarela', aire: { color: '#dfe6e4', k: .7 }, capas: [
  [0, p => p.cielo(['#86b4d0', '#c5dde0', '#f8e6c8']).astro({ x: 330, y: 640, r: 50, halo: 220 })], [.16, p => p.monte({ y: 280, alto: 420, color: '#7f9db4', semilla: 31, escala: 1.3, funde: .5, nieve: true })], [.32, p => p.monte({ y: 200, alto: 300, color: '#7d9f98', semilla: 14, funde: .6 }).velo(130, 330, '#f6f2e2', .6)],
  [.6, p => { p.suelo({ y: loma(110, 22, .005), color: '#a3ba6c' }); for (const [x, h] of [[-600, 190], [-520, 240], [-440, 170], [420, 210], [640, 260], [710, 190]]) p.arbol({ x, y: 106, alto: h, tipo: 'pino' }); }],
  [1, p => { p.suelo({ y: loma(0, 10), color: '#93b058', hierba: 20 }); p.casa({ x: 330, y: 4, ancho: 280, tejado: '#b9583f' }); p.arbol({ x: -300, y: 4, alto: 450, tipo: 'cerezo', mece: .4 }); p.flores({ y: -22, n: 60, fondo: 90 }); }], [1.4, p => p.hierba({ y: -170, alto: 110, color: '#5e7f3e' }), { blur: 3 }]],
  vivo(t, D) { D.particulas('petalos', { n: 50 }); D.particulas('humo', { x: 402, y: 190, k: .8, prof: 1 }); D.figura('abuelo', { x: 75, flip: true, cara: 'feliz' }); D.figura('lia', { x: -52, cara: 'feliz', pose: ['pie', 'celebra', clamp((t - 59) / .6)] }); } });

const FILM = {
  titulo: 'La carta de las cuatro estaciones', DUR: 66, post: { marco: .7 },
  tomas: [
    { t0: 0, escena: 'primavera', nombre: 'El valle se pinta', aparece: 4.2, camara: t => travel(t, [[0, { y: 380, zoom: 1 }], [7, { x: -40, y: 350, zoom: 1.12 }]]) },
    { t0: 7, escena: 'primavera', nombre: 'La carta', camara: t => encuadra('primavera', Math.min(t, 10.5), ['lia', [120, 210]], { plano: 'entero', lado: .15 }) },
    { t0: 15.5, escena: 'verano', nombre: 'El río de faroles', entra: 'pagina', dur: 1.2, camara: t => travel(t, [[15.5, { x: -170, y: 350, zoom: 1.02 }], [28.5, { x: 130, y: 330, zoom: 1.16 }]]) },
    { t0: 28.5, escena: 'otono', nombre: 'El viento', entra: 'tinta', dur: 1.4, camara: t => travel(t, [[28.5, { x: -160, y: 340, zoom: 1.05 }], [34, { x: -90, y: 300, zoom: 1.3 }], [42, { x: 60, y: 330, zoom: 1.1 }]]) },
    { t0: 42.5, escena: 'invierno', nombre: 'La casa del abuelo', entra: 'papel', dur: .9, camara: t => travel(t, [[42.5, { x: -60, y: 340, zoom: 1 }], [48, { x: 0, y: 300, zoom: 1.2 }]]) },
    { t0: 48.8, escena: 'invierno', nombre: 'En blanco', camara: t => encuadra('invierno', 50, ['lia', 'abuelo'], { plano: 'medio', aire: 1.2 }) },
    { t0: 58.2, escena: 'final', nombre: 'La pintamos nosotros', entra: 'tinta', dur: 3, camara: t => travel(t, [[58.2, { x: 10, y: 260, zoom: 1.5 }], [66, { x: 0, y: 350, zoom: 1.02 }]]) },
  ],
  dialogos: [
    { t: 8, txt: 'En primavera, el viento le trajo una carta a Lía.' }, { t: 13.2, who: 'lia', txt: '¡Es para el abuelo!' }, { t: 18.5, txt: 'Caminó todo el verano, alumbrando el río.' }, { t: 34.2, who: 'lia', txt: '¡Eh, vuelve aquí!' },
    { t: 50.6, who: 'abuelo', txt: 'Pero… si está en blanco.' }, { t: 54, who: 'lia', txt: 'Entonces la pintamos nosotros.' },
  ],
  rotulos: [{ t0: 2.4, t1: 6.6, big: 'La carta de las cuatro estaciones', small: 'un cuento pintado con código', centro: true, y: .3 }, { t0: 62, t1: 65.6, big: 'Fin', centro: true, y: .3 }],
  events() {
    const E = [], M = (s, o) => E.push(...melodia(s, { ppm: 76, ...o }));
    M('A4 C5 E5 G5 | F5:1.5 E5:.5 D5 C5 | D5 E5 A4:2 | C5 D5 E5:2', { t0: 1.2, inst: caja, vol: .1 }); M('[A2 E3]:4 [F2 C3]:4 [D3 A3]:4 [G2 D3]:4', { t0: 1.2, inst: piano, vol: .12 });
    M('E5 D5 C5 A4 | C5:2 A4 G4 | A4 C5 D5 E5 | G5:3 -', { t0: 16, inst: flauta, vol: .075 }); M('[A2 E3 C4]:4 [F2 C3 A3]:4 [D3 F3 A3]:4 [E3 G3 B3]:4', { t0: 16, inst: cuerdas, vol: .03 });
    M('A4:.5 E5:.5 D5:.5 C5:.5 A4:.5 C5:.5 D5:.5 E5:.5 | G5:.5 E5:.5 D5:.5 C5:.5 D5 A4', { t0: 29, ppm: 100, inst: cuerda, vol: .13, repite: 2 }); M('[A3 D4]:3 - [G3 C4]:3 - [A3 E4]:4', { t0: 43.4, inst: cuerda, vol: .14 });
    M('E4 G4 A4:2 | C5 B4 A4:2', { t0: 50, inst: piano, vol: .09 }); M('A4 C5 E5 G5 | A5:1.5 G5:.5 E5 C5 | D5 E5 A5:3', { t0: 58.6, inst: caja, vol: .1 }); M('[A2 E3 C4]:4 [F2 C3 A3]:4 [A2 E3 A3]:4', { t0: 58.6, inst: cuerdas, vol: .034 });
    return E.concat(pasos(R1), pasos(R2, { suelo: 'madera' }), pasos(R3), pasos(R4, { suelo: 'nieve' }));
  },
  audioInit() { auBed('viento', AU.brown, 'bandpass', 500, .6); auBed('agua', AU.brown, 'lowpass', 700, .5); },
  beds(t, now) { bedSet('viento', .05 + (t > 28 && t < 43 ? .09 : 0), now); bedSet('agua', t > 15 && t < 29 ? .07 : 0, now); },
};
bootFilm();
