/* =====================================================================
   BLOOD LACES · CAPÍTULO 1 · la película: escenas en orden, diálogos, narración, rótulos
   ===================================================================== */
const DLG = [].concat(typeof DLG_ROOM !== 'undefined' ? DLG_ROOM : [], typeof DLG_MAN !== 'undefined' ? DLG_MAN : [], typeof DLG_FLASH !== 'undefined' ? DLG_FLASH : [], typeof DLG_END !== 'undefined' ? DLG_END : []).sort((a, b) => a.t - b.t);
/* precalcula todos los cuadros y retratos que van a salir (rasterizar un humano nuevo a mitad de la película daba tirones) */
function warmCast() {
  const L = [['dot', DOT_M], ['nora', NORA_M], ['lisa', LISA_M], ['lisa', LISA_END], ['karl', KARL_M], ['repartidor', COUR_M], ['dotnina', NINA_M], ['hank', HANK_M]];
  for (let t = 0; t < BT.END; t += .1) {
    for (const [id, A] of L) { const q = actorAt(A, t); if (q && !q.hide) elencoCanvas(id, q.f); }
    if (t >= BT.ROOM0 && t < BT.ROOM1) { const D = dotRoom(t), K = karlRoom(t); if (D.f) elencoCanvas('dot', D.f); if (K) elencoCanvas('karl', K.f); }
  }
  for (const e of ['closed', 'sad', 'blink']) elencoCanvas('dot', { pajamas: true, eyes: e, mouth: 'none' });
  for (const m of ['open', 'sad']) elencoFace('dot', { eyes: 'closed', tears: 2, mouth: m, brows: 'sad' });
  for (const d of DLG) if (d.face !== false && ELENCO[d.who]) elencoFace(d.who, d.face || {});
}
function sceneAt(t) { for (const [a, b, f] of SCENES) if (t >= a && t < b) return f; return null; }
function speakerY(t) { const d = DLG.find(q => t >= q.t - .12 && t < q.end + .15); if (!d || !d.y) return 0; return d.y(t); }
const FILM = {
  DUR: BT.END, CHAPTERS: [[0, 'Prólogo'], [BT.EXT0, 'Lakeview'], [BT.ROOM0, 'La habitación'], [BT.STAIR0, 'La escalera'], [BT.DIN0, 'La fiesta de Lisa'], [BT.DOOR0, 'El cupcake'], [BT.FREEZE0, 'Una vela'], [BT.FLASH0, 'Marina'], [BT.DECIDE1 - 30, 'El nudo'], [BT.CAR0, 'La avenida'], [BT.LAKE0, 'El lago'], [BT.CLOSE0, '¿Dot?']],
  fonts: ['italic 500 20px "Cormorant Garamond"', '600 20px "Cormorant Garamond"', '20px "Space Mono"', '600 20px "Caveat"'],
  playLabel: '▶ Comenzar (con sonido)',
  load: [...FILM_LOAD,
    ['Ensayando las poses…', () => warmCast()],
    ['Afinando las voces…', () => { FILM.bleeps = dlgPrep(DLG); }]],
  events: () => (typeof filmEvents === 'function' ? filmEvents() : []).concat(FILM.bleeps.map(b => [b.t, at => bleep(at, b)])),
  audioInit: () => { if (typeof filmAudioInit === 'function') filmAudioInit(); }, beds: (t, n) => { if (typeof filmBeds === 'function') filmBeds(t, n); },
  fade: t => 1 - sm((t - (BT.END - 3)) / 3),
  draw(t) {
    const f = sceneAt(t); if (f) f(t); else black();
    narDraw(t); placeDraw(t);
    dlgDraw(DLG, t, { anchor: () => speakerY(t) });
    fadeTo('#000', 1 - sm(t / 2.2)); fadeTo('#000', sm((t - (BT.END - 2.5)) / 2.5));
  },
};
bootFilm();
