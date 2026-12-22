/* La hermana de Ramiro, la florista: la ficha de «Alta voz» (alta-voz/src/56_boveda.js), copiada tal cual porque allí va dentro del módulo de la bóveda. */
const BOV_HER_PAL_AV = { K: PXK, T: [255, 255, 255], k: [34, 32, 40], H: [150, 110, 72], h: [112, 80, 52], j: [86, 60, 40], Y: [222, 138, 62], y: [150, 96, 48],
  S: [168, 128, 86], s: [124, 90, 60], Q: [58, 92, 196], A: [74, 128, 84], a: [52, 98, 64], R: [214, 52, 64], L: [120, 176, 86], W: [240, 232, 214], w: [196, 228, 250], O: [232, 130, 40] };
if (typeof ELENCO !== 'undefined' && typeof kfBuild === 'function' && !ELENCO.hermanaAV) {
  ELENCO.hermanaAV = { nombre: 'La hermana de Ramiro', rol: 'Florista de Almagre; la mamá de los tres patitos', pelicula: 'Alta voz', voz: { base: 440, paso: 1.04, onda: 'triangle' }, pal: BOV_HER_PAL_AV,
    cell: KFS.CELL, foot: KFS.FOOT, faceRect: [KFS.PAD + 5, 5, KFS.PAD + 18, 13],
    frame(o = {}) { const B = kfBuild(kfOpt({ p: o.p || 'stand', eye: o.eye, beak: o.beak })), G = B.g.map(r => r.slice()), h = G.length, w = G[0].length;
      /* el cuello (donde Ramiro lleva el collar blanco) marca dónde empieza el delantal */
      let wy = -1, wx0 = 99, wx1 = -1; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (G[y][x] === 'W') { if (wy < 0) wy = y; wx0 = Math.min(wx0, x); wx1 = Math.max(wx1, x); }
      if (wy < 0) wy = 9;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = G[y][x];
        if (c === 'G') G[y][x] = (x + y * 3) % 7 === 0 ? 'h' : 'H'; else if (c === 'g') G[y][x] = 'h'; else if (c === 'W') G[y][x] = 'H';
        else if (c === 'B') G[y][x] = y > wy && x >= wx0 ? 'A' : 'H';
        else if ((c === 'S' || c === 's') && y > wy) G[y][x] = x >= wx0 + 1 ? (c === 's' ? 'a' : 'A') : (c === 'S' ? ((x * 5 + y * 3) % 6 === 0 ? 'h' : 'S') : 's');
        else if (c === 'Y' && y < wy) G[y][x] = (x + y) % 3 === 0 ? 'y' : 'Y'; }
      /* la raya oscura del ojo, el espejuelo azul, el bolsillo con su flor y los tirantes */
      for (let y = 0; y < wy; y++) for (let x = 0; x < w; x++) if (G[y][x] === 'T') { if (G[y][x - 1] && G[y][x - 1] !== 'K') G[y][x - 1] = 'j'; if (G[y + 1] && G[y + 1][x + 2] === 'H') G[y + 1][x + 2] = 'j'; }
      { let n = 0; for (let y = wy + 2; y < h && n < 2; y++) for (let x = 0; x < wx0 && n < 2; x++) if (G[y][x] === 'S' && G[y][x + 1] === 'S') { G[y][x] = 'Q'; G[y][x + 1] = 'Q'; n += 2; } }
      const px = wx0 + 2, py = Math.min(h - 3, wy + 5); for (const [dx, dy, c] of [[0, 0, 'a'], [1, 0, 'a'], [2, 0, 'a'], [0, 1, 'a'], [1, 1, 'a'], [2, 1, 'a'], [1, -1, 'R'], [2, -2, 'R'], [0, -1, 'L'], [1, -2, 'L']]) { const yy = py + dy, xx = px + dx; if (G[yy] && 'AaHSs'.includes(G[yy][xx])) G[yy][xx] = c; }
      for (const x of [wx0, wx1]) if (G[wy + 1] && G[wy + 1][x] && G[wy + 1][x] !== 'K' && G[wy + 1][x] !== '.') G[wy + 1][x] = 'a';
      return G; } };
  if (typeof ALTO !== 'undefined') Object.assign(ALTO, { hermanaAV: 46 });
}
