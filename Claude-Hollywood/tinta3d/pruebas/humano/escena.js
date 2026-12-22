/* =====================================================================
   PRUEBA DEL HUMANO · vuelta completa en reposo y caminata vista de lado
   python3 fotogramas.py --peli pruebas/humano --t 0,1,2,3,10,10.3,10.6,11
   t < 4   : reposo, la cámara gira (0 frente, 1 tres cuartos, 2 lado, 3 espalda)
   t ≥ 10  : camina en línea recta por +z; t ≥ 20 de cerca, tres cuartos
   ===================================================================== */
const PELI = (() => {
  const { malla, nodo, mat, M4, Q } = T3D;
  let E;
  const RUTA = T3D.ruta([[0, 0, -6], [0, 0, 0], [0, 0, 6], [0, 0, 30]]);
  function construir() {
    const esc = T3D.escena({ sombra: { centro: [0, 0, 0], radio: 6 } });
    const H = T3D.humano({});
    esc.raiz.hijos.push(nodo({ nombre: 'suelo', geo: malla().terreno(60, 60, 30, (x, z) => 0, { c: (p) => T3D.noise2(p[0] * .6, p[2] * .6) > .5 ? [.6, .58, .52] : [.55, .53, .48] }).listo(), mat: mat({ tinta: .8 }) }));
    esc.raiz.hijos.push(H.nodo, H.nodoBufanda);
    esc.ambiente = () => ({ sol: T3D.norm([-.5, .7, .55]), solC: [1.45, 1.32, 1.12], cielo: [.63, .69, .76], hor: [.95, .9, .8], suelo: [.5, .48, .42],
      niebla: { c: [.92, .9, .86], k: .004, a: .002, h: 1 }, tintaAz: [.6, .66, .8], disco: [.76, .2, .12], nubes: 1, papel: [.965, .935, .87], tintaC: [.07, .07, .09] });
    E = { esc, H };
  }
  function cuadroGL(t, o) {
    let cam, nota;
    if (t < 4) {
      E.H.pose({ t, raiz: { p: [0, 0, 0], rumbo: 0 } });
      const a = t * Math.PI / 2, r = 3.6;
      cam = { eye: [Math.sin(a) * r, 1.1, Math.cos(a) * r], at: [0, .92, 0], fov: 38 };
      nota = 'reposo ' + ['frente', 'tres cuartos', 'lado', 'espalda'][Math.floor(t) % 4];
    } else {
      const tt = t - 10, vel = 1.15, d = 6 + tt * vel;
      const a = T3D.andar({ ruta: RUTA, d, t: tt, vel });
      E.H.pose(Object.assign({ t: tt }, a));
      const p = a.raiz.p;
      cam = t < 20 ? { eye: [4.2, 1.0, p[2] + .2], at: [p[0], .9, p[2] + .2], fov: 34 }
        : { eye: [2.0, 1.45, p[2] + 2.4], at: [p[0], 1.15, p[2]], fov: 34 };
      nota = 'anda d=' + d.toFixed(2);
    }
    T3D.render(E.esc, cam, t, { w: o.w, h: o.h, estilo: o.estilo, split: o.split, vig: .4 });
    return nota;
  }
  return { construir, cuadroGL };
})();
