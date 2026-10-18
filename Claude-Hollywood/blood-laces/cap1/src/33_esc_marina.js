/* =====================================================================
   EL PRÓLOGO (0:00–0:28) Y EL RECUERDO DE MARINA (6:45–7:15)
   Prólogo: unas manos pequeñas, un cordón rojo desatado y unas manos grandes que enseñan el nudo. Título.
   Recuerdo: Dot con 7 años llora sola en el bordillo; Hank se sienta a su lado, le pregunta si ya comió y le ata
   los cordones (el nudo del prólogo, ahora con caras). Se van juntos a la cafetería.
   ===================================================================== */
const MRS = { HANK: 412.5, SIT: 415.2, LACE0: 421.0, LACE1: 428.0, GO: 429.0 };
const NINA_M = [ACS(BT.FLASH0, MRS.SIT + 3, [-60, 600], (t) => ({ legs: 'crouch', arms: t < MRS.SIT + 1.6 ? 'face' : 'chest', eyes: t < MRS.SIT + 1.6 ? 'closed' : 'wide', tears: 2, mouth: t < MRS.SIT + 1.6 ? 'open' : 'o', brows: 'sad', sob: t < MRS.SIT && Math.floor(t * 2.4) % 2 === 0, look: t > MRS.SIT + 1.6 ? 1 : 0 })),
  ACS(MRS.SIT + 3, MRS.GO, [-60, 600], (t) => ({ legs: 'crouch', arms: 'chest', eyes: t > 426 ? 'happy' : 'sad', tears: t < 424 ? 1 : 0, mouth: t > 426 ? 'small' : 'flat', look: 1 })),
  ACW(MRS.GO, 435, [-60, 600], [380, 660], { eyes: 'happy', mouth: 'small', armR: 'out', arms: 'down' }, { fps: 7 })];
const HANK_M = [ACS(BT.FLASH0, MRS.HANK, [700, 640], {}, { hide: true }), ACW(MRS.HANK, MRS.SIT, [700, 640], [40, 610], { glasses: true, mouth: 'small' }, { fps: 5 }),
  ACS(MRS.SIT, MRS.GO, [40, 610], (t) => ({ legs: 'crouch', glasses: true, mouth: t > 416 && t < 421 && Math.floor(t * 4) % 2 ? 'open' : 'smile', brows: t < 419 ? 'sad' : undefined, look: -1, arms: t > MRS.LACE1 ? 'out' : 'down' })),
  ACW(MRS.GO, 435, [40, 610], [480, 670], { glasses: true, mouth: 'smile', armL: 'out', arms: 'down' }, { fps: 5 })];
const DLG_FLASH = [
  { t: 7.0, who: 'hank', mood: 'calido', txt: 'Una oreja...', face: false, hold: 1.4 },
  { t: 11.0, who: 'hank', mood: 'calido', txt: '...la otra...', face: false, hold: 1.2 },
  { t: 14.6, who: 'hank', mood: 'calido', txt: '...y por el agujerito.', face: false, hold: 2.0 },
  { t: 416.0, who: 'hank', mood: 'calido', txt: '¿Y tú qué haces aquí solita, mija?', face: { glasses: true, mouth: 'smile', brows: 'sad' }, hold: .8 },
  { t: 419.6, who: 'hank', mood: 'calido', txt: '¿Ya comiste?', face: { glasses: true, mouth: 'smile' }, hold: .6 },
  { t: 421.6, who: 'dotnina', mood: 'triste', txt: '...no.', face: { eyes: 'sad', tears: 1, mouth: 'sad', brows: 'sad' }, hold: .6 },
  { t: 423.4, who: 'hank', mood: 'calido', txt: 'Pues eso lo arreglamos ahorita. Primero, esos cordones.', face: { glasses: true, mouth: 'smile' }, hold: 1.2 },
];
PLACES.push({ t0: 407.5, t1: 413, big: 'Marina', small: 'hace doce años' });
function scenePrologue(t) {
  if (t < 18.5) { insLaces(t, segT(t, 3.5, 17), { child: true, teacher: true, a: sm(segT(t, .5, 2.5)) }); return; }
  /* el título: un cordón rojo que se anuda sobre negro */
  black(); const a = Math.min(sm(segT(t, 19, 21)), 1 - sm(segT(t, 26, 28)));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const u = sm(segT(t, 19, 23)), cx = W / 2, cy = H * .62, L = W * .3; ctx.strokeStyle = '#c8283a'; ctx.lineWidth = Math.max(2, H * .006); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - L, cy); ctx.lineTo(cx - L * (1 - u), cy); ctx.moveTo(cx + L, cy); ctx.lineTo(cx + L * (1 - u), cy); ctx.stroke();
  if (u > .98) { ctx.beginPath(); ctx.ellipse(cx - H * .03, cy - H * .012, H * .03, H * .018, -.4, 0, TAU); ctx.ellipse(cx + H * .03, cy - H * .012, H * .03, H * .018, .4, 0, TAU); ctx.stroke(); }
  ctx.fillStyle = '#f6eee2'; ctx.font = `600 ${Math.round(H * .085)}px "Cormorant Garamond", "Times New Roman", serif`; ctx.fillText('Blood Laces', cx, H * .45);
  ctx.fillStyle = 'rgba(226,170,190,1)'; ctx.font = `italic 500 ${Math.round(H * .034)}px "Cormorant Garamond", serif`; ctx.fillText('Lazos de sangre', cx, H * .53);
  ctx.globalAlpha = a * sm(segT(t, 22.5, 24)); ctx.fillStyle = 'rgba(246,238,226,.8)'; ctx.font = `500 ${Math.round(H * .02)}px "Space Mono", monospace`; ctx.fillText('CAPÍTULO 1 · FELIZ CUMPLEAÑOS, LISA', cx, H * .72);
  ctx.restore(); T0();
}
function camMarina(t) { return camKeys(t, [[BT.FLASH0, { x: -40, y: -110, zoom: 1.5, ty: 90 }], [MRS.HANK, { x: 0, y: -120, zoom: 1.4, ty: 80 }], [MRS.SIT, { x: -10, y: -100, zoom: 1.9, ty: 100 }], [MRS.GO, { x: 0, y: -100, zoom: 1.9, ty: 100 }], [BT.FLASH1, { x: 260, y: -140, zoom: 1.1, ty: 60 }]]); }
function sceneMarina(t) {
  if (t >= MRS.LACE0 + 2.2 && t < MRS.LACE1) { insLaces(t, segT(t, MRS.LACE0 + 2.6, MRS.LACE1 - .6), { child: true, teacher: true }); return; }
  SOL.on = 0; camSet(camMarina(t)); fillBg('#0a1430');
  drawMarina(t, { items: () => { for (const [id, L] of [['dotnina', NINA_M], ['hank', HANK_M]]) { const A = actorAt(L, t); if (A && !A.hide) humPut(id, A.f, A.x, A.z, { flip: A.flip, shA: .35 }); } } });
  /* el recuerdo: cálido, con el borde que se disuelve en blanco */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, Math.hypot(W, H) * .55); gr.addColorStop(0, 'rgba(255,240,220,0)'); gr.addColorStop(1, 'rgba(255,240,220,.6)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  postFx(t, { tone: [255, 236, 220], vig: .5 });
  fadeTo('#fff6ea', Math.max(1 - sm(segT(t, BT.FLASH0, BT.FLASH0 + 1.4)), sm(segT(t, BT.FLASH1 - 1.4, BT.FLASH1))));
}
SCENES.push([BT.P0, BT.P1, scenePrologue], [BT.FLASH0, BT.FLASH1, sceneMarina]);
