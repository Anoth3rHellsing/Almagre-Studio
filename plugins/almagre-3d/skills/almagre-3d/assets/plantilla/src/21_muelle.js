/* PLANTILLA · exterior. Orilla en z ≈ 330; muelle x −45…45 que entra en el agua hasta z = 900. Atardecer */
const orilla = (x, z) => -46 * sm((z - 250 - 40 * N2(x * .004, 3)) / 260) + 5 * N2(x * .008, z * .008) * (1 - sm((z - 200) / 200)) + 900 * Math.pow(Math.max(0, (z - 3400) / 3200), 1.3) * (.6 + .8 * Math.abs(N2(x * .00055 + 3, z * .0006)));
escena('muelle', {
  nombre: 'el muelle', sombraR: 1100,
  monta(p) {
    p.suelo({ x: [-1400, 1400], z: [-500, 1200], n: 110, alt: orilla, mat: M3.cesped({ c: [104, 126, 62] }) }).suelo({ x: [-6500, 6500], z: [3300, 6600], n: 90, alt: orilla, y: -30, mat: liso([74, 84, 104], { rug: 1, brillo: .1 }) });
    p.suelo({ x: [-7000, 7000], z: [230, 5200], y: -14, mat: agua({ ola: 1 }) });
    const tb = M3.tablones(), po = M3.madera({ c: [96, 78, 64] }); for (let z = 236; z < 900; z += 15) p.caja({ x: [-45, 45], y: [6, 10], z: [z, z + 14], mat: tb, bisel: .6 }); for (let z = 290; z < 900; z += 120) for (const x of [-42, 42]) p.cilindro({ en: [x, -60, z], r: 5.5, alto: z > 760 ? 104 : 78, mat: po, lados: 12 });
    p.en({ en: [30, 10, 850], id: 'farol' }, q => { q.cilindro({ r: 2, alto: 96, mat: liso([36, 38, 40]), lados: 10 }); q.caja({ en: [0, 96, 0], tam: [13, 17, 13], mat: luzMat([255, 196, 110], 5), bisel: 1 }); q.torno({ en: [0, 113, 0], mat: liso([36, 38, 40]), perfil: [[11, 0], [2, 9], [0, 10]], lados: 4 }); });
    const A = [arbol(3, [206, 96, 44]), arbol(9, [224, 156, 58]), arbol(14, [150, 60, 44])]; [[-330, 150, 1.15], [360, 190, 1], [-620, 40, 1.3], [640, 60, 1.25], [-900, 200, 1.1], [980, 180, 1.2]].forEach(([x, z, e], i) => p.siembra(A[i % 3], [{ en: [x, orilla(x, z) - 2, z], giro: i * 67, esc: e }]));
    const r = mulberry32(4), mata = pieza(q => { const g = q.geo(liso([255, 255, 255], { doble: true, viento: 9, suave: .6, sombra: false, rug: 1, brillo: .1 })); for (let i = 0; i < 9; i++) { const a = i * 2.4, x = Math.cos(a) * i * .7, z = Math.sin(a) * i * .7, h = 12 + r() * 14, dx = (r() - .5) * 9; const k = [g.v([x - .7, 0, z], [0, .8, -.6], [0, 0], [70, 88, 40]), g.v([x + .7, 0, z], [0, .8, -.6], [0, 0], [70, 88, 40]), g.v([x + dx, h, z], [0, .8, -.6], [0, 0], [186, 184, 96])]; g.tri(...k); } });
    p.siembra(mata, [...Array(1500)].map(() => { const x = (r() - .5) * 1700, z = -300 + r() * 600; return { en: [x, orilla(x, z) - 1, z], giro: r() * 360, esc: .7 + r() * .8, tinte: [225 + r() * 30, 220 + r() * 35, 200] }; }).filter(q => Math.abs(q.en[0]) > 60 || q.en[2] < 200));
  },
  luz: t => ({ ...horaLuz(18.9, { az: 14, el: 9, k: 2.1, nubes: .75, niebla: { k: .05 }, ambiente: 1 }), haz: .04, focos: [{ en: [30, 116, 838], col: [255, 184, 96], k: 1.5, radio: 420 }] }),
  vivo(t, D) {
    D.actor('teo', { ...ruta(t, [[8, 0, 330, 10], [16.5, -6, 770, 10]], { mira: [-6, 0] }), ...(t > 16.8 ? { f: { happy: true } } : {}) });
    D.particulas({ tipo: 'hojas', x: [-500, 500], y: [-10, 340], z: [120, 900], n: 90 }).particulas({ tipo: 'luciernagas', x: [-400, 400], y: [0, 80], z: [120, 420], n: 40 });
  },
});
