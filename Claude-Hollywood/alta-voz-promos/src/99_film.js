/* =====================================================================
   ALTA VOZ · LAS PROMOS · EL FILM: convierte PROMOS[PROMO] (lo inyecta el build) en el FILM del motor. Ver COMO.md.
   · dibujo: el segmento que toca (plano de la película reencuadrado o dibujo propio), un pestañeo a negro en cada corte entre planos de la
     película (seg.corte: false lo quita), lo de encima (P.encima) y los bocadillos;
   · sonido: los eventos de cada plano de la película (seg.son: false lo quita; con sus voces) + P.son(E) (lo propio: ding, teletipo, cartel…);
   · lechos: P.lechos(t) da la hora de la película cuyo ambiente suena en t (por defecto, la del plano; fuera de un plano, nada).
   ===================================================================== */
const PROMO_ACT = PROMOS[PROMO];
if (!PROMO_ACT) throw new Error(`no hay promo ${PROMO}: falta PROMOS[${PROMO}] en src/6${PROMO}_promo${PROMO}.js`);
const segPRM = t => PROMO_ACT.segs.find(S => t >= S.s0 && t < S.s1) || null;
for (const S of PROMO_ACT.segs) if (S.film && S.lineas !== false) lineasPRM(S.film[0], S.film[1], S.s0, S.s1);
DLG.sort((a, b) => a.t - b.t);
const LABELS = [];
function drawPRM(t) { const S = segPRM(t);
  if (!S) fill('#000');
  else if (S.film) { const ft = t - S.s0 + S.film[0]; planoPRM(S.fn, ft, S.plan ? S.plan(ft) : null); if (S.corte !== false) fadeTo('#000', Math.max(1 - seg(t, S.s0, S.s0 + .2), seg(t, S.s1 - .16, S.s1))); }
  else { S.draw(t - S.s0, t); T0(); }
  if (PROMO_ACT.encima) { PROMO_ACT.encima(t, S); T0(); } }
const FILM = {
  DUR: PROMO_ACT.DUR, vertical: true,
  CHAPTERS: PROMO_ACT.CHAPTERS || PROMO_ACT.segs.map((S, i) => [S.s0, S.nombre || `parte ${i + 1}`]),
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza|farolillos de Brasa/.test(n))
    .concat(LOAD_AV).filter(([n]) => !(OMITE_PRM.test(n) && !window.CARGA_ENTERA_PRM))
    .concat([['Afinando los bocadillos…', () => { bocPrep(DLG); for (let i = 0; i < DLG.length; i++) DLG[i].end = Math.min(DLG[i].end, i < DLG.length - 1 ? DLG[i + 1].t - .25 : 1e9, DLG[i].finPRM - .15);
      BL_PELI = bocPrep(DLG_PELI); for (let i = 0; i < DLG_PELI.length - 1; i++) DLG_PELI[i].end = Math.min(DLG_PELI[i].end, DLG_PELI[i + 1].t - .25); FILM.bleeps = []; }]]),
  door: () => 0,
  events: () => { const E = []; for (const S of PROMO_ACT.segs) if (S.film && S.son !== false) muevePRM(E, S.film[0] - .05, S.film[1], S.s0 - .05, { voces: true }); if (PROMO_ACT.son) PROMO_ACT.son(E); return E; },
  /* la película va a 3,8; las promos, a 0,9 de eso (P.vol lo cambia) */
  audioInit: () => { filmAudioInitAV(); AU.vol *= PROMO_ACT.vol ?? .9; },
  beds: (t, n) => { const S = segPRM(t), ft = PROMO_ACT.lechos ? PROMO_ACT.lechos(t, S) : S && S.film ? t - S.s0 + S.film[0] : null; if (ft != null) filmBedsAV(ft, n); else filmBedsAV(-1, n); },
  fade: t => 1 - sm((t - (PROMO_ACT.DUR - (PROMO_ACT.fundido ?? 1.2))) / (PROMO_ACT.fundido ?? 1.2)),
  draw(t) { POS = {}; T_TP = t; if (window.__prueba) { window.__prueba(t); return; } drawPRM(t); bocDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();
