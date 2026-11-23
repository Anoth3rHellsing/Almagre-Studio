/* =====================================================================
   ALTA VOZ · LA PELÍCULA: el montaje, la carga y el reproductor
   Mientras se produce, una escena que aún no existe se dibuja como una tarjeta negra con su nombre (así cada módulo se prueba solo).
   Los diálogos van con el estándar nuevo de la casa: bocPrep / bocDraw (escenarios/src/17_bocadillos.js).
   ===================================================================== */
const ESCENAS_AV = [
  ['AVPRO', 'sceneProAV', 'Jornada idéntica'], ['AVTTL', 'sceneTitulosAV', 'Títulos'],
  ['AVMAN', 'sceneMananaAV', 'La mañana de Almagre'], ['AVEST', 'sceneEstanqueAV', 'El estanque'], ['AVPLZ', 'scenePlazaAV', 'La plaza'], ['AVCAM', 'sceneCamionAV', 'El camión'],
  ['AVBOV', 'sceneBovedaAV', 'La bóveda'], ['AVVOZ', 'sceneVozAV', 'Buenos días, Almagre'], ['AVEXP', 'sceneExpedienteAV', 'El expediente'], ['AVESP', 'sceneEspejoAV', 'El espejo'], ['AVPIL', 'scenePilotoAV', 'Piloto'],
  ['AVDIE', 'sceneDiezAV', 'Las diez'], ['AVSIE', 'sceneSieteAV', 'El siete'], ['AVSIN', 'sceneSinergiaAV', 'Sinergia'], ['AVPLA', 'scenePlantillaAV', 'Plantilla'], ['AVPR7', 'sceneProtocoloAV', 'Protocolo 7'],
  ['AVCIE', 'sceneCienAV', 'Planta 100'], ['AVCUP', 'sceneCupulaAV', 'La cúpula'], ['AVSOL', 'sceneSolaAV', 'Rejilla, sola'],
  ['AVPOR', 'scenePorLaMananaAV', 'Por la mañana'], ['AVIMP', 'sceneImprentaAV', 'Los bajos de la imprenta'], ['AVBAR', 'sceneBarAV', 'Las diez y uno'], ['AVFIN', 'sceneFinAV', 'Lo que no se apaga']];
const Q_AV = { AVPRO, AVTTL, AVMAN, AVEST, AVPLZ, AVCAM, AVBOV, AVVOZ, AVEXP, AVESP, AVPIL, AVDIE, AVSIE, AVSIN, AVPLA, AVPR7, AVCIE, AVCUP, AVSOL, AVPOR, AVIMP, AVBAR, AVFIN };
function sinEscenaAV(nombre, S) { return t => { fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(120,130,140)'; ctx.font = `${H / 22}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(`[${nombre} · ${S.A.toFixed(1)}–${S.END.toFixed(1)} s · sin escena todavía]`, W / 2, H / 2); ctx.restore(); T0(); }; }
const SEQ_AV = ESCENAS_AV.map(([q, fn, nombre]) => [Q_AV[q].A, typeof globalThis[fn] === 'function' ? globalThis[fn] : sinEscenaAV(nombre, Q_AV[q])]);
function drawSeqAV(t) { let i = 0; while (i < SEQ_AV.length - 1 && t >= SEQ_AV[i + 1][0]) i++; SEQ_AV[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: AVFIN.END,
  CHAPTERS: ESCENAS_AV.map(([q, , nombre]) => [Q_AV[q].A, nombre]),
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  /* lo mismo que salta «Dr. No Consta» de las películas anteriores; los agentes quitan de esta lista lo que vuelvan a necesitar */
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza|farolillos de Brasa/.test(n))
    .concat(typeof LOAD_AV !== 'undefined' ? LOAD_AV : [])
    .concat([['Afinando los bocadillos…', () => { const B = bocPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = typeof filmEventsAV === 'function' ? filmEventsAV() : []; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitAV === 'function') filmAudioInitAV(); else AU.vol = 3.8; }, beds: (t, n) => { if (typeof filmBedsAV === 'function') filmBedsAV(t, n); },
  fade: t => 1 - sm((t - (AVFIN.END - 2.4)) / 2.4),
  draw(t) { POS = {}; T_TP = t; if (window.__prueba) { window.__prueba(t); return; }   /* pruebas/probar.js: un dibujo de prueba en lugar de la película */
    drawSeqAV(t); bocDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t); if (typeof hudAV === 'function') hudAV(t); },
};
bootFilm();
