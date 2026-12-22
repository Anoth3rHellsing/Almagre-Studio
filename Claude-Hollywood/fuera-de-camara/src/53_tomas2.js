/* =====================================================================
   FUERA DE CÁMARA · TOMAS 3, 4 y 5 · EL COMEDOR, EL ESTANQUE y LA PLAZA VACÍA
   ===================================================================== */
const POV3_FC = [0, 84, 200], BOLA3_FC = [96, -166, 520], POV4_FC = [-50, 84, 140], BOLA4_FC = [-176, -164, 452], POV5_FC = [-10, 78, 110], BOLA5_FC = [-132, -160, 470];
/* SKI, con la espada de saldo y los remiendos de «El hombre de la espada barata» */
const SKI_PAR_FC = { casco: false, espada: 'ganga', parches: ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI', 'hombroD'], hombroU: 1 };
const skiFC = (anim, i = 0, o = {}) => elencoCanvas('ski', { vista: 'tres4', anim, i, ...SKI_PAR_FC, ...o });
const skiCelFC = () => ELENCO.ski.cell ?? 2.6;
const skiPonFC = (g, t, x, z, anim, i, o = {}) => { POS.ski = POS.grimr = 1; return rigFC(put, g.S, t, skiFC(anim, i, o.f), x, z, { cell: skiCelFC(), pesos: g.pe, who: 'ski', ...o }); };
const cabraPonFC = (g, t, x, z, anim, i, o = {}) => rigFC(put, g.S, t, elencoCanvas('brusca', { anim, i, ...(o.f || {}) }), x, z, { cell: ELENCO.brusca.cell ?? 2.6, pesos: g.pe, anchoSombra: 60, ...o });
const TELEF_FC = conBordeFC(celFC(10, 5, (x, y) => (x < 3 || x > 6) ? (y > 0 ? PLOMO_FC[x < 5 ? 2 : 1] : PLOMO_FC[3]) : y < 2 ? PLOMO_FC[y ? 1 : 3] : null));
function fuera3FC(t, Q) { const L = []; if (t > Q.salen + 1 && t < Q.vuelven + .4) L.push({ id: 'rosa', f: {}, x: -404, y: 0, z: 640, flip: true }, { id: 'ramiroKF', f: { p: 'stand', coat: 1, hat: 1 }, x: 330, y: 0, z: 640 }, { id: 'paz', f: {}, x: 392, y: 0, z: 650, flip: true }); return L; }
function sceneToma3FC(t) {
  const Q = FCT3, S = SCOM_FC; BOC_FC = 't';
  const P = tomasFC(t, [[Q.A, 'gen'], [Q.laque - .15, 'dos'], [Q.cosas - .15, 'pipa'], [Q.puaj - .15, 'puaj'], [Q.claqueta, 'claq'], [Q.accion - .1, 'grita'], [Q.lata, 'pov'], [Q.voy + .6, 'pov'], [Q.corte, 'fin']]);
  const C = { gen: [[-120, 98, 470, 350, 116], [-116, 88, 470, 320, 108]], dos: [[0, 78, 474, 190, 88], [0, 78, 474, 176, 88]], pipa: [[-296, 60, 436, 134, 64]], puaj: [[-392, 60, 440, 140, 66]], claq: [[-420, 62, 440, 122, 70]], grita: [[-300, 60, 436, 106, 64]], fin: [[-296, 60, 436, 134, 64]] }[P.n], pov = P.n === 'pov';
  if (pov) camSet({ x: POV3_FC[0], y: -POV3_FC[1], z: POV3_FC[2] }); else planFC(t, P.a, Math.min(P.b, P.a + 6), C[0], C[1] || C[0]); sacudeFC(t, [[Q.telefono, .16, .5], [Q.telefono + .9, .16, .5]]);
  const pe = comedorPintaFC(put, t), g = bolsaFC(S, t, pe), fuera = pov && t > Q.salen + 1.5 && t < Q.vuelven;
  const an = (a, x0, b, x1, id, o) => { const v = andaFC(t, a, x0, b, x1); if (id === 'ramiro') g.ram(v.x, 440, { anda: v.anda, flip: v.flip, ...o }); else g.a(id, pasoFC(t), v.x, 440, { flip: v.flip, ...o }); };
  if (!fuera) { if (pov && t > Q.salen && t < Q.salen + 1.5) { an(Q.salen, -92, Q.salen + 1.1, -270, 'rosa'); an(Q.salen + .25, 92, Q.salen + 1.4, 260, 'ramiro'); } else if (pov && t > Q.vuelven && t < Q.vuelven + 1.4) { an(Q.vuelven, -250, Q.vuelven + 1.2, -92, 'rosa'); an(Q.vuelven + .1, 250, Q.vuelven + 1.35, 92, 'ramiro'); }
    else { const mirR = t > Q.muybonito && t < Q.muybonitoE || t > Q.dicho || (t > Q.estasi && t < Q.estasiE); g.a('rosa', { happy: mirR, blush: pov }, -86, 474, { y: 20, sombra: 0 }); g.ram(86, 474, { y: 20, p: 'sit', flip: true, sombra: 0, ojo: t > Q.accion && t < Q.diga ? 'w' : undefined }); } }
  for (const [x, f] of [[-32, 0], [30, 1]]) { g.obj(TAZA_FC, x, 48, 462, { flip: !!f, cell: 2.6 }); humoFC(put, t + f, x, -62, 461, { n: 4, sube: 34, tam: 1.7, a: .3, col: [250, 236, 220] }); }
  if (!pov) g.equipo(-206, 436, { mega: P.n !== 'gen', canuto: P.n === 'gen', pipa: { angry: P.n === 'fin', happy: P.n === 'pipa' }, claq: P.n === 'claq' ? (t > Q.claqueta + .5 ? 0 : 1) : 1 });
  const pr = { ...COMV_FC.tarde }, F = pov ? fuera3FC(t, Q) : []; bolaFC(put, BOLA3_FC, MIR_FC.b3, [...F.map(q => reflFC(S, pr, q.id, q.f, q.x, q.y, q.z, { flip: q.flip })), fuera ? null : reflFC(S, pr, 'rosa', {}, -86, 20, 474), fuera ? null : reflFC(S, pr, 'ramiroKF', { p: 'sit', coat: 1, hat: 1 }, 86, 20, 474), reflFC(S, pr, 'pipa', {}, -30, 0, 190), reflFC(S, pr, 'tito', { scarf: true }, 14, 0, 190)], { R: 17, cuelga: 90, destello: .2 });
  OFF_FC = pov ? { pipa: -2, tito: -2, bruno: -2, ...(t > Q.salen ? t < Q.vuelven ? { rosa: -1, ramiro: 1 } : {} : {}) } : {};
  finFC(t, { flor: .5, foco: pov ? 0 : [.16, .95], lata: pov ? { n: 'TOMA 3', k: 1 } : null }); if (pov) for (const a of [Q.telefono, Q.telefono + .9]) onomFC(t, a, '¡RIIING!', -410, -60, 130, '#ff9ab0', { rot: -.1, dur: .7 }); quietoFC();
}
/* ----- toma 4 ----- */
const caeFC = (t, a, h = 520) => { const u = t - a; return u < 0 ? h : Math.max(0, h - 620 * u * u * 2.4); };
/* los tres del éter: SKI en el hielo, el cofre y la cabra. M: { c1, c2, c3, llega } */
function fuera4FC(t, M) { const L = []; if (t > M.c1 - .5) L.push({ id: 'ski', x: 436, y: caeFC(t, M.c1 - .45), z: 520 }); if (t > M.c2 - .5) L.push({ id: 'pliego', x: 372, y: caeFC(t, M.c2 - .45), z: 540 }); if (t > M.c3 - .5) L.push({ id: 'brusca', x: 506, y: caeFC(t, M.c3 - .45), z: 545 }); return L; }
function sceneToma4FC(t) {
  const Q = FCT4, S = SEST_FC; BOC_FC = 't';
  const P = tomasFC(t, [[Q.A, 'gen'], [Q.piensa - .15, 'pipa'], [Q.nota, 'cara'], [Q.selenota - .15, 'dos'], [Q.enque - .5, 'pov'], [Q.corte, 'fin']]), pov = P.n === 'pov';
  const C = { gen: [[-60, 120, 440, 380, 130], [-80, 104, 440, 330, 120]], pipa: [[-246, 60, 424, 136, 64]], cara: [[-20, 66, 424, 116, 72], [-20, 66, 424, 100, 72]], dos: [[-290, 62, 424, 170, 70]], fin: [[-230, 60, 424, 150, 64]] }[P.n];
  if (pov) camSet({ x: POV4_FC[0], y: -POV4_FC[1], z: POV4_FC[2] }); else planFC(t, P.a, Math.min(P.b, P.a + 6), C[0], C[1] || C[0]); sacudeFC(t, [[Q.plof1, .7, .5], [Q.plof2, .5, .5], [Q.plof3, .9, .6]]);
  const pe = estanquePintaFC(put, t, { base: 'tarde' }), g = bolsaFC(S, t, pe); let no = false, x = -20, o = { p: 'sit', y: 32, sombra: 0 };
  if (pov && t > Q.va) { const v = andaFC(t, Q.va, -20, Q.va + 1.2, 200); x = v.x; o = { anda: true, y: Math.max(0, 32 - v.k * 160) }; no = v.k >= 1; } if (pov && t > Q.vuelve) { const v = andaFC(t, Q.vuelve, 200, Q.vuelve + 1.3, -20); no = false; x = v.x; o = v.anda ? { anda: true, flip: true } : { p: 'sit', y: 32, sombra: 0 }; } if (!no) g.ram(x, 424, o);
  let mic = true; if (pov && t > Q.cabra - .3 && t < Q.vuelve + 2) { const u = t - Q.cabra + .3, vx = 260 - u * 74, i = Math.floor(u / .13) % 8; if (vx > -330) { cabraPonFC(g, t, vx, 380, 'andar', i, { flip: true, luego: r => { if (t > Q.noconsta) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let k = 0; k < 9; k++) { ctx.fillStyle = cssc(k % 2 ? ROJO_FC[2] : [190, 190, 206]); ctx.fillRect(Math.round(r.fx - (30 + k % 3) * r.cell), Math.round(r.fy - (34 - k) * r.cell), r.cell * 3, r.cell); } ctx.restore(); } } }); } }
  if (!pov) g.equipo(-140, 424, { mega: P.n !== 'gen', canuto: P.n === 'gen', pipa: { sad: P.n === 'fin' }, claq: 1 });
  const M = { c1: Q.plof1, c2: Q.plof2, c3: Q.plof3 }, F = pov ? fuera4FC(t, M).filter(q => q.id !== 'brusca' || t < Q.cabra) : [], pr = { ...ESTV_FC.tarde }; bolaFC(put, BOLA4_FC, MIR_FC.b4, [...F.map(q => q.id === 'ski' ? reflFC(S, pr, null, null, q.x, q.y, q.z, { c: skiFC('reposo', 0), cell: skiCelFC() }) : reflFC(S, pr, q.id, {}, q.x, q.y, q.z)), no ? reflFC(S, pr, 'ramiroKF', { p: 'stand', coat: 1, hat: 1 }, 330, 0, 500) : reflFC(S, pr, 'ramiroKF', { p: 'sit', coat: 1, hat: 1 }, x, 32, 424), reflFC(S, pr, 'pipa', {}, -80, 0, 130), reflFC(S, pr, 'tito', { scarf: true }, -30, 0, 130)], { R: 18, cuelga: 60, destello: .2 });
  OFF_FC = pov ? { pipa: -2, tito: -2, bruno: -2, severino: -2, ski: 1, grimr: 1 } : {};
  finFC(t, { flor: .5, foco: pov ? 0 : [.16, .95], lata: pov ? { n: 'TOMA 4', k: 1 } : null }); if (pov) { onomFC(t, Q.plof1, '¡PLOF!', 430, -120, 140, '#a8e0ff', { rot: .1, dur: .7 }); onomFC(t, Q.plof2, '¡PLOF!', 400, 10, 110, '#a8e0ff', { rot: -.1, dur: .7 }); onomFC(t, Q.plof3, '¡PLOOOF!', 380, 120, 170, '#a8e0ff', { rot: .06, dur: 1 }); } quietoFC();
}
/* ----- toma 5: nadie ----- */
const PUEBLO_FC = ['teo', 'valeria', 'fermin', 'lina', 'mateo', 'paz', 'prospero', 'clemencia', 'severino', 'bruno', 'hortensia', 'copia', 'beige', 'lola', 'secamanos', 'candela', 'lucia', 'anselmo'];
function sceneToma5FC(t) {
  const Q = FCT5, S = SPLA_FC; BOC_FC = 't'; const P = tomasFC(t, [[Q.A, 'gen'], [Q.accion - .15, 'grita'], [Q.lata, 'pov'], [Q.corte, 'tres'], [Q.poco - .3, 'ram'], [Q.suelta, 'mega'], [Q.sevan, 'lejos'], [Q.ida - .2, 'paz'], [Q.sillas - .2, 'corren']]), pov = P.n === 'pov';
  const C = { gen: [[-90, 104, 440, 360, 118], [-100, 94, 440, 330, 110]], grita: [[-196, 60, 420, 128, 64]], tres: [[-130, 66, 410, 220, 78], [-130, 64, 410, 190, 74]], ram: [[-20, 58, 410, 124, 64], [-20, 58, 410, 108, 64]], mega: [[-176, 44, 410, 124, 60]], lejos: [[-100, 120, 440, 400, 128], [-90, 126, 440, 430, 132]], paz: [[36, 70, 540, 160, 84]], corren: [[0, 104, 440, 390, 124]] }[P.n];
  if (pov) camSet({ x: POV5_FC[0], y: -POV5_FC[1], z: POV5_FC[2] }); else planFC(t, P.a, Math.min(P.b, P.a + 6), C[0], C[1] || C[0]); const pe = plazaPintaFC(put, t, { base: 'noche', luna: [-560, -330, 44] }), g = bolsaFC(S, t, pe);
  mesaLargaFC(put, S, t, -360, 360, 470, { pesos: pe }); if (P.n !== 'corren') for (let i = 0; i < 11; i++) if (i !== 5) { g.obj(sillaFC(i), -330 + i * 66, 0, 548); }
  const van = t > Q.sevan; if (!van) g.ram(pov ? 0 : -20, pov ? 420 : 410, { flip: t > Q.corte, ojo: undefined });
  else if (P.n === 'lejos' || P.n === 'paz') g.ram(-20, 410, { flip: P.n === 'lejos', ojo: 'o' });
  if (!pov && P.n !== 'corren' && P.n !== 'paz') { const v = andaFC(t, Q.sevan + .3, 0, Q.sevan + 4.4, -330), m = t > Q.suelta + .4; if (P.n === 'lejos') { g.a('tito', { sad: true, scarf: true, ...pasoFC(t, .22) }, -118 + v.x, 412, { flip: true, luego: r => enManoFC(r, S.luzEn(-118 + v.x, -30, 410, pe), true, LATAGAL_FC, 14, 8, { cell: .9 }) }); g.pipa(-184 + v.x, 408, { flip: true, f: { sad: true, ...pasoFC(t, .22) } }); } else { g.camara(-86, 418); g.a('tito', { scarf: true, sad: t > Q.corte }, -136, 416, {}); g.pipa(-196, 410, { mega: !m, f: { sad: t > Q.corte, ...(P.n === 'gen' ? { happy: false } : {}) } }); } if (m) { const u = clamp((t - Q.suelta - .4) / .4); g.obj(MEGAF_FC, -166, lerp(20, 0, u * u), 404, { cell: 2.2, rot: u * .5, sombra: 16 }); } }
  if (P.n === 'paz') { const s = sm(P.u / .4); g.a('paz', { happy: t > Q.sillas }, 52, 530, { y: 44 * s - 14 }); }
  if (P.n === 'corren') PUEBLO_FC.forEach((id, i) => { const l = i % 2 ? 1 : -1, x1 = -380 + i * 45, a = Q.sillas - .1 + (i % 5) * .16, v = andaFC(t, a, l * 640, a + 1.7, x1); if (t < a) return; const z = i % 3 ? 520 + (i % 4) * 14 : 400 + (i % 4) * 8; g.a(id, v.anda ? pasoFC(t, .08) : {}, v.x, z, { flip: v.flip, y: v.anda ? botesFC(t + i, .17, 9) : 0, luego: r => { if (v.anda) enManoFC(r, S.luzEn(v.x, -80, z, pe), v.flip, sillaFC(i), 2, 26, { cell: .8, rot: .2 }); } }); });
  const pr = { ...PLAV_FC.noche }; bolaFC(put, BOLA5_FC, MIR_FC.b5, [reflFC(S, pr, 'ramiroKF', { p: 'stand', coat: 1, hat: 1 }, 0, 0, 420), reflFC(S, pr, 'pipa', {}, -40, 0, 120, { k: 1.2 }), reflFC(S, pr, 'tito', { scarf: true }, 0, 0, 120, { k: 1.2 })], { R: 17, cuelga: 200, destello: .3 });
  OFF_FC = pov ? { pipa: -2 } : {}; finFC(t, { flor: .7, foco: pov ? 0 : [.16, .95], lata: pov ? { n: 'TOMA 5', k: 1 } : null });
}
LOAD_FC.push(['Colgando más bolas…', () => { const n = 192, E = (S, v, B, C, o = {}) => S ? espejoFC(S, v, B, [C[0], -C[1], C[2]], { n, ...o }) : null; MIR_FC.b3 = E(SCOM_FC, 'tarde', BOLA3_FC, POV3_FC); MIR_FC.b4 = E(SEST_FC, 'tarde', BOLA4_FC, POV4_FC, { cielo: (x, y) => mixc([255, 170, 120], [90, 90, 160], clamp(-y * 1.4)) }); MIR_FC.b5 = E(SPLA_FC, 'noche', BOLA5_FC, POV5_FC, { cielo: () => [24, 32, 84] }); }]);
