/* =====================================================================
   ¡PROTESTO! · LO COMÚN A LAS ESCENAS: quién está dónde en la sala, cómo se dibuja cada uno y los planos fijos del género
   (defensa, acusación, estrado del testigo, jueza, galería). Las escenas solo dicen qué cara pone cada uno.
   ===================================================================== */
/* ---------- los planos fijos de la sala ---------- */
const CAMS_PR = {
  general: () => cEnc(0, 1240, 1.0, -170, -40, -620, -200),
  generalBaja: () => cEnc(0, 1240, 1.08, -140, -10, -380, -150),
  jueza: (k = .78) => cuTP('fiel', SP.FIEL.x, SP.FIEL.z, k, { y: SP.FIEL.y, d: 420 }),
  juezaCU: () => cuTP('fiel', SP.FIEL.x, SP.FIEL.z, 1.15, { y: SP.FIEL.y + 20, d: 300, sy: 30 }),
  fiscal: (k = .8) => cuTP('trizas', SP.TRI.x, SP.TRI.z, k, { d: 290, dx: -30 }),
  fiscalCU: () => cuTP('trizas', SP.TRI.x, SP.TRI.z, 1.15, { d: 230, dx: -10, sy: 90 }),
  defensa: () => cEnc(-490, 648, 2.3, -60, 80, 320, -110),
  teo: () => cuTP('teo', SP.TEO.x, SP.TEO.z, .82, { d: 270, dx: 20 }),
  valeria: () => cuTP('valeria', SP.VAL.x, SP.VAL.z, .82, { d: 270, dx: -10 }),
  testigo: (id = 'botones', k = .8) => cuTP(id, SP.TESTIGO.x, SP.TESTIGO.z, k, { y: SP.TESTIGO_Y[id] ?? 24, d: 330, cy: 20 }),
  severino: () => cuTP('severino', SP.SEV.x, SP.SEV.z, .85, { d: 330 }),
  caudal: () => cuTP('caudal', SP.CAUDAL.x, SP.CAUDAL.z, .75, { d: 240, dx: -20 }),
  centro: (k = .8) => cuTP('ramiro', SP.CENTRO.x, SP.CENTRO.z, k, { d: 300 }),
  galeria: () => cEnc(0, 860, 1.25, -90, 30, 60, -150),
  ramiroGal: (k = .85) => cuTP('ramiro', -150, 662, k, { y: 42, d: 240 }),
};
/* ---------- quién se sienta dónde en la galería (lado de la galería: x, z de la fila, y de pie sobre el suelo) ---------- */
const GAL_PR = { ramiro: [-150, 660], lina: [-300, 660], tetera: [-470, 660], prospero: [300, 660], clemencia: [430, 660], hortensia: [-420, 810], lola: [-260, 810], fermin: [200, 810],
  beige: [-520, 960], duplex: [-330, 960], secamanos: [380, 960], tempano: [540, 960], tarifa: [180, 960], pipa: [-200, 1110], tito: [-90, 1110], evaristo: [300, 1110], rosaura: [430, 1110], pituca: [540, 1110] };
/* ---------- dibujar a cada uno en su sitio ---------- */
function fielDibPR(put_, t, f = {}) { const F = SP.FIEL, tb = fielTiemblaPR(t); vecTP(put_, t, 'fiel', { fiel: fielPR(t), ...(tb ? { tiembla: tb } : {}), ...f }, F.x, F.z, { y: F.y, shadow: false }); }
function trizasDibPR(put_, t, f = {}, at) { const P = at || SP.TRI, enT = !at || (Math.abs(P.x - SP.TRI.x) < 2 && Math.abs(P.z - SP.TRI.z) < 2); vecTP(put_, t, 'trizas', { ...f }, P.x, P.z, { flip: true, y: enT ? SP.TARIMA : 0 }); }
function severinoDibPR(put_, t, f = {}) { vecTP(put_, t, 'severino', { ...f }, SP.SEV.x, SP.SEV.z, { flip: true }); }
function caudalDibPR(put_, t, f = {}) { vecTP(put_, t, 'caudal', { spin: Math.floor(t * .5), ...f }, SP.CAUDAL.x, SP.CAUDAL.z, { flip: true }); }
function defensaDibPR(put_, t, fT = {}, fV = {}, o = {}) { if (o.teo !== false) vecTP(put_, t, 'teo', { ...fT }, (o.teoAt || SP.TEO).x, (o.teoAt || SP.TEO).z, { flip: false, y: SP.TARIMA + (o.teoY ?? 0) }); if (o.val !== false) vecTP(put_, t, 'valeria', { ...fV }, (o.valAt || SP.VAL).x, (o.valAt || SP.VAL).z, { flip: false, y: SP.TARIMA + (o.valY ?? 0) }); }
/* el público en la galería (de cara, en el contraplano): sentados detrás de su banco; f[id] = cara; o.fuera = ids que no están */
function publicoGalPR(put_, t, f = {}, o = {}) { for (const id in GAL_PR) { if ((o.fuera || []).includes(id)) continue; const [x, z] = (o.pos && o.pos[id]) || GAL_PR[id], de_pie = (o.de_pie || []).includes(id), F = { ...(f[id] || {}) };
    if (id === 'ramiro') { const yR = de_pie ? 0 : 42; vecTP(put_, t, 'ramiro', ramTP(t, F), x, z + 2, { y: yR, flip: o.flipR, after: () => placaTP(x + 4, 20 + yR, z + 1, 1) }); continue; }
    if (id === 'secamanos') { put_(z + 2, () => baronDraw(t, x, 100, z + 2, { blink: blinkAt(t, 31), talk: hablaTP('secamanos', t), ...F }, {})); continue; }
    vecTP(put_, t, id, { ...(id === 'botones' ? { disp: 'PB' } : {}), ...F }, x, z + 2, { flip: x > 0, y: de_pie ? 0 : 42, ...(id === 'evaristo' || id === 'rosaura' || id === 'pituca' ? { a: .85, shadow: false } : {}) }); } }
/* la aguja del fiel en grande, en un recuadro (para cuando la jueza queda lejos): una esfera de báscula en la esquina */
function fielInsertoPR(t, a = 1, o = {}) { if (a < .01) return; const k = insK(), R = (o.r ?? 70) * k, cx = o.x ?? W - R - 40 * k, cy = o.y ?? R + 40 * k, v = fielPR(t) + (fielTiemblaPR(t) ? Math.sin(t * 40) * .03 : 0), ang = v * 62 * PI / 180;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(214,170,76)'; ctx.beginPath(); ctx.arc(cx, cy, R * 1.1, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(246,238,214)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(40,30,28)'; ctx.font = `700 ${R * .2}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ACUSACIÓN', cx - R * .52, cy + R * .52); ctx.fillText('DEFENSA', cx + R * .52, cy + R * .52);
  for (let d = -60; d <= 60; d += 10) { const r = d * PI / 180, l = d % 30 ? .1 : .18; ctx.strokeStyle = 'rgb(40,30,28)'; ctx.lineWidth = d % 30 ? 1.5 * k : 3 * k; ctx.beginPath(); ctx.moveTo(cx + Math.sin(r) * R * .86, cy - Math.cos(r) * R * .86); ctx.lineTo(cx + Math.sin(r) * R * (.86 - l), cy - Math.cos(r) * R * (.86 - l)); ctx.stroke(); }
  ctx.strokeStyle = 'rgb(200,40,44)'; ctx.lineWidth = 4 * k; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, cy + R * .1); ctx.lineTo(cx + Math.sin(ang) * R * .82, cy + R * .1 - Math.cos(ang) * R * .82); ctx.stroke(); ctx.lineCap = 'butt';
  ctx.fillStyle = 'rgb(40,30,28)'; ctx.beginPath(); ctx.arc(cx, cy + R * .1, 5 * k, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
/* el testigo en su estrado (cada uno a su altura: Lina, sobre un cajón) */
function testigoDibPR(put_, t, id, f = {}) { const y = SP.TESTIGO_Y[id] ?? 24, T = SP.TESTIGO; if (id === 'lina') put_(T.z + 12, () => box3({ x0: T.x - 22, x1: T.x + 22, y0: -48, y1: 0, z0: T.z - 16, z1: T.z + 18 }, { front: [176, 136, 88], top: [196, 156, 104] }));
  vecTP(put_, t, id, { ...f }, T.x, T.z, { y }); }
