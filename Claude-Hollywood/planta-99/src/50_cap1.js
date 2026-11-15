/* =====================================================================
   PLANTA 99 · CAPÍTULO 1/4: PLANTA 0 (0:00–1:02)
   La torre por fuera (Botones en la pantalla de la azotea, la cámara baja las 99 plantas), la puerta, el vestíbulo (el becario que pulsa
   todos los botones: cosquillas), el hueco (la cámara sube de la 0 a la 99 y vuelve), el aleteo, la escalera y la cabina que cae.
   ===================================================================== */
const C1 = { A: 0, TORRE: [0, 7.2], TILT: [2.8, 6.6], CALLE: 7.2, ENTRA: [11.0, 12.0], VEST: 12.0, IN: [12.0, 14.0], PULSA: [14.2, 19.0], CARA: 19.0, DUO: 25.0, NEC: 29.3, DOOR: [29.4, 30.2],
  HUECO: 30.4, UP: [31.0, 33.4], DOWN: [33.8, 35.0], FLAP: [37.2, 38.5], TOLAD: [39.8, 41.0], CLIMB: [41.0, 46.0], M1: 46.0, M2: 49.0, M3: 52.0, WIDE: 53.0, FALL: [53.0, 57.0], CLOSE: 57.0, FREEZE: 59.7, CONT: 60.0, END: 62.0 };
/* la cabina y el contrapeso (capítulos 1 y 2): plantas en función del tiempo; de 57,0 a 64,6 va a cámara lenta */
function cabFloor(t) { if (t < C1.FALL[0]) return CW_SUM; if (t < C1.CLOSE) return lerp(CW_SUM, 17.4, Math.pow(seg(t, C1.FALL[0], C1.CLOSE), 1.35)); if (t < 64.6) return lerp(17.4, 16.75, easeOut(seg(t, C1.CLOSE, 64.6))); if (t < 66.6) return lerp(16.75, 0, easeIn(seg(t, 64.6, 66.6))); return 0; }
const cwFloor = t => CW_SUM - cabFloor(t);
/* el primer plano de la cabina que cae: la cámara un poco por debajo de Ramiro, mirando hacia arriba (se ve el fondo de la cabina) */
const camCaida = yR => cEnc(-10, 884, 1.6, yR, 360, 0, yR + 110);
/* dónde está Ramiro en la escalera (planta, puede ser fraccionaria) */
function ramFloorC1(t) { if (t < C1.CLIMB[0]) return 0; if (t < C1.M1) return lerp(0, 1.3, seg(t, C1.CLIMB[0], C1.M1)); if (t < C1.M2) return lerp(7.6, 8.4, seg(t, C1.M1, C1.M2)); if (t < C1.M3) return lerp(13.5, 14.4, seg(t, C1.M2, C1.M3));
  if (t < C1.WIDE) return lerp(15.6, 16.0, seg(t, C1.M3, C1.WIDE)); return lerp(16.0, 16.4, clamp(seg(t, C1.WIDE, 55.5))); }
/* ---------- la torre por fuera ---------- */
function sceneC1Torre(t) {
  const yTop = TV.TOP - 760, u = eio(seg(t, ...C1.TILT)), y = lerp(yTop, -260, u), ps = lerp(.26, .3, u);
  camSet(cEnc(0, TV.Z, ps, y, 0, 0, y));
  const rx = lerp(260, 40, seg(t, 3.5, 7.2));
  drawTorre(t, { night: .05, screen: (g, w, h, tt) => botonesPantalla(g, w, h, tt, { angry: tt < 3.2, talk: boca('botones', tt, 9), disp: '99' }),
    items: put_ => ram(put_, t, { ...(t > 3.5 ? { step: Math.floor(t * 6) % 2 } : {}), shades: true }, rx, 0, TV.Z - 300, { flip: true }) });
  speedLines(t, (u > 0 && u < 1 ? Math.sin(u * PI) : 0) * .6, 1);
  postFx(t, { tone: [255, 236, 222], vig: .45 });
}
/* ---------- la puerta giratoria ---------- */
function sceneC1Calle(t) {
  const iu = seg(t, ...C1.ENTRA), rx = lerp(40, 0, iu), rz = lerp(TV.Z - 300, TV.Z - 20, iu);
  camSet(cEnc(0, TV.Z - 300, 2.4, -70, 150, 0, -110));
  drawTorre(t, { night: .05, items: put_ => ram(put_, t, { ...(iu > 0 && iu < 1 ? { step: Math.floor(t * 6) % 2 } : {}), angry: t > 10.4 }, rx, 0, rz, { flip: true }) });
  postFx(t, { tone: [255, 236, 222], vig: .5 });
  if (t > C1.ENTRA[1] - .3) fadeTo('#000', seg(t, C1.ENTRA[1] - .3, C1.ENTRA[1]));
}
/* ---------- el vestíbulo ---------- */
function sceneC1Vest(t) {
  const iu = seg(t, ...C1.IN), rx = t < C1.DUO ? lerp(-420, -120, iu) : lerp(-120, 0, seg(t, C1.DUO, C1.DUO + 1.2)), rz = t < C1.DUO ? 640 : lerp(640, 900, seg(t, C1.DUO, C1.DUO + 1.2));
  const pulsa = win(t, ...C1.PULSA), wide = cEnc(0, 760, .95, -380, 0, 0, -160), bec = cEnc(70, 900, 1.9, -200, 30, 0, -150), cara = cEnc(0, 990, 4.0, -300, -40, 0, -300), duo = cEnc(0, 900, 1.6, -170, 60, 0, -120), door = cEnc(0, 900, 2.6, -90, 60, 0, -90);
  camSet(t < C1.PULSA[0] ? wide : t < C1.CARA ? bec : t < C1.DUO ? camKeys(t, [[C1.CARA, cara], [C1.DUO, push(cara, 1.05)]]) : t < C1.NEC - .3 ? duo : door);
  const laugh = win(t, 14.6, 19.0), ang = t > 23.4 && t < 25.0;
  drawVestibulo(t, {
    screens: (i, g, w, h, tt) => botonesPantalla(g, w, h, tt, { laugh, angry: ang || win(t, 26.2, 27.2), wide: win(t, 27.3, 28.0), talk: !laugh && boca('botones', tt, 9), lit: laugh ? 'all' : [], disp: t > 27.6 ? '99' : '--' }),
    call: i => pulsa && i === 1 ? (Math.floor(t * 9) % 3) + 1 : 0, doors: i => i === 1 ? seg(t, ...C1.DOOR) : 0, dial: 0,
    items: put_ => { becarios(put_, t, { wide: t > C1.NEC });
      actor(put_, 'becario', { blink: blinkAt(t, 11), arms: pulsa && Math.floor(t * 9) % 2 ? 'up' : undefined, wide: win(t, 15.0, 16.0), happy: false }, 62, 0, 960, { flip: false });
      ram(put_, t, { ...((iu > 0 && iu < 1) || win(t, C1.DUO, C1.DUO + 1.2) ? { step: Math.floor(t * 6) % 2 } : {}), chop: win(t, C1.NEC - .1, C1.NEC + .4), angry: t > 25 }, rx, 0, rz, {}); } });
  bigW('¡ÑEC!', t, C1.NEC, C1.NEC + .8, '#ffd84a', { y: .42, size: 60 });
  postFx(t, { tone: [255, 240, 224], vig: .5 });
  fadeTo('#000', 1 - seg(t, C1.VEST, C1.VEST + .4));
}
/* ---------- el hueco ---------- */
function sceneC1Hueco(t) {
  const fl = ramFloorC1(t), onLad = t >= C1.TOLAD[1], yR = floorY(fl), fu = seg(t, ...C1.FLAP), flapY = fu > 0 && fu < 1 ? -Math.max(0, Math.sin(clamp(fu / .8) * PI * .5) * 34 * (fu < .8 ? 1 : 1 - (fu - .8) / .2)) : 0;
  const lx = onLad ? HQ.LAD.x : lerp(-35, HQ.LAD.x, seg(t, ...C1.TOLAD)), lz = onLad ? HQ.LAD.z : 888;
  /* la cámara: con Ramiro; la subida rápida de 0 a 99 y vuelta; el plano general de la caída; el primer plano a cámara lenta */
  const at = (y, ps = 2.2, sy = 140, x = -40) => cEnc(x, 884, ps, y - 40, sy, 0, y - 110);
  let cam;
  if (t < C1.UP[0]) cam = at(0, 2.2);
  else if (t < C1.DOWN[1]) { const top = floorY(99) + 200, u = t < C1.UP[1] ? eio(seg(t, ...C1.UP)) : t < C1.DOWN[0] ? 1 : 1 - eio(seg(t, ...C1.DOWN)), y = lerp(-40, top, u); cam = cEnc(-20, 884, lerp(2.2, .9, Math.sin(u * PI * .5)), y - 40, 0, 0, y - 110); }
  else if (t < C1.CLIMB[0]) cam = at(yR, 2.2);
  else if (t < C1.WIDE) cam = at(yR, 2.0, 160);
  else if (t < C1.CLOSE) cam = cEnc(0, 884, .5, floorY(18.6), 0, 0, floorY(18.6));
  else cam = camCaida(yR);
  camSet(cam);
  const slow = t > C1.CLOSE && t < C1.CONT;
  drawHueco(t, { cab: { y: floorY(cabFloor(t)), light: true }, cw: { y: floorY(cwFloor(t)) }, door: n => n === 0 ? 1 - seg(t, 40, 41) : 0,
    eyes: (n, i) => win(t, 42.0, 44.6) || win(t, 49.4, 52.4) ? .9 : 0, look: -1,
    items: put_ => ram(put_, t, { ...(onLad ? trepa(-yR) : {}), ...(fu > 0 && fu < 1 ? { flap: Math.floor(t * 14) % 2 } : {}), ...(win(t, C1.TOLAD[0], C1.TOLAD[1]) ? { step: Math.floor(t * 6) % 2 } : {}),
      wide: t > 55.6 || win(t, 31.2, 35.0), shades: !(t > 55.6 || win(t, 31.2, 35.0)), angry: win(t, 38.6, 39.6) }, lx, yR + flapY, lz, { flip: !onLad && t < C1.TOLAD[0] ? false : true }) });
  if (t > C1.UP[0] && t < C1.DOWN[1]) speedLines(t, .8, t < C1.UP[1] + .2 ? 1 : -1);
  bigW('¡DING!', t, 58.2, 61.0, '#ffd84a', { y: .3, size: 56 });
  postFx(t, { tone: [232, 236, 248], vig: .55 }); slowVig(slow ? 1 : 0);
  fadeTo('#000', 1 - seg(t, C1.HUECO, C1.HUECO + .3));
}
/* el capítulo entero: la escena que toca, la etiqueta del principio y el congelado del final */
function sceneC1(t) {
  const tt = t >= C1.CONT ? C1.FREEZE : t;
  if (tt < C1.CALLE) sceneC1Torre(tt); else if (tt < C1.VEST) sceneC1Calle(tt); else if (tt < C1.HUECO) sceneC1Vest(tt); else sceneC1Hueco(tt);
  capTag(t, C1.A, 1, 'Planta 0'); capCont(t, C1.CONT, C1.END, 2, 'El contrapeso');
}
