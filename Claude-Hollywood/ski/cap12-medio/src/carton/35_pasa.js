/* CARTÓN · SKTEC, el final: la esquina, el mordisco, y la página que se pasa (prueba técnica) */
const quienQ = (id, f) => cuadro(id, f || {}), T5 = SKTEC;
actua(T5.esquina, T5.clac + 1.2, (t, D) => {
  const P = PASAN_SK()[0], B = { brusca: -88, ski: 60, doblez: 190, pliego: -260 };
  if (t < P.t0) { D.ski({ en: [B.ski, -15, -102], y: -15, vista: 'espalda', anim: 'quieto' }); D.persona('brusca', quienQ('brusca'), { en: [B.brusca, -15, -104], vuelta: -1 }); D.persona('pliego', quienQ('pliego'), { en: [B.pliego, -15, -100] });  return; }
  if (t < P.t1) { D.cuelga('ski', skiQ(t, { anim: 'colgar' }), { hoja: 1, x: B.ski, agarre: 172 }); D.cuelga('brusca', quienQ('brusca'), { hoja: 1, x: B.brusca, agarre: 92, bal: 1.4 }); D.cuelga('pliego', quienQ('pliego'), { hoja: 1, x: B.pliego, agarre: 90 });  return; }
  const v = (s0, d) => { const s = t - P.t1 - d; return s < 0 ? s0 : Math.min(1120 + s0, s0 + 380 * s + 90 * s * s); };
   D.resbala('pliego', quienQ('pliego'), { hoja: 1, s: v(92, .35), x: B.pliego }); D.resbala('brusca', quienQ('brusca'), { hoja: 1, s: v(92, .7), x: B.brusca, alza: 3 }); D.resbala('ski', skiQ(t, { anim: 'colgar' }), { hoja: 1, s: v(172, 1.05), x: B.ski, alza: 6 });
});
toma(SKRET.A, 'libro', { ojo: [0, 300, -1150], mira: [0, 150, 380], fov: 36 });
toma(T5.esquina, 'libro', { ojo: [-20, 90, -620], mira: [-20, 60, 0], fov: 34 }, { nombre: 'la esquina' });
toma(T5.sube + .5, 'libro', t => { const u = en01(t, T5.sube + .3, T5.resbalan); return { ojo: [60, lerp(120, 420, u), lerp(-760, -1000, u)], mira: [0, lerp(80, 430, u), lerp(100, 500, u)], fov: 40 }; }, { nombre: 'el mundo entero se levanta' });
toma(T5.resbalan + .4, 'libro', t => { const u = en01(t, T5.resbalan + .6, T5.resbalan + 3); return { ojo: [220, lerp(520, 210, u), lerp(-700, -640, u)], mira: [0, lerp(480, 60, u), lerp(640, 260, u)], fov: 40 }; }, { nombre: 'resbalan' });
banco('prueba', { pagina: 4, vivo: (t, D) => { D.ski({ en: [0, 100] }); } }); muestra('prueba', () => [['casa', casaAzul()], ['ski', skiQ(1, { tinta: false })]]);
