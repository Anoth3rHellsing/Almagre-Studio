/* PAPEL MOJADO · quién hace qué. SKI actúa en x −30, z 235; Doña Doblez en x 120 */
const SX = -40, SZ = 235, GX = 116, GZ = 214, TZ = 322;
const saltito = (t, P, o) => { const r = ruta(t, P, o); return { ...r, anda: false, vuela: true, en: [r.en[0], r.anda ? Math.abs(Math.sin(t * 9)) * 15 : 0, r.en[1]] }; };
function actua(t, D) {
  const seco = t < K.lluvia || t > K.vuelve;
  /* el libro: la hoja del fondo cae al cerrar */
  const c = t < K.cierra ? 0 : clamp((t - K.cierra - .1) / .62), cae = c * c * c; D.pon(hojaFondo(), { en: [0, lerp(0, 9, cae), PZ0[1]], inclina: -89.4 * cae, id: 'hoja' }); if (cae > .93) return;
  PUEBLO.forEach(([q, x, z], i) => { const u = abierta(t, i); if (u <= .004) return; const pan = q === panaderia && t > K.pan + 1; D.cosa(pan ? panaderia2() : q(), { en: [x, .5 + i * .06, z], inclina: 90 * (1 - u), id: 'pz' + i }); });
  const k = t >= K.cierra ? 1 - clamp((t - K.cierra) / .3) : 1, baja = (a, b) => muelle((t - a) / 1.1) * (t < K.pliega ? 1 : t < K.vuelve ? 1 - en01(t, K.pliega, K.pliega + .8) : muelle((t - K.vuelve - b) / 1.1)) * k;
  for (const [q, x, z, y, r] of [[solCol, 300, 735, 560, 0], [nubeCol, -300, 725, 590, .3], [nubeCol, 60, 735, 650, .5]]) { const b = baja(K.pop + 1 + r, r); if (b > .01) D.cosa(q(), { en: [x, y + (1 - b) * 420, z], alabeo: Math.sin(t * 1.1 + x) * 1.6, sombra: false }); }
  /* la nube de agua: entra despacio por la derecha, se para encima y se va */
  if (entre(t, K.nube - .4, K.sol + 4.5)) { const u = en01(t, K.nube - .4, K.nube + 5), v = en01(t, K.sol - .6, K.sol + 4.4); D.pon(nubeAgua(), { en: [lerp(980, 60, u) - v * 1250, 470 + Math.sin(t * .8) * 6, 330], esc: [1.5, 1.3, 1.2], id: 'nube' }); }
  if (cae > .72) return;
  /* la gota que avisa */
  if (entre(t, K.gota + .2, K.gota + .95)) { const s = (t - K.gota - .2) / .75; D.cosa(gotaPx(), { en: [40, 260 * (1 - s * s) + 4, 176], esc: 1.6, vuela: true, id: 'gota' }); }
  const seca = t > K.sol ? 1 - en01(t, K.sol + 1, K.cuerda + 4) : 1, M1 = en01(t, K.gota + .95, K.gota + 1.5); if (M1 > 0 && seca > .02) D.cosa(MANCHAS[0](), { en: [40, .7, 176], inclina: 90, esc: .62 * M1 * seca, grosor: 0, sombra: false });
  if (t > K.solos + 5 && seca > .02) for (let i = 0; i < 46; i++) { const x = (hsh(i, 31) - .5) * 1220, z = 0 + hsh(i, 32) * 720, t0 = i < 5 ? K.solos + 5.6 + i * 1.2 : K.lluvia + hsh(i, 33) * 13, u = en01(t, t0, t0 + 1.4); if (u <= 0 || (Math.abs(x - 10) < 120 && z > 90 && z < 380) || (x > 190 && z < 130)) continue; D.cosa(MANCHAS[i % 3](), { en: [x, .75 + i * .03, z], inclina: 90, giro: i * 40, esc: (.7 + hsh(i, 34) * 1.3) * u * seca, grosor: 0, sombra: false }); }
  if (entre(t, K.lluvia, K.sol + 1.2)) { const f = en01(t, K.lluvia, K.lluvia + 2) * (1 - en01(t, K.sol - 1, K.sol + 1)), L = (x, z, n, y = [0, 470]) => D.particulas({ tipo: 'lluvia', x, y, z, n: Math.round(n * f), tam: [1.1, 1.7], a: .85, cae: 700, col: [196, 224, 246] }); if (f > .02) { L([-600, -110], [-40, 700], 520); L([120, 600], [-40, 700], 520); L([-110, 120], [340, 700], 170); L([-110, 120], [170, 340], 90, [135, 470]); } }
  /* DOÑA DOBLEZ */
  if (t >= K.visita - .6) {
    const mira = entre(t, K.nube + .6, K.gota + 1.8) || entre(t, K.solos + 6, K.techo + 1), miedo = t > K.solos + 5.6 && t < K.sol, aletea = entre(t, K.aviso, K.pliega + 1.6) || entre(t, K.vuelve, K.vuelve + 1.8);
    const r = saltito(t, [[K.visita - .6, 520, 330], [K.visita + 1, GX, GZ], [K.techo - 1.4, GX, GZ], [K.techo - .5, 34, 238], [K.vuelve + .4, 34, 238], [K.vuelve + 1.4, 150, 216]], { giro: 90 });
    const f = { ala: aletea ? Math.floor(t * 9) % 3 : entre(t, K.visita, K.visita + 1) ? Math.floor(t * 8) % 2 : miedo ? 2 : 0 }; if (mira) f.alza = 1; if (miedo) f.gacha = 1; const tem = miedo && t < K.techo + 1 ? Math.sin(t * 38) * .9 : 0; if (t > K.dentro && t < K.sol + 1) f.alza = 1;
    D.actor('doblez', { ...r, en: [r.en[0] + tem, r.en[1], r.en[2]], esc: .76, f });
  }
  /* SKI */
  if (t < K.canto || entre(t, K.canto + 5.6, K.techo - .5)) {
    const r = t < K.canto ? ruta(t, [[-.4, -590, SZ], [5.2, -128, SZ], [7.2, -128, SZ + .1], [8, SX, SZ]], { giro: -90 }) : { en: [SX, SZ], giro: entre(t, K.pan + .3, K.nube - .5) ? 90 : -90 };
    const f = entre(t, 8.3, 11) ? { anim: 'susto' } : entre(t, K.nube + 1, K.nube + 3.6) ? { anim: 'miraArriba' } : entre(t, K.solos + 7.4, K.solos + 9.4) ? { anim: 'miraArriba' } : {}; D.actor('ski', { ...r, f, desde: t < 12 ? 8.3 : t < K.solos ? K.nube + 1 : K.solos + 7.4 });
  } else if (t < K.canto + 5.6) {   // se pone de canto y desaparece
    const s = t - K.canto, u = en01(s, 1.4, 2) * .5 + en01(s, 4.4, 5) * .5; D.actor('ski', { en: [SX, SZ], giro: -90, vuelta: { de: -90, a: 90, u: u <= .5 ? u : 1 - u }, fijo: u > .02 && u < .98, f: { anim: 'reposo', i: 0 } });
  } else if (t < K.cuerda) {   // hace de techo: se inclina hacia delante y apoya en Brusca
    const s = t - K.techo, u = clamp((s + .1) / .5), a = s < -.1 ? 0 : 41 * (u * u) - (u >= 1 ? 5 * Math.exp(-5 * (s - .4)) * Math.sin(18 * (s - .4)) : 0), sube = en01(t, K.vuelve - .4, K.vuelve + .3), r = ruta(t, [[K.techo - .5, SX, SZ], [K.techo - .1, 14, TZ]], { giro: -90 }), g = t > K.lluvia ? Math.sin(t * 7) * .5 : 0;
    D.actor('ski', { ...r, en: [r.en[0], 1, r.en[1]], anda: s < -.1, fijo: true, inclina: -(a * (1 - sube) + g), f: s < -.1 ? {} : { anim: 'reposo', i: 0 }, vuela: true });
    if (a > 20 && sube < 1) D.luz({ en: [14, 74, 176], col: [255, 196, 120], k: .42 * (1 - sube), radio: 210 });
  } else if (t >= K.cuerda) {   // tendido a secar
    const s = t - K.cuerda, bal = Math.sin(t * 1.7) * 3.2 + (t > K.mordisco ? Math.sin((t - K.mordisco) * 11) * 5 * Math.exp(-2 * ((t - K.mordisco) % 2.2)) : 0), n = t < K.mordisco ? 0 : t < K.mordisco + 2.6 ? 1 : 2; D.cosa(tendedero(), { en: [SX, 0, 262], id: 'cuerda' }); const o = { en: [SX, 27, 255], alabeo: bal, vuela: true, id: 'ski' };
    if (n) D.cosa(n === 1 ? tendido1() : tendido2(), o); else D.actor('ski', { ...o, fijo: true, giro: -90, f: { anim: 'reposo', i: 0 } }); for (const x of [-11, 11]) D.cosa(pinza(), { en: [SX + x, 186, 252] }); if (s < 9) D.particulas({ tipo: 'lluvia', x: [SX - 28, SX + 28], y: [0, 30], z: [250, 256], n: 5, tam: [1, 1.5], cae: 190, a: .8, col: [140, 180, 216] });
  }
  /* BRUSCA */
  const come = entre(t, K.pan - .4, K.nube) || entre(t, K.mordisco, K.mordisco + 4.4), B = t < K.techo - 2 ? ruta(t, [[-.4, -760, 268], [5.6, -262, 268], [16, -262, 268], [18.4, -146, 440], [K.nube, -146, 440], [K.nube + 2, -238, 268]], { giro: entre(t, 18.4, K.nube) ? 90 : -90 }) : t < K.vuelve + 1 ? ruta(t, [[K.techo - 2, -238, 268], [K.techo - .5, -74, 232], [K.vuelve + .2, -74, 232], [K.vuelve + 1, -230, 268]], { giro: -90 }) : ruta(t, [[K.vuelve + 1, -230, 268], [K.mordisco - 1.6, -230, 268], [K.mordisco - .4, -140, 272]], { giro: -90 });
  D.actor('brusca', { ...B, f: B.anda ? {} : come ? { anim: 'masticar' } : entre(t, 5.8, 7.8) ? { anim: 'olfatea' } : entre(t, 8.3, 10.6) ? { anim: 'ofendida' } : entre(t, K.techo + .3, K.vuelve) ? { anim: 'reposo', i: 0 } : {}, desde: t < 8.2 ? 5.8 : 8.3 });
  if (entre(t, K.techo + .3, K.techo + 1.1)) D.particulas({ tipo: 'polvo', x: [-80, 90], y: [2, 60], z: [200, 340], n: 30 });
}
