/* =====================================================================
   ARCHIVOS DE A.G.U.A. · MÁS JEFES (dos de la historia y tres secretos del modo libre)
     · DOÑA REGADERA (005, la Reserva)         la regadera de Hortensia: con la ola de calor, riega hasta ahogar
     · DOÑA TRAGEDIA (007, el Teatro Principal) la máscara triste del telón: llora a mares; cuando ríe, es Comedia (ahí)
     · LA BAÑERA DE PATAS (secreta, el sótano de la Mansión Ulloa)   cien años sin que nadie la vacíe
     · LA LAVADORA DEL MEDIALUNA (secreta, la azotea del hotel)      centrifuga, tira calcetines y hace espuma
     · LA OLLA EXPRÉS (secreta, la cocina de Brasa y Bruma)          silba, tira la tapa como un bumerán y escupe sopa
   Todos se escriben con el mismo juego de golpes (MOV: chorro, arcos, ola, embestida, giro, géiseres, remolino, bumerán,
   telón, llamada): cada jefe dice cuáles usa en cada fase, cuánto tarda en avisar y en qué estado se queda flojo (ahí).
   Como los de 35_jefes.js: avisan en el suelo (G.peligros, que lee el bot), acorazados salvo en su momento flojo, fase 2 a media vida.
   ===================================================================== */
/* ---------- el juego de golpes ----------
   cada golpe: av (lo que avisa, en s; en fase 2 un 25 % menos), dur (lo que dura), ini(g, R, Z) al empezar el aviso,
   aviso(g, R, Z, u) cada paso del aviso, run(g, dt, R, Z, u) cada paso del golpe, dibuja(g) el efecto, y despues: el estado
   flojo al acabar (o nada: vuelve a acechar) */
const MOV = {
  /* un chorro recto hacia donde mira (eje x) o hacia el fondo/delante (eje z), a ras de suelo: se esquiva de lado o saltando */
  chorro: (o = {}) => ({ av: o.av ?? .9, dur: o.dur ?? .9, despues: o.despues,
    ini: (g, R) => { g.eje = o.eje || 'x'; g.dir = g.eje === 'x' ? Math.sign(R.x - g.x) || 1 : Math.sign(R.z - g.z) || 1; g.lx = g.x; g.lz = g.eje === 'x' ? R.z : g.z; g.hitR = false; if (g.eje === 'x') { g.lz = g.z = clamp(R.z, ZN().z0, ZN().z1); g.face = g.dir; } },
    zona: (g, L) => g.eje === 'x' ? { t: 'rect', x0: Math.min(g.lx, g.lx + g.dir * L), x1: Math.max(g.lx, g.lx + g.dir * L), z0: g.lz - 32, z1: g.lz + 32 } : { t: 'rect', x0: g.lx - 40, x1: g.lx + 40, z0: Math.min(g.lz, g.lz + g.dir * L), z1: Math.max(g.lz, g.lz + g.dir * L) },
    aviso(g) { peligro(this.zona(g, o.len ?? 700)); },
    run(g, dt, R, Z, u) { const P = this.zona(g, (o.len ?? 700) * clamp(u * 6)); peligro(P);
      if (!g.hitR && R.alive && R.x > P.x0 - 10 && R.x < P.x1 + 10 && R.z > P.z0 && R.z < P.z1 && R.y < 50 && ramRecibe(R, o.dmg ?? 12, g.eje === 'x' ? g.dir : Math.sign(R.x - g.x) || 1, { down: !o.alDar })) { g.hitR = true; if (o.alDar) o.alDar(R); else fxOno('¡CHOF!', R.x, 60, R.z, '#bfe8ff'); } },
    dibuja(g, u) { const L = (o.len ?? 700) * clamp(u * 6), y = o.y ?? 50, a = devAt(g.lx, y, g.lz), b = g.eje === 'x' ? devAt(g.lx + g.dir * L, y * .3, g.lz) : devAt(g.lx, y * .3, g.lz + g.dir * L), s = PS(g.lz) * U;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; ctx.strokeStyle = o.col || 'rgba(90,160,220,.9)'; ctx.lineWidth = 18 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      ctx.strokeStyle = 'rgba(230,246,255,.9)'; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1] - 3 * s); ctx.lineTo(b[0], b[1] - 3 * s); ctx.stroke(); ctx.restore(); T0(); } }),
  /* bolas en arco que caen alrededor de Ramiro (agua, tazas, calcetines, sopa, lágrimas) */
  arcos: (o = {}) => ({ av: o.av ?? .6, dur: o.dur ?? 1, despues: o.despues,
    run(g, dt, R, Z, u) { if (g.lanzado) return; g.lanzado = true; const n = g.fase === 2 ? (o.n2 ?? (o.n ?? 3) + 2) : (o.n ?? 3); if (o.sfx) o.sfx(); else sfxPtui();
      for (let i = 0; i < n; i++) arcoLanza({ x0: g.x, y0: o.y0 ?? 80, z0: g.z, x1: clamp(R.x + (i - (n - 1) / 2) * (o.sep ?? 110) + (G.rng() - .5) * 40, Z.x0, Z.x1), z1: clamp(R.z + (G.rng() - .5) * (o.dz ?? 100), Z.z0, Z.z1), dur: (o.t ?? 1) + i * .1, h: o.h ?? 220, r: o.r ?? 50, dmg: o.dmg ?? 8, tipo: o.tipo || 'agua' }); },
    ini: g => { g.lanzado = false; } }),
  /* una ola que barre la franja del fondo hacia delante: se salta */
  ola: (o = {}) => ({ av: o.av ?? .9, dur: 1.5, despues: o.despues,
    ini: (g, R, Z) => { g.x0b = Math.max(Z.x0, g.x - (o.ancho ?? 600)); g.x1b = Math.min(Z.x1, g.x + (o.ancho ?? 600)); g.hitR = false; g.fz = Z.z1 + 30; if (o.sfx) o.sfx(); else sfxSilbato(); },
    aviso: (g, R, Z, u) => { if (Math.floor(u * 6) % 2 === 0) peligro({ t: 'salta', x0: g.x0b, x1: g.x1b, z0: Z.z1 - 40, z1: Z.z1 + 30 }); },   // la espuma asoma al fondo
    run(g, dt, R, Z, u) { g.fz = lerp(Z.z1 + 30, Z.z0 - 30, u); peligro({ t: 'salta', x0: g.x0b, x1: g.x1b, z0: g.fz - 70, z1: g.fz + 8 });
      if (!g.hitR && R.alive && R.x > g.x0b && R.x < g.x1b && Math.abs(g.fz - R.z) < 24 && R.y < 30 && ramRecibe(R, o.dmg ?? 10, Math.sign(R.x - g.x) || 1, { down: true })) { g.hitR = true; fxOno('¡SPLASH!', R.x, 60, R.z, '#ffffff'); } },
    dibuja: g => olaBarrida({ ...g, z: ZN().z1 + 200 }) }),
  /* embiste a lo largo hasta la pared (o hasta pasar a Ramiro de largo): se esquiva cambiando de carril o saltando */
  carga: (o = {}) => ({ av: o.av ?? .9, dur: 9, despues: o.despues,
    ini: (g, R) => { g.dir = Math.sign(R.x - g.x) || 1; g.z = clamp(R.z, ZN().z0, ZN().z1); g.hitR = false; },
    aviso(g, R, Z) { g.face = g.dir; const x1 = g.dir > 0 ? Z.x1 : Z.x0; peligro({ t: 'rect', x0: Math.min(g.x, x1), x1: Math.max(g.x, x1), z0: g.z - 34, z1: g.z + 34 }); if (Math.floor(g.stT * 4) !== Math.floor((g.stT - DT) * 4)) { sacude(3); sfxAterriza(); } },
    run(g, dt, R, Z) { g.x += g.dir * (o.vel ?? 760) * dt; const x1 = g.dir > 0 ? Z.x1 : Z.x0; peligro({ t: 'rect', x0: Math.min(g.x, x1), x1: Math.max(g.x, x1), z0: g.z - 34, z1: g.z + 34, carga: { x: g.x, dir: g.dir } });
      if (!g.hitR && R.alive && Math.abs(R.x - g.x) < JEFES[g.j].w && Math.abs(R.z - g.z) < 32 && R.y < 40 && ramRecibe(R, o.dmg ?? 12, g.dir, { down: true })) g.hitR = true;
      if (g.x <= Z.x0 + 40 || g.x >= Z.x1 - 40) { g.x = clamp(g.x, Z.x0 + 40, Z.x1 - 40); sacude(12); sfxBrum(); fxOno(o.ono || '¡CATACLONK!', g.x, JEFES[g.j].h, g.z, '#ffffff', 1.2); return true; } } }),
  /* gira y persigue a Ramiro (lejos de él, o saltando por encima); acaba mareado */
  giro: (o = {}) => ({ av: o.av ?? .7, dur: o.dur ?? 2.2, despues: o.despues, ini: g => { g.hitT = -9; },
    aviso: g => peligro({ t: 'circ', x: g.x, z: g.z, r: o.r ?? 150 }),
    run(g, dt, R) { g.x += Math.sign(R.x - g.x) * (o.vel ?? 120) * dt; g.z += Math.sign(R.z - g.z) * 50 * dt; zonaLimita(g); peligro({ t: 'circ', x: g.x, z: g.z, r: o.r ?? 150 });
      if (R.alive && Math.hypot(R.x - g.x, (R.z - g.z) * 2.4) < (o.r ?? 150) + 10 && R.y < 40 && G.t - g.hitT > .7 && ramRecibe(R, o.dmg ?? 7, Math.sign(R.x - g.x) || 1)) g.hitT = G.t; },
    dibuja: g => chorrosGiro(g) }),
  /* géiseres (de agua, de espuma) bajo los pies de Ramiro y alrededor */
  geiser: (o = {}) => ({ av: o.av ?? 1, dur: .7, despues: o.despues,
    ini: (g, R, Z) => { g.gs = [[R.x, R.z]]; const n = g.fase === 2 ? (o.n2 ?? 5) : (o.n ?? 3); for (let i = 0; i < n; i++) g.gs.push([clamp(R.x + (G.rng() - .5) * 520, Z.x0, Z.x1), clamp(R.z + (G.rng() - .5) * 160, Z.z0, Z.z1)]); g.hitR = false; },
    aviso: g => { for (const [x, z] of g.gs) peligro({ t: 'circ', x, z, r: 62 }); },
    run(g, dt, R) { if (g.stT < dt * 1.5) { sfxChorro(); sfxVapor(.6); } for (const [x, z] of g.gs) { peligro({ t: 'circ', x, z, r: 62 }); if (!g.hitR && R.alive && Math.hypot(R.x - x, (R.z - z) * 2.4) < 70 && R.y < 70 && ramRecibe(R, o.dmg ?? 9, Math.sign(R.x - x) || 1, { down: true })) { g.hitR = true; R.vy = 520; } } },
    dibuja: g => geiseres(g) }),
  /* un remolino que tira de Ramiro hacia él (y trae a alguien) */
  remolino: (o = {}) => ({ av: o.av ?? .6, dur: o.dur ?? 3, despues: o.despues,
    ini: (g, R, Z) => { g.wx = clamp(R.x, Z.x0 + 100, Z.x1 - 100); g.wz = clamp(R.z + 60, Z.z0, Z.z1); g.hitT = -9; if (o.trae) for (const e of o.trae) enemigoDe(e, 'techo'); sfxGlub(); },
    run(g, dt, R) { peligro({ t: 'circ', x: g.wx, z: g.wz, r: 80 }); peligro({ t: 'tira', x: g.wx, z: g.wz });
      if (R.alive && R.st !== 'down' && R.st !== 'getup' && !R.paraguas) { const dx = g.wx - R.x, dz = g.wz - R.z, d = Math.hypot(dx, dz) || 1, k = 85 * dt; R.x += dx / d * k; R.z += dz / d * k * .7; zonaLimita(R); }
      if (R.alive && Math.hypot(R.x - g.wx, (R.z - g.wz) * 2.4) < 80 && R.y < 30 && G.t - g.hitT > 1 && ramRecibe(R, o.dmg ?? 5, Math.sign(R.x - g.wx) || 1)) g.hitT = G.t; },
    dibuja: g => remolinoRey(g) }),
  /* algo que sale como un bumerán a lo largo y vuelve (la tapa de la olla, un calcetín gigante): se salta */
  bumeran: (o = {}) => ({ av: o.av ?? .5, dur: 1.6, despues: o.despues, ini: (g, R) => { g.cdir = Math.sign(R.x - g.x) || 1; g.cz = clamp(R.z, ZN().z0, ZN().z1); g.cx0 = g.x; g.hitR = false; sfxSwing(2); },
    run(g, dt, R, Z, u) { g.cx = g.cx0 + g.cdir * (o.dist ?? 560) * Math.sin(u * PI); peligro({ t: 'salta', x0: g.cx - 70, x1: g.cx + 70, z0: g.cz - 30, z1: g.cz + 30 });
      if (!g.hitR && R.alive && Math.abs(R.x - g.cx) < 34 && Math.abs(R.z - g.cz) < 26 && R.y < 50 && ramRecibe(R, o.dmg ?? 8, g.cdir)) g.hitR = true; },
    dibuja: g => { if (o.pinta) o.pinta(g.cx, 40, g.cz, G.t * 20); } }),
  /* cae algo encima (el telón, una caja): una franja a lo ancho del escenario donde está Ramiro */
  telon: (o = {}) => ({ av: o.av ?? 1.1, dur: .5, despues: o.despues, ini: (g, R, Z) => { g.tx = clamp(R.x, Z.x0 + 100, Z.x1 - 100); g.hitR = false; },
    aviso: (g, R, Z) => peligro({ t: 'rect', x0: g.tx - (o.ancho ?? 130), x1: g.tx + (o.ancho ?? 130), z0: Z.z0 - 20, z1: Z.z1 + 20 }),
    run(g, dt, R, Z, u) { const P = { t: 'rect', x0: g.tx - (o.ancho ?? 130), x1: g.tx + (o.ancho ?? 130), z0: Z.z0 - 20, z1: Z.z1 + 20 }; peligro(P);
      if (u > .5 && !g.cayo) { g.cayo = true; sacude(10); sfxBrum(); fxOno('¡PATAPLAF!', g.tx, 120, R.z, '#ffffff', 1); if (R.alive && R.x > P.x0 && R.x < P.x1 && ramRecibe(R, o.dmg ?? 14, Math.sign(R.x - g.tx) || 1, { down: true })) g.hitR = true; } },
    ini2: g => { g.cayo = false; },
    dibuja: (g, u) => telonCae(g.tx, o.ancho ?? 130, u) }),
  /* llama a los suyos */
  llamada: (o = {}) => ({ av: o.av ?? .7, dur: .4, despues: o.despues, run(g) { if (g.llamo) return; g.llamo = true; for (const e of o.e || ['n', 'n']) enemigoDe(e, o.de || 'techo'); fxOno(o.ono || '¡A MÍ!', g.x, JEFES[g.j].h + 30, g.z, '#e0c09a', 1.2); }, ini: g => { g.llamo = false; } }),
};
/* el telón que cae: una franja de terciopelo rojo desde arriba */
function telonCae(x, w, u) { const y = lerp(900, 0, clamp(u * 2)), z = ZN().z1 + 40, P = poly3([[x - w, -y - 420, z], [x + w, -y - 420, z], [x + w, -y, z], [x - w, -y, z]]); if (!P) return; ctx.fillStyle = 'rgb(150,24,36)'; ctx.fill(P); ctx.strokeStyle = 'rgb(220,180,90)'; ctx.lineWidth = 3; ctx.stroke(P); }
/* un jefe del juego de golpes: D.golpes = { nombre: MOV.x({...}) }, D.ciclo = [fase 1], D.ciclo2 = [fase 2], D.flojo = { estado: duración } */
function jefeMovil(g, dt, R, toR, Z) {
  const D = JEFES[g.j], f2 = g.fase === 2, st = g.st;
  if (st === 'idle') { const tx = clamp(R.x - toR * (D.dist ?? 240), Z.x0 + 60, Z.x1 - 60), ex = tx - g.x; g.x += Math.sign(ex) * Math.min(Math.abs(ex), (D.vel ?? 140) * dt); g.z += Math.sign(R.z - g.z) * Math.min(Math.abs(R.z - g.z), 70 * dt); g.face = toR; g.anda = Math.abs(ex) > 6; g.cool -= dt;
    if (g.cool <= 0) { const C = f2 ? D.ciclo2 : D.ciclo, m = C[g.ciclo++ % C.length], M = D.golpes[m]; gotaSet(g, m + '_av', { mov: m }); if (M.ini) M.ini(g, R, Z); if (M.ini2) M.ini2(g); if (D.alAvisar) D.alAvisar(g, m); }
    return; }
  if (D.flojo[st] != null) { if (D.alFlojo) D.alFlojo(g, dt); if (g.stT > D.flojo[st] * (f2 ? .85 : 1)) gotaSet(g, 'idle', { cool: f2 ? .7 : 1 }); return; }
  const M = D.golpes[g.mov]; if (!M) return gotaSet(g, 'idle', { cool: 1 });
  if (st.endsWith('_av')) { if (M.aviso) M.aviso(g, R, Z, g.stT / M.av); if (g.stT > M.av * (f2 ? .75 : 1)) gotaSet(g, g.mov); return; }
  const u = clamp(g.stT / M.dur), hecho = M.run ? M.run(g, dt, R, Z, u) : false;
  if (hecho || g.stT >= M.dur) { if (M.despues) { gotaSet(g, M.despues); if (D.textoFlojo && D.textoFlojo[M.despues]) fxOno(D.textoFlojo[M.despues], g.x, D.h + 20, g.z, '#ffffff', 1.2); } else gotaSet(g, 'idle', { cool: f2 ? .8 : 1.2 }); }
}
/* el efecto del golpe que está haciendo (detrás o delante del jefe) */
function jefeMovilFx(g) { const M = JEFES[g.j].golpes[g.mov]; if (M && M.dibuja && g.st === g.mov) M.dibuja(g, clamp(g.stT / M.dur)); }
const jefeAnda = g => g.anda && g.st === 'idle' ? Math.abs(Math.sin(G.t * 10)) * 6 : 0;
/* ======================================================================
   DOÑA REGADERA: chorro a lo hondo del Invernadero (eje z), aspersor (arcos alrededor) y brotes; tras el chorro se queda
   seca (¡GLU... VACÍA!) y ahí. En la fase 2 el chorro va de lado también y riega más.
   ====================================================================== */
const REGA_PAL = { K: PXK, G: [86, 164, 110], g: [56, 118, 80], L: [150, 210, 160], Y: [236, 206, 120], y: [190, 150, 80], R: [220, 80, 96], k: [24, 30, 26], W: [252, 252, 244], B: [130, 200, 240], b: [80, 150, 210] };
const regaderaCanvas = f => gridCanvas('rega' + JSON.stringify(f), () => pinta(46, 40, ({ set, elip, rect, ojo }) => {
  for (let i = 0; i < 14; i++) { const a = PI * .15 + i / 13 * PI * 1.05; for (let r = 9; r < 12; r++) set(36 + Math.cos(a) * r * .9, 16 - Math.sin(a) * r, 'g'); }   // el asa, detrás
  rect(16, 14, 40, 37, (x, y) => y > 34 ? 'g' : x > 37 ? 'g' : x < 19 ? 'L' : 'G'); elip(28, 14, 12, 3, 'g'); elip(28, 14, 10, 2, 'k'); rect(15, 37, 41, 38, 'g');
  for (let i = 0; i < 16; i++) { const x = 16 - i, y = 30 - i * .95; rect(Math.round(x), Math.round(y), Math.round(x) + 1, Math.round(y) + 2, 'G'); }   // el pitorro
  elip(2.5, 14, 2.5, 4.5, f.vacia ? 'y' : 'Y'); for (const dy of [-2, 0, 2]) set(1, 14 + dy, f.vacia ? 'k' : 'b');
  rect(19, 8, 37, 10, 'Y'); elip(28, 7, 6, 3, 'Y'); rect(23, 6, 33, 6, 'R');   // el sombrero de paja con su cinta
  ojo(24, 21, f, 1); ojo(32, 21, f, 1); if (!f.x && !f.feliz) { set(22, 18, 'k'); set(23, 18, 'k'); set(34, 18, 'k'); set(33, 18, 'k'); }
  if (f.boca) elip(28, 28, 2.5, 2, 'k'); else if (f.feliz) { rect(25, 27, 31, 27, 'k'); set(24, 26, 'k'); set(32, 26, 'k'); } else rect(25, 28, 31, 28, 'k');
  if (f.sudor) { set(39, 20, 'B'); set(39, 21, 'B'); set(40, 22, 'B'); }
}), REGA_PAL);
JEFES.regadera = { voz: { base: 520, onda: 'triangle' }, cara: f => regaderaCanvas({ boca: f.quack || f.talk, wide: f.wide, x: f.x, feliz: f.happy }), spawn: (R, Z) => [0, clamp(R.z + 260, Z.z0 + 60, Z.z1 - 60)],
  nombre: 'DOÑA REGADERA', lema: 'RIEGA CON TODO SU CARIÑO', hp: 230, k: 1.15, w: 44, h: 70, sombra: 24, clonk: '¡CLANC!', clonkF: 1.1, fase2: '¡DOÑA REGADERA ABRE EL GRIFO DEL TODO!', dist: 200, vel: 120,
  golpes: { chorro: MOV.chorro({ eje: 'z', len: 760, dmg: 12, despues: 'vacia', av: .9 }), chorroX: MOV.chorro({ eje: 'x', len: 520, dmg: 12, despues: 'vacia', av: .8 }),
    aspersor: MOV.arcos({ n: 4, n2: 6, sep: 90, dz: 220, r: 46, dmg: 7, h: 260 }), brotes: MOV.llamada({ e: ['s', 's', 'chorro'], ono: '¡A BROTAR!' }) },
  ciclo: ['aspersor', 'chorro', 'aspersor', 'brotes', 'chorro'], ciclo2: ['chorroX', 'aspersor', 'chorro', 'aspersor', 'brotes'], flojo: { vacia: 2.5 }, textoFlojo: { vacia: '¡GLU... VACÍA!' },
  vul: g => g.st === 'vacia', update: jefeMovil,
  alAvisar(g, m) { if (m.startsWith('chorro')) sfxVapor(.5); if (m === 'brotes' && gotaVivas().length > 4) gotaSet(g, 'aspersor_av', { mov: 'aspersor' }); },
  actor(g) { const st = g.st, f = { x: st === 'muere', wide: st.endsWith('_av'), boca: st === 'chorro' || st === 'chorroX' || st === 'aspersor', vacia: st === 'vacia', sudor: st === 'vacia' || g.fase === 2 };
    return jefePose(g, regaderaCanvas(f), { dy: jefeAnda(g), rot: st === 'vacia' ? -.25 + Math.sin(G.t * 6) * .05 : st === 'chorro' ? -.08 : 0, sx: st === 'aspersor' ? Math.cos(g.stT * 14) : 1,
      despues: () => { jefeMovilFx(g); if (st === 'idle' || st.endsWith('_av')) goteoLeon(g); } }); },
};
/* ======================================================================
   DOÑA TRAGEDIA: la máscara triste del telón. Llora a mares (lágrimas que caen en arco), manda una ola por el escenario
   y deja caer el telón donde está Ramiro. Después de la ola se le escapa la risa: es Comedia un rato (¡JA, JA!) y ahí.
   En la fase 2 llama a dos gotas «de reparto» y llora más.
   ====================================================================== */
const TRAG_PAL = { K: PXK, W: [246, 242, 236], w: [206, 200, 200], Y: [240, 200, 80], y: [190, 150, 50], R: [190, 40, 56], k: [26, 22, 30], B: [130, 200, 240], b: [90, 160, 230], P: [200, 150, 230] };
const tragediaCanvas = f => gridCanvas('trag' + JSON.stringify(f), () => pinta(40, 46, ({ set, elip, rect }) => {
  const C = f.comedia ? 'Y' : 'W', c = f.comedia ? 'y' : 'w';
  for (let y = 4; y < 40; y++) { const v = (y - 20) / 18; const hw = 15 * Math.sqrt(Math.max(0, 1 - v * v * (y > 20 ? 1.1 : .8))); for (let x = Math.round(20 - hw); x <= Math.round(20 + hw); x++) set(x, y, x > 20 + hw * .6 ? c : C); }
  for (const s of [-1, 1]) for (let i = 0; i < 7; i++) set(20 + s * (15 + i % 2), 18 + i * 3, 'R');   // las cintas
  /* los ojos: dos huecos negros, con la ceja triste (o alegre) */
  for (const s of [-1, 1]) { const ex = 20 + s * 6; elip(ex, 17, 3, f.comedia ? 1.6 : 2.2, 'k'); if (f.comedia) { set(ex - 2, 14, 'k'); set(ex - 1, 13, 'k'); set(ex, 13, 'k'); set(ex + 1, 13, 'k'); set(ex + 2, 14, 'k'); }
    else for (let i = 0; i < 5; i++) set(ex - 2 + i, 13 + Math.round((s > 0 ? i : 4 - i) * .5), 'k'); }
  if (f.comedia) { for (let x = 13; x <= 27; x++) { const y = 28 + Math.round(Math.sin((x - 13) / 14 * PI) * 4); set(x, y, 'k'); set(x, y - 1, 'k'); } elip(20, 30, 4, 2, 'R'); }
  else { for (let x = 14; x <= 26; x++) set(x, 31 - Math.round(Math.sin((x - 14) / 12 * PI) * 3), 'k'); if (f.boca) elip(20, 31, 3, 2.5, 'k'); }
  if (!f.comedia) for (const s of [-1, 1]) for (let y = 20; y < 20 + (f.llora ? 22 : 9); y++) set(20 + s * 6 + (y % 3 === 0 ? s : 0), y, y % 2 ? 'B' : 'b');   // las lágrimas
  if (f.x) for (const s of [-1, 1]) { const ex = 20 + s * 6; elip(ex, 17, 3, 2.2, C); set(ex - 1, 16, 'k'); set(ex + 1, 18, 'k'); set(ex + 1, 16, 'k'); set(ex - 1, 18, 'k'); set(ex, 17, 'k'); }
}), TRAG_PAL);
JEFES.tragedia = { voz: { base: 260, onda: 'sawtooth' }, cara: f => tragediaCanvas({ boca: f.quack || f.talk, comedia: f.happy, llora: f.wide, x: f.x }), spawn: (R, Z) => [clamp(R.x + 360, Z.x0 + 120, Z.x1 - 120), Z.z1 - 80],
  nombre: 'DOÑA TRAGEDIA', lema: 'LLORA EN CADA FUNCIÓN', hp: 260, k: 1.9, w: 56, h: 120, sombra: 26, simetrico: true, clonk: '¡TOC!', clonkF: .9, fase2: '¡DOÑA TRAGEDIA LLORA A MARES!', dist: 300, vel: 130,
  golpes: { llanto: MOV.arcos({ n: 4, n2: 6, sep: 120, dz: 220, r: 44, dmg: 7, h: 300, y0: 140, sfx: () => sfxPloc(1) }), ola: MOV.ola({ despues: 'comedia', dmg: 11, ancho: 900, sfx: () => sfxBrum() }),
    telon: MOV.telon({ ancho: 140, dmg: 14 }), reparto: MOV.llamada({ e: ['n', 'chorro'], ono: '¡AL ESCENARIO!' }) },
  ciclo: ['llanto', 'telon', 'llanto', 'ola'], ciclo2: ['telon', 'llanto', 'reparto', 'ola', 'telon', 'ola'], flojo: { comedia: 2.6 }, textoFlojo: { comedia: '¡JA, JA, JA!' },
  vul: g => g.st === 'comedia', update: jefeMovil,
  alAvisar(g, m) { if (m === 'reparto' && gotaVivas().length > 3) gotaSet(g, 'llanto_av', { mov: 'llanto' }); },
  actor(g) { const st = g.st, f = { comedia: st === 'comedia', llora: st === 'llanto' || st === 'llanto_av' || st === 'ola', boca: st.endsWith('_av'), x: st === 'muere' };
    const flota = 40 + Math.sin(G.t * 2.2) * 10;
    return jefePose(g, tragediaCanvas(f), { dy: flota, rot: st === 'comedia' ? Math.sin(G.t * 14) * .08 : Math.sin(G.t * 1.3) * .05, despues: jefeMovilFx.bind(null, g) }); },
};
/* ======================================================================
   LOS JEFES SECRETOS (después del primer año, modo libre): se encuentran mirando lo que no se debe mirar
   ====================================================================== */
/* LA BAÑERA DE PATAS: embiste hasta la pared y se atasca (ahí); remolino de desagüe que tira; pompas en arco */
const BANO_PAL = { K: PXK, W: [244, 242, 236], w: [200, 200, 206], Y: [214, 170, 70], y: [160, 120, 40], k: [26, 24, 28], B: [150, 206, 240], b: [210, 236, 250], R: [200, 70, 80] };
const banyeraCanvas = f => gridCanvas('bano' + JSON.stringify(f), () => pinta(52, 36, ({ set, elip, rect, ojo }) => {
  for (const x of [8, 40]) { rect(x, 28, x + 4, 33, 'Y'); rect(x - 1, 33, x + 5, 34, 'y'); }   // las patas de león
  for (let y = 12; y < 29; y++) { const v = (y - 12) / 16, hw = 24 - v * v * 5; for (let x = Math.round(26 - hw); x <= Math.round(26 + hw); x++) set(x, y, y < 14 ? 'w' : x > 26 + hw * .7 ? 'w' : 'W'); }
  rect(2, 11, 50, 13, 'W'); if (!f.vacia) for (let i = 0; i < 9; i++) elip(6 + i * 5, 9 - (i % 2), 3, 2.5, 'b');   // la espuma
  rect(44, 4, 46, 11, 'Y'); rect(41, 4, 46, 5, 'Y'); set(41, 6, f.grifo ? 'B' : 'Y');   // el grifo
  ojo(19, 19, f, 1); ojo(31, 19, f, 1); if (!f.x) { set(17, 16, 'k'); set(18, 17, 'k'); set(33, 16, 'k'); set(32, 17, 'k'); }
  rect(20, 24, 30, 24, 'k'); if (f.boca) rect(22, 24, 28, 26, 'k'); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) set(25 + s * (2 + i), 23 - (i > 2 ? 1 : 0), 'k');   // el bigote de 1887
  if (f.vacia) { elip(26, 30, 2, 1, 'k'); set(26, 32, 'R'); set(26, 33, 'R'); }   // sin tapón (la cadenita)
}), BANO_PAL);
JEFES.banyera = { voz: { base: 150, onda: 'sawtooth' }, cara: f => banyeraCanvas({ boca: f.quack || f.talk, wide: f.wide, x: f.x }), spawn: (R, Z) => [clamp(R.x + 380, Z.x0 + 120, Z.x1 - 120), R.z],
  nombre: 'LA BAÑERA DE PATAS', lema: 'CIEN AÑOS SIN VACIARSE', hp: 300, k: 1.5, w: 68, h: 58, sombra: 40, clonk: '¡CLONC!', clonkF: .8, fase2: '¡LA BAÑERA ABRE EL GRIFO CALIENTE!', dist: 300, vel: 110,
  golpes: { carga: MOV.carga({ vel: 700, dmg: 13, despues: 'atascada', ono: '¡GLONK!' }), pompas: MOV.arcos({ n: 4, n2: 6, sep: 100, r: 48, dmg: 7, h: 200, sfx: () => sfxGlub() }),
    desague: MOV.remolino({ dur: 3, trae: ['s', 's'] }), grifo: MOV.chorro({ eje: 'x', len: 640, dmg: 11, av: .8 }) },
  ciclo: ['pompas', 'carga', 'desague', 'carga'], ciclo2: ['grifo', 'carga', 'pompas', 'desague', 'carga'], flojo: { atascada: 2.4 }, textoFlojo: { atascada: '¡SE LE SALE EL TAPÓN!' },
  vul: g => g.st === 'atascada', update: jefeMovil,
  actor(g) { const st = g.st, f = { x: st === 'muere', wide: st.endsWith('_av'), boca: st === 'pompas' || st === 'desague' || st === 'grifo', vacia: st === 'atascada', grifo: st === 'grifo' };
    return jefePose(g, banyeraCanvas(f), { dy: jefeAnda(g) * .6, rot: st === 'atascada' ? Math.sin(G.t * 16) * .05 : st === 'carga' ? g.dir * .1 : 0, despues: jefeMovilFx.bind(null, g) }); },
};
/* LA LAVADORA DEL MEDIALUNA: centrifuga (y acaba mareada: ahí), tira calcetines en arco, espuma bajo los pies y un calcetín bumerán */
const LAVA_PAL = { K: PXK, W: [240, 240, 244], w: [196, 198, 206], g: [120, 124, 136], k: [26, 26, 32], B: [110, 180, 236], b: [180, 220, 250], R: [220, 70, 80], Y: [240, 210, 90], P: [230, 140, 190] };
const lavadoraCanvas = f => gridCanvas('lava' + JSON.stringify(f), () => pinta(38, 44, ({ set, elip, rect, ojo }) => {
  rect(3, 4, 34, 41, (x, y) => x > 31 ? 'w' : 'W'); rect(3, 4, 34, 11, 'w'); rect(5, 42, 9, 43, 'g'); rect(28, 42, 32, 43, 'g');
  rect(22, 6, 31, 8, 'g'); set(24, 7, 'R'); set(27, 7, 'Y'); set(30, 7, 'B');   // el panel
  ojo(9, 7, f, 1); ojo(16, 7, f, 1);
  elip(18.5, 26, 11, 11, 'g'); elip(18.5, 26, 9, 9, (x, y) => (y > 26 + Math.sin((x + (f.ph || 0)) * .7) * 2) ? 'B' : 'b');   // la puerta con el agua
  if (!f.x) { set(14, 24, 'P'); set(15, 24, 'P'); set(15, 25, 'P'); set(22, 29, 'R'); set(23, 29, 'R'); set(23, 28, 'R'); } else { elip(18.5, 26, 9, 9, 'b'); for (let i = -3; i <= 3; i++) { set(18 + i, 26 + i, 'k'); set(18 + i, 26 - i, 'k'); } }
  if (f.boca) rect(14, 36, 23, 38, 'k'); else rect(14, 37, 23, 37, 'k');
}), LAVA_PAL);
function calcetinDraw(x, y, z, rot) { const p = devAt(x, y, z), s = Math.max(2, cellAt(z) * 1.4); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = '#1e1a1e'; ctx.fillRect(-3 * s, -7 * s, 6 * s, 12 * s); ctx.fillRect(-3 * s, 3 * s, 9 * s, 5 * s);
  ctx.fillStyle = '#e88cbe'; ctx.fillRect(-2 * s, -6 * s, 4 * s, 10 * s); ctx.fillRect(-2 * s, 4 * s, 7 * s, 3 * s); ctx.fillStyle = '#fff'; ctx.fillRect(-2 * s, -6 * s, 4 * s, 2 * s); ctx.restore(); T0(); }
JEFES.lavadora = { voz: { base: 330, onda: 'square' }, cara: f => lavadoraCanvas({ boca: f.quack || f.talk, wide: f.wide, x: f.x }), spawn: (R, Z) => [clamp(R.x + 380, Z.x0 + 120, Z.x1 - 120), R.z],
  nombre: 'LA LAVADORA DEL MEDIALUNA', lema: 'PROGRAMA LARGO, MUY LARGO', hp: 300, k: 1.3, w: 38, h: 80, sombra: 24, clonk: '¡CLANG!', clonkF: 1.2, fase2: '¡CENTRIFUGADO A 1400 VUELTAS!', dist: 260, vel: 130,
  golpes: { centrifugado: MOV.giro({ r: 150, dmg: 7, dur: 2.2, despues: 'mareada' }), calcetines: MOV.arcos({ n: 3, n2: 5, sep: 120, r: 46, dmg: 7, tipo: 'calcetin', sfx: () => sfxSwing(1) }),
    espuma: MOV.geiser({ n: 3, n2: 5, dmg: 8 }), calcetinazo: MOV.bumeran({ dist: 520, dmg: 9, pinta: calcetinDraw }) },
  ciclo: ['calcetines', 'centrifugado', 'espuma', 'centrifugado'], ciclo2: ['calcetinazo', 'centrifugado', 'espuma', 'calcetines', 'centrifugado'], flojo: { mareada: 2.4 }, textoFlojo: { mareada: '¡FIN DEL PROGRAMA!' },
  vul: g => g.st === 'mareada', update: jefeMovil,
  actor(g) { const st = g.st, f = { x: st === 'mareada' || st === 'muere', wide: st.endsWith('_av'), boca: st === 'calcetines' || st === 'espuma', ph: Math.floor(G.t * (st === 'centrifugado' ? 30 : 4)) % 9 };
    return jefePose(g, lavadoraCanvas(f), { dy: jefeAnda(g) + (st === 'centrifugado' ? Math.abs(Math.sin(G.t * 30)) * 6 : 0), rot: st === 'mareada' ? Math.sin(G.t * 9) * .1 : st === 'centrifugado' ? Math.sin(G.t * 40) * .06 : 0, despues: jefeMovilFx.bind(null, g) }); },
};
/* LA OLLA EXPRÉS: pita y suelta el vapor por delante (y se queda sin presión: ahí), tira la tapa como un bumerán y escupe sopa */
const OLLA_PAL = { K: PXK, S: [196, 200, 210], s: [150, 154, 166], g: [96, 100, 112], k: [24, 24, 30], W: [252, 250, 244], R: [220, 60, 50], O: [230, 140, 60], Y: [240, 200, 80] };
const ollaCanvas = f => gridCanvas('olla' + JSON.stringify(f), () => pinta(46, 38, ({ set, elip, rect, ojo }) => {
  rect(1, 18, 6, 20, 'g'); rect(39, 18, 44, 20, 'g');   // las asas
  rect(6, 13, 39, 35, (x, y) => y > 32 ? 's' : x > 35 ? 's' : x < 9 ? 'W' : 'S'); rect(6, 36, 39, 36, 'g');
  if (!f.sintapa) { elip(22.5, 12, 18, 3, 'g'); elip(22.5, 11, 16, 2, 's'); rect(20, 5, 25, 9, 'g'); rect(21, 3, 24, 5, f.pita ? 'R' : 'k'); rect(28, 9, 36, 10, 'k'); }
  ojo(16, 21, f, 1); ojo(29, 21, f, 1); if (!f.x) { for (let i = 0; i < 4; i++) { set(14 + i, 17 + (i > 1 ? 1 : 0), 'k'); set(31 - i, 17 + (i > 1 ? 1 : 0), 'k'); } }
  if (f.boca) elip(22.5, 29, 4, 2.5, 'k'); else rect(18, 29, 27, 29, 'k');
  if (f.roja) for (let x = 9; x < 36; x += 3) set(x, 34, 'O');
}), OLLA_PAL);
function tapaOllaDraw(x, y, z, rot) { const p = devAt(x, y, z), s = Math.max(2, cellAt(z) * 1.3), w = 16 * s * Math.abs(Math.cos(rot * .3)) + 4 * s; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#1e1a1e'; ctx.fillRect(p[0] - w - s, p[1] - 3 * s, 2 * w + 2 * s, 6 * s); ctx.fillStyle = '#9aa0ae'; ctx.fillRect(p[0] - w, p[1] - 2 * s, 2 * w, 4 * s); ctx.fillStyle = '#d0d4dc'; ctx.fillRect(p[0] - w, p[1] - 2 * s, 2 * w, s); ctx.restore(); T0(); }
JEFES.olla = { voz: { base: 200, onda: 'square' }, cara: f => ollaCanvas({ boca: f.quack || f.talk, wide: f.wide, x: f.x }), spawn: (R, Z) => [clamp(R.x + 380, Z.x0 + 120, Z.x1 - 120), R.z],
  nombre: 'LA OLLA EXPRÉS', lema: 'DOS ESTRELLAS. UNA, SUYA', hp: 280, k: 1.05, w: 40, h: 50, sombra: 24, clonk: '¡CLING!', clonkF: 1.3, fase2: '¡LA OLLA SUBE LA PRESIÓN!', dist: 240, vel: 130,
  golpes: { pitido: MOV.chorro({ eje: 'x', len: 380, dmg: 11, despues: 'sinvapor', av: 1.0, col: 'rgba(250,250,252,.85)', y: 60 }), tapa: MOV.bumeran({ dist: 600, dmg: 9, pinta: tapaOllaDraw }),
    sopa: MOV.arcos({ n: 3, n2: 5, sep: 110, r: 50, dmg: 8, tipo: 'taza' }), embestida: MOV.carga({ vel: 720, dmg: 12, despues: 'sinvapor', ono: '¡CLANG!' }) },
  ciclo: ['sopa', 'pitido', 'tapa', 'pitido'], ciclo2: ['tapa', 'embestida', 'sopa', 'pitido', 'tapa'], flojo: { sinvapor: 2.4 }, textoFlojo: { sinvapor: '¡PFFF... SIN PRESIÓN!' },
  vul: g => g.st === 'sinvapor', update: jefeMovil, alAvisar(g, m) { if (m === 'pitido') sfxSilbato(); },
  actor(g) { const st = g.st, f = { x: st === 'sinvapor' || st === 'muere', wide: st.endsWith('_av'), boca: st === 'pitido' || st === 'sopa', pita: st === 'pitido_av' || st === 'pitido', sintapa: st === 'tapa', roja: g.fase === 2 };
    return jefePose(g, ollaCanvas(f), { dy: jefeAnda(g) + (st === 'pitido_av' ? Math.abs(Math.sin(G.t * 30)) * 4 : 0), rot: st === 'sinvapor' ? Math.sin(G.t * 8) * .06 : 0, despues: () => { jefeMovilFx(g); if (st === 'sinvapor' || st === 'pitido_av') humito(g); } }); },
};
