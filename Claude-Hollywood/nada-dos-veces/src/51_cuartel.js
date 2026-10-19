/* =====================================================================
   SOLO SE NADA DOS VECES · EL CUARTEL DE A.G.U.A.: el ascensor atascado, los niveles de agua, la ficha del Barón,
   Beige en la playa y el laboratorio (el flotador y la Nube de bolsillo)
   ===================================================================== */
const Q = { A: 46.0, STUCK: 48.4, DROP: [49.9, 50.3], OUT: [50.8, 52.4], LVL: 58.0, BARON: 65.6, BEIGE: 85.0, LAB: 88.0, POP: [92.6, 93.2], HOP: [98.4, 98.9], TAP: 99.3, RAIN: [99.4, 103.6], DOWN: [104.0, 104.5], END: 109.5 };
const ROSA_Q = { x: -150, z: 760 }, TET_Q = { x: 470, z: 744 }, LAB_Q = { x: 320, z: 612 };
/* ---------- las pantallas nuevas (funciones que pinta cuScreen) ---------- */
function scrNiveles(t) { return (g, w, h) => {
  g.textAlign = 'left'; g.fillStyle = 'rgb(255,110,90)'; g.font = '700 16px "Space Mono", monospace'; g.fillText('NIVEL DE AGUA · ALMAGRE', 20, 18);
  const rows = [['FUENTE DE LA PLAZA', 0], ['ESTANQUE DEL PARQUE', .64 - (t - Q.LVL) * .004], ['RESERVA DEL INVERNADERO', .4], ['PLAYA (MAREA)', .82]];
  rows.forEach(([s, v], i) => { const y = 44 + i * 34, k = clamp((t - Q.LVL - i * .3) / .6); g.fillStyle = 'rgb(170,230,220)'; g.font = '700 12px "Space Mono", monospace'; g.fillText(s, 20, y + 10);
    g.strokeStyle = 'rgba(120,230,210,.6)'; g.lineWidth = 1.5; g.strokeRect(220, y, 230, 16); g.fillStyle = v < .1 ? 'rgb(255,90,70)' : v < .5 ? 'rgb(255,200,80)' : 'rgb(80,200,240)'; g.fillRect(222, y + 2, Math.max(0, 226 * v * k), 12);
    g.fillStyle = '#fff'; g.fillText(Math.round(v * 100 * k) + ' %' + (i === 1 ? ' ▼' : ''), 400, y + 12); });
  if (Math.floor(t * 2) % 2) { g.fillStyle = 'rgb(255,90,70)'; g.font = '700 14px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('¡ALERTA DE SEQUÍA!', w / 2, h - 10); }
}; }
function scrBaron(t) { return (g, w, h) => {
  const c = elencoCanvas('secamanos', { angry: true }), s = 4.4; g.imageSmoothingEnabled = false; g.drawImage(c, 30, 14, c.width * s, c.height * s);
  g.textAlign = 'left'; g.fillStyle = 'rgb(255,110,90)'; g.font = '700 26px "Bebas Neue", sans-serif'; g.fillText('SOSPECHOSO: BARÓN SECAMANOS', 168, 30);
  g.fillStyle = 'rgb(170,230,220)'; g.font = '700 12px "Space Mono", monospace';
  ['Secamanos eléctrico de pared', 'Baño de la planta 40, Sinergia S.A.', '27 años de servicio', 'Usuarios satisfechos: 0', 'Peligrosidad: AIRE CALIENTE'].forEach((s_, i) => { if (t > Q.BARON + .3 + i * .35) g.fillText(s_, 168, 58 + i * 21); });
}; }
function scrBeige(t) { return (g, w, h) => {
  const sk = g.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, 'rgb(120,190,240)'); sk.addColorStop(.55, 'rgb(200,230,250)'); sk.addColorStop(.56, 'rgb(70,160,200)'); sk.addColorStop(.7, 'rgb(240,214,166)'); sk.addColorStop(1, 'rgb(230,200,150)'); g.fillStyle = sk; g.fillRect(0, 0, w, h);
  const b = elencoCanvas('beige', { party: true, laugh: Math.floor(t * 2) % 2 === 0 }), s = 3.6; g.imageSmoothingEnabled = false; g.drawImage(b, 270, h - 12 - b.height * s, b.width * s, b.height * s);
  g.fillStyle = 'rgb(236,92,124)'; g.fillRect(120, h - 76, 120, 50); g.fillStyle = '#fff'; g.font = '16px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('HELADOS BEIGE', 180, h - 50);
  g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, 0, w, 24); g.fillStyle = 'rgb(255,220,120)'; g.font = '700 13px "Space Mono", monospace'; g.textAlign = 'left'; g.fillText('PLAYA DE ALMAGRE · AHORA · CÁMARA 3', 10, 16);
}; }
function screenQ(t) { return t < Q.LVL ? 'logo' : t < Q.BARON ? scrNiveles(t) : t < Q.BEIGE ? scrBaron(t) : t < Q.LAB ? scrBeige(t) : 'logo'; }
/* ---------- Ramiro ---------- */
function ramiroQ(t) {
  const base = { spy: true, feet: true };
  if (t < Q.DROP[1]) { const y = t < Q.STUCK ? lerp(300, 110, eio(seg(t, Q.A, Q.STUCK))) : t < Q.DROP[0] ? 110 + Math.sin((t - Q.STUCK) * 30) * Math.exp(-(t - Q.STUCK) * 4) * 4 : lerp(110, 0, Math.pow(seg(t, Q.DROP[0], Q.DROP[1]), 2));
    return { x: CU.TUBE.x, y, z: CU.TUBE.z, f: { ...base, wide: t > Q.DROP[0] || win(t, Q.STUCK, Q.STUCK + .6), quack: win(t, 49.2, 49.6), blink: win(t, 48.9, 49.1) }, inTube: true }; }
  if (t < Q.OUT[0]) return { x: CU.TUBE.x, y: 0, z: CU.TUBE.z, f: { ...base, wide: true }, flat: true };
  if (t < Q.OUT[1]) { const u = seg(t, Q.OUT[0], Q.OUT[1]); return { x: lerp(CU.TUBE.x, -330, u), y: 0, z: lerp(CU.TUBE.z, 660, u), f: { ...base, ...waddle(t) } }; }
  if (t < Q.LAB) return { x: -330, y: 0, z: 660, f: { ...base, shades: win(t, 74.6, 83.8), blink: blinkAt(t, 1), angry: win(t, 83.8, 86.4) } };
  if (t < Q.HOP[0]) { const u = seg(t, Q.LAB, Q.LAB + 1.2); return { x: lerp(-330, LAB_Q.x, u), y: 0, z: lerp(660, LAB_Q.z, u), f: { ...base, ...(u > 0 && u < 1 ? waddle(t) : { blink: blinkAt(t, 1) }) } }; }
  if (t < Q.HOP[1]) { const u = seg(t, Q.HOP[0], Q.HOP[1]); return { x: lerp(LAB_Q.x, 312, u), y: lerp(0, 42, u) + hop(u, 30), z: lerp(LAB_Q.z, 690, u), f: { ...base, step: 1 } }; }
  if (t < Q.DOWN[0]) return { x: 312, y: 42, z: 690, f: { ...base, chop: win(t, Q.TAP - .2, Q.TAP + .2), quack: win(t, 100.6, 101.2) || win(t, 103.0, 103.4), blink: win(t, Q.RAIN[0] + .3, Q.RAIN[1] - .3) } };
  if (t < Q.DOWN[1]) { const u = seg(t, Q.DOWN[0], Q.DOWN[1]); return { x: 312, y: lerp(42, 0, u) + hop(u, 20), z: lerp(690, LAB_Q.z, u), f: { ...base } }; }
  return { ...LAB_Q, y: 0, f: { ...base, shades: t > 106.4, blink: blinkAt(t, 1) } };
}
function camQ(t) {
  const two = fr(-240, 700, 2.0, -60, 30), rosa = fr(ROSA_Q.x, ROSA_Q.z, 2.6, -48, 30, -40), duck = fr(-330, 660, 3.0, -22, 20, 10), scr = fr(-20, CU.ZB, 1.5, -200, -10), lab = fr(400, 680, 2.2, -36, 30), labW = fr(250, 660, 1.25, -130, 0), table = fr(330, 690, 3.0, -80, 40, -10);
  if (t < Q.DROP[1] + .3) return camKeys(t, [[Q.A, fr(CU.TUBE.x, CU.TUBE.z, 1.5, -150, 0, 120)], [Q.STUCK, fr(CU.TUBE.x, CU.TUBE.z, 1.9, -150, 0, 120)], [Q.DROP[0], fr(CU.TUBE.x, CU.TUBE.z, 2.1, -130, 0, 130)], [Q.DROP[1] + .3, fr(CU.TUBE.x, CU.TUBE.z, 2.1, -40, 30, 140)]]);
  if (t < 53.8) return camKeys(t, [[Q.DROP[1] + .3, { x: -200, y: -150, zoom: 1.0, ty: 20 }], [53.8, two]]);
  if (t < 56.0) return duck;
  if (t < Q.LVL) return rosa;
  if (t < 74.6) return camKeys(t, [[Q.LVL, scr], [74.6, push(scr, 1.08)]]);
  if (t < 77.0) return push(duck, 1.1);
  if (t < 81.1) return rosa;
  if (t < 83.8) return push(rosa, 1.1);
  if (t < Q.BEIGE) return push(duck, 1.15);
  if (t < 86.4) return scr;
  if (t < Q.LAB) return push(duck, 1.2);
  if (t < 94.2) return lab;
  if (t < 98.4) return camKeys(t, [[94.2, lab], [98.4, push(lab, 1.12)]]);
  if (t < Q.DOWN[0]) return table;
  if (t < 106.0) return fr(TET_Q.x, TET_Q.z, 2.6, -40, 30, -20);
  return camKeys(t, [[106.0, labW], [Q.END, push(labW, 1.1)]]);
}
function sceneCuartelQ(t) {
  SOL.on = 0; camSet(camQ(t)); fill('#0c1414');
  const R = ramiroQ(t), rosaF = { blink: blinkAt(t, 4), happy: win(t, 56.0, 58.0), wide: win(t, 83.8, 86.2) }, tetF = { blink: blinkAt(t, 6), wide: win(t, Q.RAIN[0], 101.6), happy: win(t, 104.2, Q.END) };
  drawCuartel(t, { screen: screenQ, lab: { noJar: true },
    items: put_ => {
      put_(ROSA_Q.z, () => { pxShadow('rosa', ROSA_Q.x, ROSA_Q.z, 0); pxDraw('rosa', rosaF, ROSA_Q.x, 0, ROSA_Q.z, { flip: true }); posMark('rosa', ROSA_Q.x, 0, ROSA_Q.z, 96); });
      put_(TET_Q.z, () => { pxShadow('tetera', TET_Q.x, TET_Q.z, 0); pxDraw('tetera', tetF, TET_Q.x, 0, TET_Q.z, { flip: true }); posMark('tetera', TET_Q.x, 0, TET_Q.z, 67); });
      /* los artilugios nuevos sobre la mesa */
      put_(CU.LAB.z1 - 1, () => { cloudJar(t, 300, CU.LAB.top, 680, { empty: t > Q.TAP, label: 'MUESTRA' }); flotador(440, CU.LAB.top, 680, seg(t, Q.POP[0], Q.POP[1]), { k: .9 }); cloudJar(t, 360, CU.LAB.top, 700, { label: 'NUBE · 1 CARGA' }); });
      put_(R.z - .5, () => { if (!R.inTube) pxShadow('ramiro', R.x, R.z, R.y, { w: 12 });
        if (R.flat) { const c = pxCell('ramiro', R.z), [fx, fy] = pxFoot(R.x, 0, R.z); pxBlit(elencoCanvas('ramiro', R.f), fx, fy, c, { sq: .5 }); }
        else pxDraw('ramiro', R.f, R.x, R.y, R.z, { flip: R.flip });
        posMark('ramiro', R.x, R.y, R.z, 40); });
    },
    fx: t2 => {
      if (win(t2, Q.RAIN[0], Q.RAIN[1])) { const k = Math.min(1, (t2 - Q.RAIN[0]) / .3) * Math.min(1, (Q.RAIN[1] - t2) / .4); pocketCloud(t2, 312, 42 + 72, 690, 16, { rain: k, rainLen: 50, a: k }); }
      if (win(t2, Q.POP[0], Q.POP[0] + .4)) { const p = toPx(PJ(440, CU.LAB.top - 20, 680)); pxBurst(p[0], p[1], Math.max(2, Math.round(3 * PS(680) * U)), t2 - Q.POP[0], 10, 9, [[250, 206, 60], [255, 255, 255]], 10, 10, .4); }
    } });
  grade([214, 236, 236]); postFx(t, { tone: [224, 246, 240], vig: .66 });
  bigWord('¡CLONC!', t, Q.STUCK, Q.STUCK + .8, '#f3ead6', { y: .26, size: 74, dx: .12 });
  bigWord('¡PLOF!', t, Q.DROP[1], Q.DROP[1] + .9, '#f3ead6', { y: .3, size: 70, dx: .1 });
  bigWord('¡POP!', t, Q.POP[0] + .1, Q.POP[0] + .9, '#ffd84a', { y: .28, size: 70, dx: -.1 });
}
