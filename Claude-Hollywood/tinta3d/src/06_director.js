/* =====================================================================
   TINTA 3D · 06 · el director de cámara
   Una película es una lista de planos. Cada plano dura de t0 a t1 y mueve la cámara de una manera:
     fijo   { eye, at }
     dolly  { de: {eye, at}, a: {eye, at} }                 travelling entre dos encuadres
     orbita { centro, radio, alto, ang0, ang1, mira }       gira alrededor de un punto (lo que el 2D no podía hacer)
     grua   { centro, radio, ang, alto0, alto1 }            sube o baja mirando al centro
     sigue  { obj(t) → {p, dir}, atras, alto, lado, mira }   acompaña a quien camina
   Comunes: fov (o fov0/fov1), curva ('suave' | 'lineal' | 'sale'), mano (temblor de cámara en mano, metros), roll.
   Entre planos hay corte seco, como en el cine. T3D.director(planos)(t) → { eye, at, fov, roll, plano }.
   ===================================================================== */
(function (T) {
  const val = (v, t) => typeof v === 'function' ? v(t) : v;
  const curva = (c, k) => c === 'lineal' ? k : c === 'sale' ? T.easeOut(k) : T.ease(k);
  T.director = function (planos) {
    return function (t) {
      let i = planos.findIndex(p => t < p.t1); if (i < 0) i = planos.length - 1;
      const P = planos[i], k = curva(P.curva, T.cl((t - P.t0) / (P.t1 - P.t0), 0, 1));
      let eye, at;
      if (P.tipo === 'fijo') { eye = val(P.eye, t); at = val(P.at, t); }
      else if (P.tipo === 'dolly') { eye = T.mix3(P.de.eye, P.a.eye, k); at = T.mix3(P.de.at, P.a.at, k); }
      else if (P.tipo === 'orbita' || P.tipo === 'grua') {
        const c = val(P.centro, t), a = P.tipo === 'orbita' ? T.lerp(P.ang0, P.ang1, k) : P.ang, al = P.tipo === 'orbita' ? P.alto : T.lerp(P.alto0, P.alto1, k);
        const r = P.radio1 !== undefined ? T.lerp(P.radio, P.radio1, k) : P.radio;
        eye = [c[0] + Math.sin(a) * r, c[1] + al, c[2] + Math.cos(a) * r]; at = T.add(c, P.mira || [0, 0, 0]);
      } else if (P.tipo === 'sigue') {
        const o = P.obj(t), d = o.dir, rt = T.norm(T.cross(d, [0, 1, 0]));
        eye = T.add(o.p, T.add(T.scl(d, -(P.atras ?? 4)), T.add([0, P.alto ?? 1.6, 0], T.scl(rt, P.lado || 0))));
        at = T.add(o.p, T.add(T.scl(d, P.delante ?? 1.5), P.mira || [0, 1.2, 0]));
      }
      if (P.mano) { const m = P.mano, s = t * 1.3;
        eye = T.add(eye, [T.noise1(s) * m - m / 2, T.noise1(s + 17.3) * m * .7 - m * .35, T.noise1(s + 41.1) * m * .5 - m * .25]);
        at = T.add(at, [T.noise1(s * .8 + 5) * m * .6 - m * .3, T.noise1(s * .8 + 9) * m * .4 - m * .2, 0]); }
      const fov = P.fov0 !== undefined ? T.lerp(P.fov0, P.fov1, k) : (P.fov || 40);
      return { eye, at, fov, roll: P.roll ? val(P.roll, t) : 0, plano: i, near: P.near || .15, far: P.far || 500 };
    };
  };
})(T3D);
