/* PLANTILLA · tres escenas. Este archivo es IDÉNTICO en Almagre 2D y 2.5D: mismas medidas (cm), mismos nombres, dos maneras de verlo */
/* una pieza propia a mano, píxel a píxel: la chimenea (cell = cm por píxel; pie = columna y fila que tocan el suelo) */
const chimenea = (() => { let q; return () => { if (q) return q; const p = new Px(56, 62), pi = rampa([150, 138, 132], 5, .5), ma = rampa([128, 82, 50], 5, .5); for (let y = 8; y < 62; y += 6) for (let x = (y / 6 & 1) * -5; x < 56; x += 10) p.rect(Math.max(3, x), y, Math.min(52, x + 9) - Math.max(3, x), 5, pi[1 + (hsh(x, y) * 3 | 0)]); p.rect(14, 26, 28, 36, [34, 24, 30]); p.rect(0, 3, 56, 5, ma[2]); p.rect(0, 3, 56, 1, ma[4]); p.rect(18, 57, 20, 4, ma[1]); p.contorno([30, 24, 28]); return q = p.acaba(3.4, [28, 62]); }; })();
/* interior de noche. x −340…340 · z 0…460 · alto 280. Ventana en la pared del fondo */
escena('taberna', {
  nombre: 'la taberna',
  monta(p) {
    const ye = M.yeso({ c: [214, 182, 136] }), ro = M.madera({ c: [122, 80, 50] });
    p.suelo({ x: [-340, 340], z: [-300, 460], mat: M.tablones({ c: [150, 104, 68] }) }).suelo({ x: [-340, 340], z: [-300, 460], y: 280, abajo: true, mat: ro });
    p.muro({ de: [-340, -300], a: [-340, 460], alto: 280, mat: ye }).muro({ de: [-340, 460], a: [340, 460], alto: 280, mat: ye, huecos: [{ u: [390, 500], y: [110, 215] }] }).muro({ de: [340, 460], a: [340, -300], alto: 280, mat: ye });
    for (const z of [60, 240, 420]) p.caja({ x: [-340, 340], y: [258, 280], z: [z - 10, z + 10], mat: ro });
    p.fondo('montes', { z: 2600, alto: 620, ancho: 5200, color: [84, 96, 150], nieve: true });
    p.cosa(chimenea(), { en: [-190, 440], id: 'chimenea' });
    p.caja({ x: [120, 330], y: [0, 96], z: [270, 330], mat: M.tablones({ c: [134, 84, 52] }), caras: { arriba: M.madera({ c: [176, 118, 72] }) }, id: 'barra' });
    p.cosa('barril', { en: [286, 420] }).cosa('barril', { en: [222, 426] }).cosa('cajon', { en: [-300, 380] }).cosa('banco', { en: [-20, 420] });
  },
  luz: t => ({ ...horaLuz(21.5, { k: .3 }), ambiente: 1.05, tinte: [156, 124, 128], focos: [{ en: [-190, 60, 400], col: [255, 150, 70], k: 2.4 + .3 * Math.sin(t * 9) * Math.sin(t * 5.3), radio: 520 }, { en: [230, 210, 260], col: [255, 206, 130], k: 1.6, radio: 460 }] }),
  vivo(t, D) {
    D.actor('ski', ruta(t, [[.8, -330, 300], [3.6, 30, 250]], { mira: [200, 250] })); D.actor('teo', { en: [150, 96, 300], giro: 90, f: { happy: t > 5 } }); D.actor('ramiro', { en: [262, 96, 296], giro: 90 });
    D.particulas({ tipo: 'chispas', x: [-216, -164], y: [6, 84], z: [424, 434], n: 34 });
  },
});
/* bosque de día, con niebla al fondo */
escena('bosque', {
  nombre: 'el bosque',
  monta(p) {
    p.suelo({ x: [-2600, 2600], z: [-500, 2400], mat: M.cesped({ c: [104, 148, 74] }) }).suelo({ x: [-2600, 2600], z: [130, 290], y: .4, mat: M.arena({ c: [190, 156, 108] }) });
    p.fondo('montes', { z: 4200, alto: 1100, ancho: 9000, color: [120, 146, 190], nieve: true }).fondo('bosque', { z: 2350, alto: 420, ancho: 5200, color: [78, 122, 96] });
    const r = mulberry32(9); for (let i = 0; i < 34; i++) { const z = 420 + r() * 1500, x = (r() - .5) * 2600 * (.5 + z / 1900), c = r() < .45; p.cosa(c ? 'pino' : 'arbol', { en: [x, z], alto: 300 + (i % 4) * 40, sem: i % 4 + 1, mece: .6 }); }
    [[-260, 340, 60], [-226, 352, 36], [330, 360, 80], [610, 330, 50], [-620, 350, 70]].forEach(([x, z, h], i) => p.cosa('seta', { en: [x, z], alto: h, sem: i + 1 }));
    for (let i = 0; i < 16; i++) p.cosa(i % 4 ? 'hierba' : 'mata', { en: [-900 + i * 122, 320 + (i * 37 % 40)], sem: i % 3 + 1, mece: 1 }); for (let i = 0; i < 9; i++) p.cosa('hierba', { en: [-800 + i * 210, 96 - i % 3 * 14], sem: i % 3 + 1, mece: 1 });
    p.cosa('roca', { en: [160, 350] }).cosa('cartel', { en: [480, 330], txt: 'AL LAGO' });
  },
  luz: () => horaLuz(10.5, { az: 235, el: 38, k: 1.1, niebla: { k: .28, col: [206, 222, 226] } }),
  vivo(t, D) {
    D.actor('ski', ruta(t, [[7.6, -640, 210], [12.2, 330, 200]], { corre: true, mira: [600, 200] })); D.actor('brusca', ruta(t, [[7.6, -860, 250], [12.6, 190, 252]], { corre: true, mira: [600, 250] }));
    D.particulas({ tipo: 'hojas', x: [-900, 900], y: [0, 420], z: [60, 800], n: 40 });
  },
});
/* el lago de noche: agua de z 330 en adelante, con un embarcadero que entra hasta z 640 */
escena('lago', {
  nombre: 'el lago',
  monta(p) {
    p.suelo({ x: [-2000, 2000], z: [-600, 330], mat: M.cesped({ c: [84, 122, 80] }) }).suelo({ x: [-6000, 6000], z: [330, 3600], y: -14, mat: M.agua() });
    p.fondo('montes', { z: 3900, alto: 900, ancho: 8600, color: [70, 84, 140], nieve: true }).fondo('bosque', { z: 3650, alto: 300, ancho: 8600, color: [44, 66, 84] });
    p.caja({ x: [-50, 50], y: [-10, 6], z: [290, 640], mat: M.madera({ c: [130, 92, 62] }), caras: { arriba: M.tablones({ c: [160, 116, 78] }) }, id: 'embarcadero' });
    p.cosa('farol', { en: [-40, 6, 620], id: 'farol' }).cosa('arbol', { en: [-470, 260], alto: 380, sem: 2 }).cosa('pino', { en: [520, 240], alto: 340 }).cosa('pino', { en: [690, 280], alto: 270, sem: 2 }).cosa('roca', { en: [250, 300] });
    for (let i = 0; i < 12; i++) if (Math.abs(i - 5.5) > 1) p.cosa(i % 3 ? 'hierba' : 'mata', { en: [-620 + i * 113, 306 - i % 2 * 24], sem: i % 3 + 1, mece: 1 });
  },
  luz: () => horaLuz(22.6, { focos: [{ en: [-20, 176, 560], col: [255, 196, 112], k: 1.4, radio: 520 }], ambiente: 1.15 }),
  vivo(t, D) {
    D.actor('ski', ruta(t, [[14.2, 0, 250], [17.6, 14, 560]], { mira: [200, 560] })); D.actor('ramiro', { ...ruta(t, [[14, 420, 560], [18.6, 170, 520]], { mira: [0, 500] }), en: [ruta(t, [[14, 420, 560], [18.6, 170, 520]]).en[0], -16 + Math.sin(t * 1.7) * 1.5, 520], anda: false, vuela: true });
    D.particulas({ tipo: 'luciernagas', x: [-500, 500], y: [0, 130], z: [160, 620], n: 34 });
  },
});
