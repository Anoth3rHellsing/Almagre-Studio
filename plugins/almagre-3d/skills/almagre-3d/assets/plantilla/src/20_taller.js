/* PLANTILLA · interior. Planta (cm): x −300…300 · z 0…520 · alto 270. Ventana en la pared izquierda (z 190…340). Sin pared delantera (la cámara entra por z < 0) */
escena('taller', {
  nombre: 'el taller', gi: { n: [6, 3, 5] },
  monta(p) {
    const lad = M3.ladrillo({ tono: [150, 120, 150], tonoA: .12 }), ye = M3.yeso({ c: [222, 204, 172] }), roble = M3.madera({ c: [116, 78, 54] });
    p.suelo({ x: [-300, 300], z: [-120, 520], mat: M3.parque() }).suelo({ x: [-300, 300], z: [-120, 520], y: 270, abajo: true, mat: M3.madera({ c: [196, 172, 140], plank: 22 }) });
    p.muro({ de: [-300, -140], a: [-300, 545], alto: 270, grosor: 24, mat: ye, huecos: [{ u: [330, 480], y: [92, 214] }] }).muro({ de: [-300, 520], a: [300, 520], alto: 270, mat: lad }).muro({ de: [300, 520], a: [300, -120], alto: 270, mat: ye }).muro({ de: [300, -120], a: [-300, -120], alto: 270, mat: ye });
    for (const z of [60, 220, 380]) p.caja({ x: [-300, 300], y: [252, 270], z: [z - 9, z + 9], mat: roble });
    p.caja({ x: [-300, 300], y: [0, 11], z: [517, 520], mat: roble }).caja({ x: [-300, -297], y: [0, 11], z: [-120, 520], mat: roble, veta: 'z' }).caja({ x: [297, 300], y: [0, 11], z: [-120, 520], mat: roble, veta: 'z' });
    persiana(p, 190, 340, 92, 214, 13);
    p.en({ en: [96, 0, 400], id: 'mesa' }, mesa).en({ en: [-130, 0, 502], id: 'estante' }, estante);
    p.siembra(jarron([178, 74, 48]), [{ en: [48, 73, 404] }, { en: [152, 73, 392], esc: .62, tinte: [150, 210, 200] }]);
    p.suelo({ x: [-120, 110], z: [170, 330], y: .6, mat: M3.terciopelo({ c: [128, 44, 50] }) });
  },
  luz: t => { const k = sm((t - 6) / 2.5), f = 1 - .72 * k; return { sol: { az: 262, el: 27, col: mixc([255, 214, 150], [255, 150, 84], k), k: 5.2 * f }, cielo: { arriba: mixc([120, 160, 214], [70, 70, 128], k), horizonte: mixc([236, 226, 206], [230, 140, 110], k), suelo: [96, 80, 70], k: 5 * (1 - .6 * k) }, haz: 1.1, ambiente: 1.1, rebote: 5, focos: [{ en: [96, 158, 372], dir: [0, -1, 0], cono: 62, col: [255, 196, 120], k: 2.1 * k, radio: 460, sombra: true, haz: .5 }] }; },
  vivo(t, D) {
    D.actor('teo', { ...ruta(t, [[1.4, 150, 170], [4.4, -20, 250]], { mira: [-20, 0] }), ...(t > 4.8 ? { f: { happy: t < 9, blink: (t * .4) % 1 < .05 } } : {}) });
    D.pon(lamparaP, { en: [96, 178, 372], alabeo: Math.sin(t * 1.1) * 1.2 }); D.pon(bombi, { en: [96, 162, 372] });
    D.particulas({ tipo: 'polvo', x: [-295, 200], y: [5, 240], z: [100, 500], n: 700 });
  },
});
const bombi = pieza(p => p.esfera({ en: [0, 0, 0], r: 4.5, mat: Object.assign(bombilla, { emiteF: t => .04 + .96 * sm((t - 6) / 2.5) }) }));
