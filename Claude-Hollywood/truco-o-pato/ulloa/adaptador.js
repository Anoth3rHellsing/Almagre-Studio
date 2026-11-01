/* =====================================================================
   ¿TRUCO O PATO? · ADAPTADOR DE LA MANSIÓN ULLOA (va dentro del ámbito ULLOA, con «¡Tiembla, Fermín!»)
   Como el del juego Archivos de A.G.U.A., pero para la película: la cámara la pone la escena.
   salaFilm(t, id, items, o): una sala de la mansión (la noche, la luna por las ventanas) con lo que meta la escena en la lista.
   mansionFilm(t, items, o): la fachada y el jardín, con las salas detrás de cada ventana y la escena en el jardín.
   fantasmaFilm(t, id, x, z, o): un fantasma Ulloa flotando, con su halo (para meterlo en items).
   valsUlloa(E, t0, bars, o): el vals de la familia (caja de música desafinada), de la partitura de «¡Tiembla, Fermín!».
   ===================================================================== */
function salaFilm(t, id, items, o = {}) {
  const S = SALAS[id]; black(); lightsBegin(); noxBegin();
  S.draw(t, o.room || {});
  items(put);
  const M = S.moon(); moonHoles(M, o.moonK ?? .7);
  flush(); noxApply(o.night ?? .78); lightsComp(0); moonGlow(M, o.moonG ?? .14); lightsComp(1);
}
function mansionFilm(t, items, o = {}) { drawMansionExt(t, { time: [21, 30], night: .8, rain: 0, doorOpen: 1, rooms: extRoomsNight(t), ...o, cast: () => items(put) }); }
function fantasmaFilm(t, id, x, z, o = {}) { ghostPut(t, id, { x, z, y: o.y ?? 30, f: o.f, flip: o.flip, seed: x * .01 }); }
function valsUlloa(E, t0, bars = 8, o = {}) { return valsEvents(E, t0, bars, o); }
