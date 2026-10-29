/* =====================================================================
   AGUA PASADA v2 · EL MONTAJE (lista de cortes)
   La v2 reutiliza tramos de la v1 sin tocar sus tiempos: cada tramo «O» dibuja la escena vieja en su tiempo viejo,
   y sus diálogos, rótulos y sonidos se recolocan solos. Los tramos «N» son escenas nuevas en tiempo nuevo.
   [inicio nuevo, fin nuevo, inicio viejo | null, función nueva]
   ===================================================================== */
const EDL = [
  [0, 70, 0], [70, 90, 80], [90, 132, 100], [132, 196, 168],            /* prólogo, títulos, acto I (sin la Reserva) */
  [196, 246, 240], [246, 278, 290], [278, 317, 352],                     /* acto II: archivo, Beige y el Barón, montaje, corcho y apagón */
  [317, 336.4, 420], [336.4, 354.4, null, sceneMotivo], [354.4, 418.6, 439.4], [418.6, 428.6, null, sceneDuda], [428.6, 481, 503.6], /* acto III */
  [481, 497, null, sceneLaguna], [497, 551, null, sceneBanco], [551, 588, null, sceneLlegadas],   /* el estanque, el banco, las llegadas */
  [588, 634, 700], [634, 684, null, scenePlan], [684, 710, 790],          /* A.L.M.A.: fuera, dentro y el acta, el plan de Próspero, el pueblo */
  [710, 840, null, sceneParalelo], [840, 1010, null, scenePresa],        /* en paralelo; la presa */
  [1010, 1060, 1010], [1060, 1075, null, sceneJunta], [1075, 1095, 1060],/* epílogo, la Junta, cartel */
];
const DUR2 = 1095;
/* ¿en qué tramo cae t? → { e, old } (old = tiempo viejo o null si es escena nueva) */
function edlAt(t) { let e = EDL[0]; for (const s of EDL) if (t >= s[0]) e = s; return { e, old: e[2] === null ? null : e[2] + (t - e[0]) }; }
/* recoloca una lista con .t (o [t, …]) de tiempo viejo a nuevo: cada elemento cae en el tramo «O» que lo contiene */
function edlMapT(tOld, tail = 0) { for (const [a, b, o] of EDL) if (o !== null && tOld >= o && tOld + tail <= o + (b - a) + .05) return tOld - o + a; return null; }
function edlRemap(L, key = 't', tail = d => d.tw ?? 0) { const out = []; for (const d of L) { const nt = edlMapT(d[key], tail(d)); if (nt !== null) out.push({ ...d, [key]: nt, ...(d.t1 !== undefined && key === 't0' ? { t1: d.t1 - d.t0 + nt } : {}) }); } return out; }
function edlRemapEvents(E) { const out = []; for (const [t, f] of E) { const nt = edlMapT(t); if (nt !== null) out.push([nt, f]); } return out; }
/* el tiempo de película «de verdad» (nuevo) mientras se dibuja: para bocas, diálogos y la gabardina */
let CUR_T = 0;
/* v4: Ramiro conserva su gabardina beige toda la película (lo pidió el usuario). El cambio de bando lo cuenta la placa: en el cuartel
   cuelga la de A.G.U.A. (V.CUELGA) y Lina le prende una de cartón de A.L.M.A. (V.NUEVA) */
function ramCoat(t) { return 'beige'; }
function drawEDL(t) { CUR_T = t; const { e, old } = edlAt(t); if (old === null) { e[3](t); return; } drawSeqAP(old);
  /* un respiro de negro en los cortes que entran a mitad de una escena vieja */
  const a = t - e[0]; if (a < .35 && e[0] > 0 && EDL[EDL.indexOf(e) - 1][2] !== null) fadeTo('#000', 1 - a / .35); }
