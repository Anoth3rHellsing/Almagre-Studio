/* =====================================================================
   3D · MATERIALES. Un material = una textura pintada pieza a pieza (los mat* de la acuarela) + cómo responde a la luz.
     relieve  cm de hondo que se leen de la pintura (− si lo claro va hundido: la junta del ladrillo)
     rug      0 espejo … 1 mate · brillo: cuánto reflejo · emite [r,g,b] y emiteK: luz propia
     alfa     'corte' (hojas, rejas) | 'mezcla' (cristal) · doble: se ve por las dos caras · suave: luz envolvente (0…1)
     viento   cm que se mece por cada metro de alto · espejo 0…1: reflejo plano de verdad (suelo pulido, agua)
   ===================================================================== */
let MATN = 0;
function material(T, o = {}) {
  const cm = T ? [T.w ?? T.c.width, T.h ?? T.c.height] : [100, 100];
  return { n: ++MATN, c: T ? T.c : null, cm, relieve: 0, rug: .85, brillo: 1, emite: null, emiteK: 1, alfa: null, op: 1, doble: false, suave: 0, viento: 0, espejo: 0, sombra: true, color: [255, 255, 255], ...o };
}
let MAT0_ = null; const MAT0 = () => MAT0_ || (MAT0_ = material(null, { color: [200, 196, 188] }));
/* color liso: liso([r,g,b], {rug, brillo, doble, emite, emiteK…}) */
const liso = (c, o = {}) => { const { c: _, ...r } = o; return material(null, { color: c, ...r }); };
/* las recetas de la casa, con caché: M3.ladrillo(), M3.madera({c:[…]})… w/h en cm (más grande = menos repetición, más memoria) */
/* grano, aguada y secante de la acuarela: se mezclan una vez, en cuanto alguien pinta */
function pigmentos() { if (GRAIN) return; GRAIN = makeGrain(); WASHTEX = makeWashTex(); BLOT = makeBlot(); }
const M3C = new Map();
const M3 = (() => {
  const mk3 = (nm, f, w, h, base) => (o = {}) => { pigmentos(); const k = nm + JSON.stringify(o); if (M3C.has(k)) return M3C.get(k); const { w: w1 = w, h: h1 = h, ...r } = o, T = f(w1, h1, r); if (o.tono) texShade(T, o.tono, o.tonoA ?? .3);
    const m = material(T, { ...base, ...Object.fromEntries(['relieve', 'rug', 'brillo', 'espejo', 'doble', 'suave', 'emite', 'emiteK'].filter(q => q in o).map(q => [q, o[q]])) }); m.nom = nm; M3C.set(k, m); return m; };
  return {
    ladrillo: mk3('ladrillo', matBrick, 420, 300, { relieve: -.5, rug: .92 }), yeso: mk3('yeso', matPlaster, 420, 300, { relieve: .12, rug: .95 }),
    madera: mk3('madera', (w, h, o) => matWood(w, h, { plank: 16, ...o }), 260, 128, { relieve: .1, rug: .62 }), parque: mk3('parque', matParquet, 420, 420, { relieve: .1, rug: .42 }),
    lino: mk3('lino', matLinen, 160, 160, { relieve: .08, rug: 1, suave: .3 }), hormigon: mk3('hormigon', matConcrete, 480, 480, { relieve: .15, rug: .9 }),
    asfalto: mk3('asfalto', (w, h, o) => matAsphalt(w, h, { line: false, ...o }), 500, 500, { relieve: .2, rug: .85 }), hidraulica: mk3('hidraulica', matHydraulic, 240, 240, { relieve: .03, rug: .35 }),
    marmol: mk3('marmol', matMarble, 300, 300, { rug: .18 }), grava: mk3('grava', matGravel, 420, 420, { relieve: .7, rug: 1 }), cesped: mk3('cesped', matGrass, 500, 500, { relieve: .8, rug: 1 }),
    metro: mk3('metro', matSubway, 240, 180, { relieve: .15, rug: .22 }), acero: mk3('acero', matSteel, 200, 200, { rug: .32, brillo: 3 }), barro: mk3('barro', matQuarry, 240, 240, { relieve: .1, rug: .6 }),
    adoquin: mk3('adoquin', matCobble, 420, 420, { relieve: .9, rug: .8 }), arena: mk3('arena', matSand, 520, 520, { relieve: .5, rug: 1 }), tablones: mk3('tablones', matBoardwalk, 420, 300, { relieve: .5, rug: .85 }),
    teja: mk3('teja', matRoofTiles, 360, 300, { relieve: 2, rug: .85 }), papel: mk3('papel', matWallpaper, 300, 300, { rug: .95 }), azulejo: mk3('azulejo', matTile, 240, 240, { relieve: .06, rug: .25 }),
    chapa: mk3('chapa', matMetalPanel, 300, 300, { relieve: .2, rug: .45, brillo: 2 }), terciopelo: mk3('terciopelo', matVelvet, 200, 300, { relieve: 1, rug: 1, suave: .4 }), silleria: mk3('silleria', matAshlar, 420, 300, { relieve: .5, rug: .9 }),
  };
})();
/* pinta tu propia textura en cm: pintado(w, h, g => {...}, {relieve, rug…}); d = px por cm */
function pintado(w, h, f, o = {}) { pigmentos(); const T = tex(w, h, o.d ?? 2); f(T.g, w, h); return material(T, { repite: false, ...o }); }
/* cristal: {c, op opacidad, rug} */
const vidrio = (o = {}) => liso(o.c || [190, 214, 220], { alfa: 'mezcla', op: .16, rug: .06, brillo: 2, doble: true, sombra: false, ...o });
/* algo que brilla: bombilla, pantalla, letrero. k = intensidad (3 ya hace halo). No ilumina: pon además un foco */
const luzMat = (c, k = 3, o = {}) => liso([0, 0, 0], { emite: c, emiteK: k, sombra: false, ...o });
/* agua: {c color hondo, claro color somero, hondo cm para perder el fondo, ola cm, corre velocidad} */
const agua = (o = {}) => liso(o.c || [22, 62, 74], { agua: true, alfa: 'mezcla', op: 1, espejo: .9, rug: .08, sombra: false, claro: o.claro || [86, 140, 132], hondo: o.hondo ?? 90, ola: o.ola ?? 1, corre: o.corre ?? 1, ...o, color: o.c || [22, 62, 74] });
