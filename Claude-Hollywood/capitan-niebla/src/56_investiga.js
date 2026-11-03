/* =====================================================================
   CAPITÁN NIEBLA · LA INVESTIGACIÓN (11:00): la calle Almagre con niebla (Botones y su timbre de alarma; Fermín, que no vio nada),
   la puerta de Brasa y Bruma en la plaza (Teo sin campanilla del pase) y la libreta de Lina: «Todo lo que se lleva… ¡suena!»
   ===================================================================== */
const INV_T = { CALLE: [192.0, 238.0], BOT: 196.6, FER: 212.0, BRASA: 238.0, LIBRETA: [252.0, 268.6], BIEN: 270.0 };
DLG.push(
  { t: 193.6, who: 'lina', txt: 'Primer testigo, jefe.', face: { happy: true }, hold: .1 },
  { t: 197.2, who: 'botones', mood: 'prisa', txt: '¡Era un fantasma! ¡Enorme!', face: { wide: true }, hold: .1 },
  { t: 200.6, who: 'botones', txt: 'Le pulsé todos mis botones... y ni se inmutó.', face: { angry: true }, hold: .2 },
  { t: 204.8, who: 'ramiro', mood: 'tecnico', txt: '¿Qué se llevó?', face: { spy: true }, hold: .2 },
  { t: 206.8, who: 'botones', mood: 'prisa', txt: '¡Mi timbre de alarma!', face: { wide: true }, hold: .2 },
  { t: 209.4, who: 'lina', mood: 'bajito', txt: 'Timbre... de... alarma.', face: {}, hold: .3 },
  { t: 214.0, who: 'fermin', mood: 'miedo', txt: '¡Yo no vi nada!', face: { wide: true }, hold: .1 },
  { t: 216.8, who: 'fermin', mood: 'miedo', txt: '...Porque cerré los ojos.', face: { worry: true }, hold: .2 },
  { t: 219.8, who: 'fermin', txt: 'Pero oí algo. Un...', face: { worry: true }, hold: .1 },
  { t: 222.6, who: 'fermin', mood: 'grito', txt: '¡BUUUUUU!', face: { wide: true, mouthO: true }, hold: .2 },
  { t: 225.4, who: 'lina', txt: '¿Un fantasma?', face: { wide: true }, hold: .1 },
  { t: 227.4, who: 'fermin', mood: 'miedo', txt: '¡Un fantasma con un resfriado tremendo!', face: { sweat: true, worry: true }, hold: .2 },
  { t: 231.4, who: 'ramiro', mood: 'tecnico', txt: '...Cuac.', face: { spy: true }, hold: .4 },
  { t: 239.6, who: 'teo', mood: 'prisa', txt: '¡Se llevó la campanilla del pase!', face: { wide: true }, hold: .1 },
  { t: 243.0, who: 'teo', mood: 'prisa', txt: '¿Cómo canto ahora los platos?', face: { wide: true }, hold: .2 },
  { t: 246.4, who: 'valeria', txt: 'A gritos, como siempre.', face: { happy: true }, hold: .2 },
  { t: 249.0, who: 'teo', mood: 'grito', txt: '¡OÍDO, COCINA!', face: { mouthO: true }, hold: .3 },
  { t: 253.0, who: 'lina', mood: 'bajito', txt: 'Campana. Silbato. Cajita de música...', face: {}, hold: .1 },
  { t: 257.6, who: 'lina', mood: 'bajito', txt: 'Campanilla. Timbre. Campanilla...', face: {}, hold: .2 },
  { t: 262.6, who: 'lina', mood: 'prisa', txt: '¡Jefe!', face: { wide: true }, hold: .1 },
  { t: 264.2, who: 'lina', mood: 'prisa', txt: 'Todo lo que se lleva...', face: { wide: true }, hold: .1 },
  { t: 266.8, who: 'lina', mood: 'grito', txt: '¡...SUENA!', face: { happy: true }, hold: .3 },
  { t: INV_T.BIEN + .2, who: 'ramiro', mood: 'tecnico', txt: 'Bien visto, agente.', face: { spy: true }, hold: .4 },
  { t: 276.4, who: 'ramiro', mood: 'tecnico', txt: 'Si se lleva lo que suena...', face: { spy: true }, hold: .1 },
  { t: 279.6, who: 'ramiro', mood: 'tecnico', txt: '...hay que darle algo que suene.', face: { spy: true }, hold: .2 },
  { t: 283.2, who: 'lina', mood: 'prisa', txt: '¡La Tetera!', face: { happy: true }, hold: .4 });
LABELS.push({ t0: INV.A + .6, t1: INV.A + 4.6, big: '11:00', small: 'CALLE ALMAGRE', col: '#f4f6f8' });
/* dónde están en la calle (cm): Ramiro y Lina andan hacia la derecha; Botones en la parada; Fermín abrazado a una farola */
const CX_CN = CA.END - 4200, BOT_X = CX_CN + 900, FER_X = CX_CN + 2100;
const RAM_CK = [[192, CX_CN - 300], [196.4, CX_CN + 560], [210.6, CX_CN + 560], [213.6, CX_CN + 1760], [238, CX_CN + 1760]];
/* el inserto de la libreta: la página con la lista a lápiz y, al final, el círculo y la nota musical */
function insLibretaCN(t, a) { const k = insK(), u = t - INV_T.LIBRETA[0]; fill('#2c2a30'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2); ctx.rotate(-.03);
  const w = 760 * k, h = 820 * k; ctx.fillStyle = 'rgb(232,120,150)'; ctx.fillRect(-w / 2 - 14 * k, -h / 2 - 14 * k, w + 28 * k, h + 28 * k); ctx.fillStyle = 'rgb(250,246,234)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = 'rgba(110,140,200,.45)'; ctx.lineWidth = 2 * k; for (let y = -h / 2 + 110 * k; y < h / 2; y += 62 * k) { ctx.beginPath(); ctx.moveTo(-w / 2 + 20 * k, y); ctx.lineTo(w / 2 - 20 * k, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(220,90,90,.5)'; ctx.beginPath(); ctx.moveTo(-w / 2 + 90 * k, -h / 2); ctx.lineTo(-w / 2 + 90 * k, h / 2); ctx.stroke();
  ctx.fillStyle = 'rgb(50,50,80)'; ctx.font = `700 ${46 * k}px "Caveat", cursive`; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.fillText('Lo que se ha llevado:', -w / 2 + 110 * k, -h / 2 + 90 * k);
  const L = ['la campana del reloj', 'el silbato de Tito', 'la cajita de Pipa', 'la campanilla del farolero', 'el timbre de Botones', 'la campanilla del pase'];
  L.forEach((s, i) => { const c = clamp((u - i * .8) / .7); if (c <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(-w / 2 + 100 * k, -h / 2 + 110 * k + i * 62 * k, (w - 120 * k) * c, 62 * k); ctx.clip(); ctx.fillText('· ' + s, -w / 2 + 110 * k, -h / 2 + 160 * k + i * 62 * k); ctx.restore(); });
  /* el círculo y la nota: todo suena */ const cc = clamp((u - 10.4) / 1.2); if (cc > 0) { ctx.strokeStyle = 'rgb(210,50,80)'; ctx.lineWidth = 6 * k; ctx.beginPath(); ctx.ellipse(-w / 2 + 330 * k, -h / 2 + 300 * k, 300 * k, 220 * k, -.05, -PI / 2, -PI / 2 + TAU * cc); ctx.stroke(); }
  const nc = clamp((u - 12) / .5); if (nc > 0) { ctx.globalAlpha = a * nc; ctx.fillStyle = 'rgb(210,50,80)'; ctx.font = `${160 * k}px serif`; ctx.fillText('♪', w / 2 - 210 * k, -h / 2 + 330 * k); ctx.font = `700 ${58 * k}px "Caveat", cursive`; ctx.fillText('¡SUENA!', w / 2 - 300 * k, -h / 2 + 600 * k); }
  /* el lápiz */ const px = -w / 2 + 110 * k + Math.min(1, u / 5) * 480 * k, py = -h / 2 + 150 * k + Math.min(5, Math.floor(u / .8)) * 62 * k; ctx.globalAlpha = a; ctx.save(); ctx.translate(px + 200 * k, py - 30 * k + Math.sin(u * 12) * 4 * k); ctx.rotate(-.7); ctx.fillStyle = 'rgb(240,190,60)'; ctx.fillRect(0, -9 * k, 190 * k, 18 * k); ctx.fillStyle = 'rgb(240,210,170)'; ctx.beginPath(); ctx.moveTo(0, -9 * k); ctx.lineTo(-30 * k, 0); ctx.lineTo(0, 9 * k); ctx.fill(); ctx.fillStyle = 'rgb(60,60,60)'; ctx.beginPath(); ctx.moveTo(-20 * k, -3 * k); ctx.lineTo(-30 * k, 0); ctx.lineTo(-20 * k, 3 * k); ctx.fill(); ctx.fillStyle = 'rgb(232,120,150)'; ctx.fillRect(190 * k, -9 * k, 26 * k, 18 * k); ctx.restore();
  ctx.restore(); T0(); }
/* un destello de alegría alrededor de alguien (las estrellitas de Lina) */
function brilloCN(t, id, f, x, y, z, t0) { const a = t - t0; if (a < 0 || a > 2.4) return; const C = coronaTP(id, f, x, y, z), s = C.cell; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 6; i++) { const an = i / 6 * TAU + a * 1.5, r = (8 + a * 10) * s, px = C.x + Math.cos(an) * r, py = C.y + C.h * s * .3 + Math.sin(an) * r * .7, al = Math.sin(clamp(a / 2.4) * PI); ctx.fillStyle = `rgba(255,236,120,${al})`; ctx.fillRect(px - s, py - s * 3, s * 2, s * 6); ctx.fillRect(px - s * 3, py - s, s * 6, s * 2); } ctx.restore(); T0(); }
function sceneInvestiga(t) { T_TP = t; T_CN = t;
  if (t < INV_T.CALLE[1]) { SOL.on = 0;
    const rx = lerpK(RAM_CK, t), anda = RAM_CK.some(([a, xa], i) => i < RAM_CK.length - 1 && t >= a && t < RAM_CK[i + 1][0] && RAM_CK[i + 1][1] !== xa),
      trk = frh(rx + 10, 560, 1.4, -60, 60, -120, 0), dosB = frh(BOT_X - 230, 560, 1.35, -90, 60, -130, 0), bot = cuTP('botones', BOT_X, 590, .9, { d: 380 }), fer = cuTP('fermin', FER_X, 590, .9, { d: 380 }), dosF = frh(FER_X - 300, 560, 1.45, -60, 60, -110, 0);
    camSet(planoTP(t, [[INV.A, trk], [196.4, dosB], [197.0, bot], [204.6, dosB], [206.6, bot], [209.2, dosB], [210.6, t2 => frh(lerpK(RAM_CK, t2) + 10, 560, 1.4, -60, 60, -120, 0)], [213.8, fer], [222.4, push(fer, 1.25)], [225.2, dosF], [227.2, fer], [231.2, dosF]]));
    fill('#dfe3e7');
    drawCalle(t, { teoX: () => -1e5, items: put_ => {
      /* la parada: el poste con su cartel (Botones espera el autobús) */ put_(600, () => { lineaCN([BOT_X + 90, 0, 600], [BOT_X + 90, -230, 600], 4, 'rgb(70,74,84)'); const p = PJ(BOT_X + 90, -235, 600), s = PS(600); ctx.fillStyle = 'rgb(40,110,170)'; ctx.fillRect(p[0] - 18 * s, p[1] - 14 * s, 36 * s, 28 * s); ctx.fillStyle = '#fff'; ctx.font = `${Math.round(14 * s)}px "Bebas Neue"`; ctx.textAlign = 'center'; ctx.fillText('BUS', p[0], p[1] + 5 * s); });
      vecTP(put_, t, 'botones', { happy: false, wide: win(t, 197, 200) || win(t, 206.6, 209), angry: win(t, 200.4, 204), disp: '!', arms: win(t, 197, 204) ? 'up' : undefined }, BOT_X, 600, { flip: true });
      /* Fermín, abrazado a la farola */ put_(605, () => lineaCN([FER_X + 40, 0, 605], [FER_X + 40, -320, 605], 6, 'rgb(50,54,60)'));
      vecTP(put_, t, 'fermin', { wide: win(t, 213.8, 216.6) || win(t, 222.4, 225), mouthO: win(t, 222.4, 224.6), worry: true, sweat: true }, FER_X + trem(t, 1.2), 600, { flip: true });
      vecTP(put_, t, 'ramiro', ramTP(t, anda ? waddle(t) : {}), rx, 560, { after: () => placaTP(rx + 4, 20, 559, 1) });
      vecTP(put_, t, 'lina', { ...(anda ? andarTP(t, .2) : {}), wide: win(t, 225.2, 227) }, rx - 130, 540, { after: () => libretaCN(rx - 112, 26, 538) });
      nieblaDiaCN(put_, t, 600, 1, { delante: .25, alto: 1600 }); } });
    nieblaPantallaCN(t, .2, NIEBLA_DIA_CN); postFx(t, { tone: [244, 246, 250], vig: .42 });
    fadeTo('#000', 1 - seg(t, INV.A, INV.A + .8)); if (t > INV_T.CALLE[1] - .6) fadeTo('#000', seg(t, INV_T.CALLE[1] - .6, INV_T.CALLE[1])); return; }
  if (t >= INV_T.LIBRETA[0] && t < INV_T.LIBRETA[1]) { insLibretaCN(t, Math.min(seg(t, INV_T.LIBRETA[0], INV_T.LIBRETA[0] + .4), 1 - seg(t, INV_T.LIBRETA[1] - .3, INV_T.LIBRETA[1]))); return; }
  /* la puerta de Brasa y Bruma (la fachada del lado izquierdo de la plaza) */
  SOL.on = 0; const BX = -1900, BZ = 1900, teo = cuTP('teo', BX - 120, BZ, .85, { d: 330 }), dos = cEnc(BX + 20, BZ, 1.35, -80, 80, BZ - 560, -140), lina = cuTP('lina', BX + 180, BZ - 40, .95, { d: 260 }), ram = cuTP('ramiro', BX + 320, BZ - 30, .95, { d: 240 });
  camSet(planoTP(t, [[INV_T.BRASA, t2 => camKeys(t2, [[INV_T.BRASA, push(dos, .9)], [239.4, dos]])], [239.4, teo], [246.2, dos], [248.8, push(teo, 1.15)], [INV_T.LIBRETA[1], lina], [INV_T.BIEN, ram], [273.0, lina], [276.2, ram], [283.0, lina], [286.0, t2 => camKeys(t2, [[286, dos], [INV.END, push(dos, .9)]])]]));
  fill('#e4e7ea');
  plazaSinHorizonteTP(t, { ren: 1, hour: 11, lit: 0, night: 0, items: put_ => {
    vecTP(put_, t, 'teo', { wide: win(t, 239.4, 246), mouthO: win(t, 249, 251) }, BX - 120, BZ, {}); vecTP(put_, t, 'valeria', { happy: win(t, 246, 249), wink: win(t, 247.6, 248.4) }, BX - 240, BZ + 20, {});
    const lf = { wide: win(t, 262.4, 266.6), happy: win(t, 266.6, 276) || t > 283 }; vecTP(put_, t, 'lina', lf, BX + 180, BZ - 40, { flip: true, after: () => { libretaCN(BX + 198, 26, BZ - 42); brilloCN(t, 'lina', lf, BX + 180, 0, BZ - 40, 270.6); } });
    vecTP(put_, t, 'ramiro', ramTP(t), BX + 320, BZ - 30, { flip: true, after: () => placaTP(BX + 315, 20, BZ - 31, 1) });
    nieblaDiaCN(put_, t, BZ, .75, { delante: .15 }); }, fx: () => {} });
  nieblaPantallaCN(t, .14, NIEBLA_DIA_CN); postFx(t, { tone: [246, 246, 248], vig: .42 });
  fadeTo('#000', 1 - seg(t, INV_T.BRASA, INV_T.BRASA + .6)); if (t > INV.END - .6) fadeTo('#000', seg(t, INV.END - .6, INV.END));
}
