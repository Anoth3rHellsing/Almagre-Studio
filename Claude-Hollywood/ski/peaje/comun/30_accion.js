/* PEAJE · lo que hacen los actores en las partes comunes. K son los tiempos (cada corto tiene los suyos) */
const en01 = (t, a, b) => sm(clamp((t - a) / (b - a))), entre = (t, a, b) => t >= a && t < b;
const PX_T = 62, PZ = 232;   // dónde se planta el trasgo
/* la barrera: baja (0) o arriba (1) */
const barrera = (D, u) => D.cosa(brazoB(), { en: [104, 104, 334], alabeo: ARRIBA * (180 - 84 * u), id: 'brazo', sombra: false });
/* la regla en la mano del trasgo: de pie en reposo, tumbada al medir */
const llevaRegla = (D, x, z, u = 0, y = 62) => D.cosa(regla(), { en: [lerp(x + 26, x - 74, u), lerp(y, 84, u), z - 3], alabeo: ARRIBA * lerp(84, 0, u), id: 'regla', sombra: false });
/* del principio a «Un momento»: igual en los dos */
function accionInicio(t, D) {
  D.actor('ski', { ...ruta(t, [[.4, -900, 226], [5.4, -108, 226]], { giro: -90 }), f: entre(t, 16.6, 18.2) ? { anim: 'miraArriba' } : entre(t, 22.2, 24.6) ? { anim: 'piensa' } : entre(t, 24.6, 26.4) ? { anim: 'mano' } : {}, desde: t > 24 ? 24.6 : t > 20 ? 22.2 : 16.6 });
  D.actor('brusca', { ...ruta(t, [[.4, -1090, 262], [6.2, -268, 262]], { giro: -90 }), f: t > 7 ? { anim: 'masticar' } : {} });
  const u = en01(t, 14.6, 15.2) * (1 - en01(t, 22, 22.6)), x = PX_T - 8 * u;
  D.actor('trasgo2', { en: [x, PZ], giro: 90 }); llevaRegla(D, x, PZ - 14, u); barrera(D, 0);
}
/* Brusca se lleva la regla: s segundos desde que alarga el cuello */
/* el cruce del puente y el ogro. c = segundos desde que empieza */
function accionPuente(t, D, c, fin, emp) {
  if (K.hondo2D) for (let i = 0; i < 8; i++) D.cosa(cuerda(), { en: [-760 + i * 190, 5, 334], sombra: false });   /* en 2D, solo lo de vivo() se dibuja delante de la tabla que pisa */
  const s = t - c, r = ruta(t, [[c - 1, -900, 262], [c + 6.6, 390, 262]], { giro: -90 });
  if (!fin || s < fin) D.actor('ski', { ...r, f: entre(s, 14.2, 16.8) ? { anim: 'miraArriba' } : {}, desde: c + 14.2 });
  if (!emp || s < emp) D.actor('brusca', { ...ruta(t, [[c - 1, -1090, 290], [c + 7.4, 210, 290]], { giro: -90 }), f: s > 7.4 ? { anim: 'mirar' } : {} });
  D.actor('ogro', { en: [560, 268], giro: 90 }); D.cosa(vara(), { en: [500, 5, 262], id: 'vara', sombra: false });
}
/* la otra orilla: la regla aparece donde no debía */
function accionOrilla(t, D, d) {
  const s = t - d, x = 1180, corre = s > 6.4;
  D.actor('ski', { ...(corre ? ruta(t, [[d + 6.4, x, 262], [d + 9.4, x + 1300, 262]], { corre: true }) : { en: [x, 262], giro: entre(s, 2.6, 6.2) ? 90 : -90 }), f: corre ? {} : entre(s, 1.2, 2.4) ? { anim: 'escucha' } : {}, desde: d + 1.2 });
  const b = corre ? ruta(t, [[d + 6.6, x - 175, 246], [d + 9.6, x + 1150, 246]], { corre: true }) : { en: [x - 175, 246], giro: -90 }, e = b.en;
  D.actor('brusca', { ...b, f: corre ? {} : { anim: 'masticar' } }); D.cosa(reglaRota(), { en: [e[0] + 66, 84 + (corre ? Math.abs(Math.sin(t * 13)) * 5 : Math.sin(t * 9) * 2.5), e[1] - 3], alabeo: ARRIBA * (14 + Math.sin(t * 9) * 5), id: 'rota', sombra: false });
}
const hojasTarde = (D, x = 0) => D.particulas({ tipo: 'hojas', x: [x - 900, x + 900], y: [0, 460], z: [60, 900], n: 34 });
