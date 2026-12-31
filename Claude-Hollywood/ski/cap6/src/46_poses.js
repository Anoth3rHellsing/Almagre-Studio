/* =====================================================================
   SKI · capítulo 6 «Paga doble» · 46_poses.js (sufijo SK) · LAS POSES PROPIAS DE ESTE CAPÍTULO (segunda vuelta de dirección)
   Se añaden a las tablas de SKI (../../src/ski.js) solo en este capítulo. Una acción física sin su pose se queda en nada: cada gag tiene la suya.
   Rellano: encogido (bucle: las bayonetas encima) · dedo (una vez, por fase: aparta la punta con el índice) · forcejea (8, por fase: la llave de la
   pared, con todo el cuerpo) · suspira (una vez) · acapara (bucle: recoge botones a brazadas) · patalea (bucle: en el aire)
   ===================================================================== */
{ const A = SKI.ANIM.tres4, T = SKI.ANIM_T.tres4, suelto = q => ({ manosLibres: true, ...q });
  const nuevas = {
    encogido: [0, 1, 0, 2].map((k, i) => suelto({ capa: i / 4, dx: -3 - (k === 1 ? 1 : 0), dy: 4, hx: -3, hy: 2, hombros: -1, cerca: [[21, 50], [18, 57], 'plano'], lejos: [[28, 49], [25, 56], 'punta'], bC: { el: [3, 3], ha: [9, -2 - (k === 2 ? 1 : 0)] }, bL: { el: [4, 2], ha: [8, -4] }, ojos: i === 3 ? 'dolor' : 'alarma', fx: ['sudorL'] })),
    dedo: [
      suelto({ capa: 0, dx: -3, dy: 3, hx: -2, hy: 1, bL: { el: [4, 3], ha: [7, 0] }, bC: { el: [2, 5], ha: [4, 8] }, ojos: 'alarma' }),
      suelto({ capa: .1, dx: -2, dy: 2, hx: -1, hy: 1, bL: { el: [5, 2], ha: [10, -1] }, bC: { el: [1, 6], ha: [2, 10] }, ojos: 'neutro' }),
      suelto({ capa: .2, dx: -1, dy: 1, bL: { el: [6, 1], ha: [13, -2] }, bC: { el: [0, 6], ha: [1, 11] }, ojos: 'neutro' }),
      suelto({ capa: .3, bL: { el: [6, 0], ha: [13, -6] }, bC: { el: [0, 6], ha: [1, 11] }, ojos: 'sarcasmo' }),
      suelto({ capa: .4, bL: { el: [5, 1], ha: [11, -6] }, bC: { el: [0, 6], ha: [1, 11] }, ojos: 'sarcasmo' }),
      suelto({ capa: .5, bL: { el: [2, 5], ha: [3, 10] }, bC: { el: [0, 6], ha: [1, 11] }, ojos: 'sarcasmo' })],
    forcejea: [
      suelto({ capa: 0, dx: -2, dy: 1, hx: 2, brazoDelante: true, cerca: [[17, 49], [11, 57], 'plano'], lejos: [[29, 48], [30, 56], 'plano'], bC: { el: [7, 2], ha: [13, -3] }, bL: { el: [5, 6], ha: [6, 11] }, ojos: 'sarcasmo' }),
      suelto({ capa: .1, dx: -3, dy: 2, hx: 2, brazoDelante: true, cerca: [[16, 50], [9, 57], 'plano'], lejos: [[29, 49], [31, 56], 'plano'], bC: { el: [8, 1], ha: [14, 1] }, bL: { el: [4, 5], ha: [3, 9] }, ojos: 'dolor', vuelo: .1 }),
      suelto({ capa: .2, dx: -5, dy: 4, hx: 1, hy: 1, brazoDelante: true, cerca: [[17, 52], [8, 57], 'punta'], lejos: [[29, 50], [32, 56], 'plano'], bC: { el: [8, 3], ha: [14, 6] }, bL: { el: [3, 3], ha: [4, -2] }, ojos: 'dolor', fx: ['sudorL'], vuelo: .2 }),
      suelto({ capa: .3, dx: -6, dy: 6, hx: 1, hy: 2, brazoDelante: true, cerca: [[18, 54], [7, 57], 'punta'], lejos: [[30, 51], [32, 56], 'plano'], bC: { el: [7, 5], ha: [12, 11] }, bL: { el: [5, 0], ha: [8, -6] }, ojos: 'dolor', fx: ['sudorL', 'polvo'], polvo: [[8, 57]], vuelo: .3 }),
      suelto({ capa: .4, dx: -3, dy: 7, hx: 2, hy: 3, brazoDelante: true, cerca: [[20, 54], [12, 57], 'punta'], lejos: [[30, 52], [30, 56], 'plano'], bC: { el: [5, 6], ha: [8, 12] }, bL: { el: [7, 0], ha: [12, -5] }, ojos: 'dolor', fx: ['sudorL'], vuelo: .15 }),
      suelto({ capa: .5, dx: 0, dy: 5, hx: 2, hy: 2, cerca: [[22, 52], [16, 57], 'plano'], lejos: [[29, 51], [29, 56], 'plano'], bC: { el: [3, 5], ha: [4, 9] }, bL: { el: [8, 1], ha: [14, -1] }, ojos: 'alarma' }),
      suelto({ capa: .65, dx: 0, dy: 2, hx: 1, cerca: [[19, 49], [14, 57], 'plano'], lejos: [[28, 48], [29, 56], 'plano'], bC: { el: [6, 2], ha: [11, -2] }, bL: { el: [6, 5], ha: [10, 8] }, ojos: 'parpadeo' }),
      suelto({ capa: .8, dx: -1, dy: 1, hx: 2, brazoDelante: true, cerca: [[17, 49], [12, 57], 'plano'], lejos: [[29, 48], [30, 56], 'plano'], bC: { el: [7, 2], ha: [13, -4] }, bL: { el: [5, 6], ha: [7, 11] }, ojos: 'sarcasmo' })],
    suspira: [
      suelto({ capa: 0, dy: -1, hombros: -2, hy: -1, ojos: 'neutro' }), suelto({ capa: .2, dy: -1, hombros: -2, hy: -1, ojos: 'parpadeo' }),
      suelto({ capa: .4, dy: 1, hombros: 2, hx: 1, hy: 2, ojos: 'triste' }), suelto({ capa: .6, dy: 1, hombros: 2, hx: 1, hy: 2, ojos: 'sarcasmo' })] };
  nuevas.acapara = [0, 1, 2, 3, 4, 5].map(i => { const u = i / 6, a = Math.round(4 * Math.sin(u * PI * 2)), b = Math.round(3 * Math.cos(u * PI * 2)); return suelto({ capa: u, dx: 1, dy: 4 + (i % 3 === 1 ? 1 : 0), hx: 3, hy: 2, brazoDelante: true, cerca: [[18, 51], [13, 57], 'punta'], lejos: [[30, 50], [30, 56], 'plano'], bC: { el: [7, 4 - b / 3 | 0], ha: [13 - Math.max(0, -a), 6 + b] }, bL: { el: [6, 4 + (b / 3 | 0)], ha: [12 - Math.max(0, a), 5 - b] }, ojos: i % 6 < 4 ? 'alarma' : 'dolor', fx: ['sudorL'] }); });
  nuevas.patalea = [0, 1, 2, 3, 4, 5].map(i => { const w = Math.sin(i / 6 * PI * 2), q = Math.round(w * 5), p = Math.round(Math.cos(i / 6 * PI * 2) * 4); return suelto({ capa: i / 6, dy: 0, hy: -1, hx: 1, vuelo: -.5, capaSube: .7, brazoDelante: true, cerca: [[19 + q, 46], [15 + q * 2, 53 - Math.abs(p)], 'aire'], lejos: [[28 - q, 45], [29 - q * 2, 52 - Math.abs(q)], 'aire'], bC: { el: [-5, -3 + (q >> 1)], ha: [-8 + p, -11 + q] }, bL: { el: [6, -4 - (q >> 1)], ha: [9 - p, -12 - q] }, ojos: 'alarma', fx: ['sudorL'] }); });
  /* LA PERSECUCIÓN (la Llave a rastras, las dos manos atrás): huyeMira (bucle: corre mirando al Ratón) · salta (por fase: encoge, vuela, cae) · derrapa (por fase:
     frena en seco, los talones clavados y el cuerpo echado atrás) · saltito (bucle: corre a trompicones después de caer) */
  const ATR = { bC: { el: [-3, 5], ha: [-6, 9] }, bL: { el: [-4, 5], ha: [-8, 9] } };
  nuevas.huyeMira = A.correLlave.map((f, i) => ({ ...f, hx: -1, hy: i & 1, cabezaAtras: true, ojos: 'alarma', fx: ['sudorL'] }));
  nuevas.salta = [
    suelto({ capa: 0, dx: 2, dy: 6, hx: 3, hy: 2, ...ATR, cerca: [[25, 52], [17, 57], 'punta'], lejos: [[30, 51], [27, 56], 'plano'], ojos: 'alarma', vuelo: .1 }),
    suelto({ capa: .2, dx: 2, dy: 0, hx: 2, hy: -1, ...ATR, cerca: [[14, 47], [6, 52], 'aire'], lejos: [[34, 43], [39, 47], 'aire'], ojos: 'alarma', vuelo: .5 }),
    suelto({ capa: .4, dx: 1, dy: -1, hx: 2, hy: -1, ...ATR, cerca: [[13, 44], [4, 46], 'aire'], lejos: [[36, 41], [43, 42], 'aire'], ojos: 'brillo', vuelo: .6, capaSube: .35 }),
    suelto({ capa: .6, dx: 1, dy: 0, hx: 2, hy: 0, ...ATR, cerca: [[17, 46], [9, 50], 'aire'], lejos: [[35, 45], [38, 53], 'aire'], ojos: 'brillo', vuelo: .4, capaSube: .6 }),
    suelto({ capa: .8, dx: 1, dy: 7, hx: 4, hy: 4, ...ATR, cerca: [[25, 53], [16, 57], 'plano'], lejos: [[33, 52], [33, 56], 'plano'], ojos: 'dolor', vuelo: -.2, fx: ['polvo'], polvo: [[14, 57], [36, 57]] })];
  nuevas.derrapa = [
    suelto({ capa: 0, dx: -4, dy: 4, hx: -3, hy: 0, ...ATR, cerca: [[24, 50], [30, 57], 'plano'], lejos: [[32, 49], [39, 56], 'plano'], ojos: 'alarma', vuelo: -.4, fx: ['polvo'], polvo: [[34, 57], [42, 57]] }),
    suelto({ capa: .4, dx: -6, dy: 6, hx: -4, hy: 1, bC: { el: [-5, 1], ha: [-9, -4] }, bL: { el: [6, 1], ha: [10, -4] }, cerca: [[24, 52], [32, 57], 'plano'], lejos: [[32, 51], [41, 56], 'plano'], ojos: 'alarma', vuelo: -.6, fx: ['polvo', 'sudorL'], polvo: [[36, 57], [45, 57]] }),
    suelto({ capa: .7, dx: -2, dy: 3, hx: -2, cabezaAtras: true, bC: { el: [-4, 4], ha: [-7, 7] }, bL: { el: [5, 4], ha: [8, 7] }, cerca: [[22, 50], [24, 57], 'plano'], lejos: [[31, 49], [35, 56], 'plano'], ojos: 'dolor', vuelo: -.2 })];
  Object.assign(A, nuevas); Object.assign(T, { huyeMira: T.correLlave, salta: .12, derrapa: .12 }); SKI.AVANCE.tres4.huyeMira = SKI.AVANCE.tres4.correLlave; SKI.FASE.push('salta', 'derrapa'); SKI.UNA.push('salta', 'derrapa');
  { const L0 = SKI.llave; SKI.llave = function (anim, i = 0) { if (anim === 'ariete') { const L = L0(anim, i); return { ...L, anilla: [L.anilla[0] - 2, L.anilla[1] - 6] }; }   /* más baja: que la anilla no le tape la cara */
    if (!['huyeMira', 'salta', 'derrapa'].includes(anim)) return L0(anim, i); if (anim === 'derrapa' && i > 0) return null; const n = A[anim].length, k = ((i % n) + n) % n, m = ski6Mano(anim, k), m2 = ski6Mano(anim, k, true);
    return { anilla: [(m[0] + m2[0]) / 2, (m[1] + m2[1]) / 2], dir: anim === 'salta' && k > 0 && k < 4 ? [-.99, -.1] : [-.88, -.47], giro: 0, delante: false }; }; }
  void 0; Object.assign(T, { acapara: .08, patalea: .075, encogido: .09, dedo: .16, forcejea: .14, suspira: .32 });
  SKI.UNA.push('dedo', 'suspira'); SKI.FASE.push('dedo', 'forcejea', 'suspira'); }
