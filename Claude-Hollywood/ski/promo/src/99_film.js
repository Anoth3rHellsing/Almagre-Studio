/* =====================================================================
   SKI · LA IMAGEN PROMOCIONAL · EL FILM (una página que enseña el cartel: ?f=16x9 | 4x5 | 9x16 | banner)
   La carga es la de la serie (LOAD_SERIE_SK) más el capítulo 3 si lo pide (LOAD_SK). El cartel se pinta una vez por tamaño y se guarda.
   ===================================================================== */
const F_PRS = (() => { try { return new URLSearchParams(location.search).get('f') || '16x9'; } catch (e) { return '16x9'; } })();
const VISTA_PRS = { k: null, c: null };
const FILM = {
  DUR: 1, CHAPTERS: [[0, 'Cartel']], playLabel: 'Las desventuras de SKI',
  fonts: ['700 20px "Caveat"', '600 20px "Caveat"', '20px "Space Mono"'],
  load: [].concat(LOAD_SERIE_SK, LOAD_SK),
  door: () => 0, events: () => [], audioInit: () => {}, beds: () => {}, fade: () => 1,
  draw(t) { if (window.__manual) return; const k = F_PRS + W + 'x' + H; if (VISTA_PRS.k !== k) { window.__dibujaPRS(F_PRS); const c = mk(W, H); c.getContext('2d').drawImage(cv, 0, 0); VISTA_PRS.k = k; VISTA_PRS.c = c; }
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(VISTA_PRS.c, 0, 0); },
};
bootFilm();
