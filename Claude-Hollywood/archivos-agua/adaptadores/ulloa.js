/* =====================================================================
   ARCHIVOS DE A.G.U.A. · ADAPTADOR DE LA MANSIÓN ULLOA (va dentro del ámbito ULLOA, con «¡Tiembla, Fermín!»)
   salaJuego(t, id, items, o): una sala de la mansión como en salaShot (la noche, la luna por las ventanas), pero sin cámara
     ni postFx (los pone el juego) y con lo que meta el juego (Ramiro, las gotas, los fantasmas) en la lista de profundidad.
   mansionJuego(t, items, o): la fachada y el jardín, con las salas detrás de cada ventana y el juego en el jardín.
   fantasmaJuego(t, id, x, z, o): un fantasma Ulloa flotando, con su halo (para meterlo en items).
   ===================================================================== */
function salaJuego(t, id, items, o = {}) {
  const S = SALAS[id]; black(); lightsBegin(); noxBegin();
  S.draw(t, o.room || {});
  items(put);
  const M = S.moon(); moonHoles(M, o.moonK ?? .7);
  flush(); noxApply(o.night ?? .78); lightsComp(0); moonGlow(M, o.moonG ?? .14); lightsComp(1);
}
function mansionJuego(t, items, o = {}) { drawMansionExt(t, { time: [23, 40], night: .8, rain: 0, doorOpen: 1, rooms: extRoomsNight(t), ...o, cast: () => items(put) }); }
function fantasmaJuego(t, id, x, z, o = {}) { ghostPut(t, id, { x, z, y: o.y ?? 30, f: o.f, flip: o.flip, seed: x * .01 }); }
