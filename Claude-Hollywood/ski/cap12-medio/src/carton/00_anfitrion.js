/* =====================================================================
   CARTÓN · EL ANFITRIÓN: lo que el motor de cartón espera de su reproductor y aquí pone la serie.
   FILM (el de dentro): pixel (cm por píxel), dialogos (los de la serie, para que las bocas se muevan) y tomas (las de cartón, por orden de tiempo).
   Una toma: toma(t0, 'escena', camara | t => cámara, { nombre, entra: 'corte' | 'disolver' | 'negro', dur, post, acabado }).
   ===================================================================== */
const FILM = { pixel: 2.6, dialogos: DLG, tomas: [], DUR: SKTAR.END, titulo: 'Papel mojado', bleeps: [] };
const HABLA = {};
const tomaEn = t => { let k = 0; const L = FILM.tomas; for (let i = 0; i < L.length; i++) { if (t >= L[i].t0) k = i; else break; } return k; };
const finToma = i => FILM.tomas[i].t1 ?? (FILM.tomas[i + 1] ? FILM.tomas[i + 1].t0 : FILM.DUR);
function toma(t0, esc, camara, o = {}) { FILM.tomas.push({ t0, escena: esc, camara, ...o }); }
