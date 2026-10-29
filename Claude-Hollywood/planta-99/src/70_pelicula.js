/* =====================================================================
   PLANTA 99 · la película: diálogos, rótulos, montaje (vertical 9:16, cuatro capítulos)
   ===================================================================== */
Object.assign(MOODS, {
  miedo: { cps: 24, every: 2, pitch: 1.14, wave: 'square', vol: .045, shake: true, dur: .045 },
  bajito: { cps: 18, every: 3, pitch: 1.05, wave: 'triangle', vol: .03, dur: .05 },
  risa: { cps: 26, every: 2, pitch: 1.2, wave: 'square', vol: .045, shake: true, dur: .04 },
});
const BOT = (o = {}) => ({ blink: false, disp: '99', ...o });
const DLG = [
  /* 1 · Planta 0 */
  { t: .4, who: 'botones', txt: 'Atención, Rejilla: hoy nadie sube.', face: BOT({ angry: true }), hold: .1 },
  { t: 3.4, who: 'botones', txt: 'Y nadie baja.', face: BOT({ angry: true }), hold: .3 },
  { t: 7.6, who: 'rosa', txt: 'Agente: hay tres mil becarios atrapados ahí dentro.', face: { wide: true }, hold: .1 },
  { t: 10.6, who: 'ramiro', txt: 'Subo.', face: { spy: true, shades: true }, hold: .2 },
  { t: 14.6, who: 'botones', mood: 'risa', txt: '¡Ji, ji! ¡Deje de pulsar todos los botones!', face: BOT({ laugh: true, lit: 'all', disp: '--' }), hold: 0 },
  { t: 17.0, who: 'botones', mood: 'risa', txt: '¡Me hace cosquillas!', face: BOT({ laugh: true, lit: 'all', disp: '--' }), hold: .2 },
  { t: 19.2, who: 'botones', txt: 'Soy Monsieur Botones.', face: BOT({ disp: '--' }), hold: 0 },
  { t: 20.8, who: 'botones', txt: 'Cuarenta años subiendo y bajando gente. Ni un «gracias».', face: BOT({ angry: true, disp: '--' }), hold: .1 },
  { t: 23.6, who: 'botones', txt: 'Hoy nadie sube.', face: BOT({ angry: true, disp: '--' }), hold: .2 },
  { t: 25.2, who: 'ramiro', txt: 'Yo subo.', face: { spy: true, shades: true }, hold: 0 },
  { t: 26.2, who: 'botones', txt: '¿A qué planta?', face: BOT({ angry: true, disp: '--' }), hold: 0 },
  { t: 27.3, who: 'ramiro', txt: 'A la 99.', face: { spy: true, shades: true }, hold: 0 },
  { t: 28.2, who: 'botones', txt: 'Ja. Ding.', face: BOT({ happy: true }), hold: .1 },
  { t: 35.2, who: 'ramiro', mood: 'bajito', txt: '...Son muchas plantas.', face: { spy: true, wide: true }, hold: .2 },
  { t: 38.8, who: 'ramiro', txt: 'Cuac.', face: { spy: true, angry: true, quack: true }, hold: .2 },
  { t: 42.0, who: 'botones', txt: '¿Por la escalera? Qué antiguo.', face: BOT({ happy: true }), hold: .1 },
  { t: 49.4, who: 'botones', txt: 'Muy bien. Le mando el ascensor.', face: BOT({ angry: true }), hold: .2 },
  { t: 52.2, who: 'botones', txt: 'Ding.', face: BOT({ happy: true }), hold: .3 },
  /* 2 · El contrapeso */
  { t: 63.2, who: 'ramiro', txt: 'Cuac.', face: { spy: true, wide: true, quack: true }, hold: 0 },
  { t: 68.2, who: 'botones', mood: 'prisa', txt: '¡Eh! ¡Eso es trampa!', face: BOT({ angry: true }), hold: .1 },
  { t: 70.6, who: 'ramiro', txt: 'Física.', face: { spy: true, shades: true }, hold: .2 },
  { t: 72.0, who: 'botones', txt: 'Muy bien. A oscuras, agente.', face: BOT({ angry: true }), hold: .2 },
  { t: 75.6, who: 'ramiro', txt: 'Mejor.', face: { spy: true }, hold: .2 },
  { t: 78.4, who: 'botones', mood: 'bajito', txt: 'Le veo, agente.', face: BOT({ disp: '--' }), hold: .1 },
  { t: 80.6, who: 'botones', mood: 'bajito', txt: 'Cada indicador es un ojo.', face: BOT({ disp: '--' }), hold: .2 },
  { t: 84.0, who: 'ramiro', txt: 'Hola.', face: { spy: true }, hold: .1 },
  { t: 85.2, who: 'botones', mood: 'prisa', txt: '¡No me salude!', face: BOT({ angry: true, disp: '--' }), hold: .2 },
  { t: 88.4, who: 'botones', txt: '¿Sabe nadar, agente?', face: BOT({ happy: true }), hold: .2 },
  { t: 90.8, who: 'ramiro', txt: '¿...Perdón?', face: { spy: true, wide: true }, hold: .1 },
  { t: 92.4, who: 'botones', mood: 'prisa', txt: '¡Bombas de la piscina, al máximo!', face: BOT({ angry: true, lit: 'all' }), hold: .2 },
  /* 3 · El agua */
  { t: 123.2, who: 'botones', mood: 'bajito', txt: '...¿Agente?', face: BOT({ wide: true }), hold: .2 },
  { t: 126.6, who: 'botones', txt: '¿Pero... flota?', face: BOT({ wide: true }), hold: .2 },
  { t: 128.6, who: 'ramiro', txt: 'Soy un pato.', face: { spy: true, shades: true }, hold: .4 },
  { t: 135.0, who: 'ramiro', mood: 'bajito', txt: '...Primo.', face: { spy: true, shades: true }, hold: .4 },
  { t: 138.0, who: 'botones', txt: 'Esto no estaba en el plan.', face: BOT({ angry: true }), hold: .2 },
  { t: 143.4, who: 'botones', mood: 'prisa', txt: '¡¿Ya no queda agua?!', face: BOT({ wide: true }), hold: .2 },
  { t: 146.8, who: 'botones', txt: 'Planta 66. Zona exprés.', face: BOT({ angry: true, disp: '66' }), hold: 0 },
  { t: 149.0, who: 'botones', txt: 'Tres ascensores. Sin frenos.', face: BOT({ angry: true, lit: [0, 1, 2], disp: '66' }), hold: .1 },
  { t: 152.2, who: 'botones', mood: 'prisa', txt: '¡Arriba!', face: BOT({ angry: true, disp: '^' }), hold: 0 },
  { t: 156.8, who: 'botones', mood: 'prisa', txt: '¡Abajo!', face: BOT({ angry: true, disp: 'v' }), hold: 0 },
  { t: 160.0, who: 'botones', mood: 'prisa', txt: '¡Frenazo!', face: BOT({ angry: true, disp: '82' }), hold: 0 },
  { t: 165.8, who: 'botones', mood: 'prisa', txt: '¡Abajo otra vez!', face: BOT({ angry: true, disp: 'v' }), hold: 0 },
  { t: 168.2, who: 'botones', mood: 'prisa', txt: '¡Quieto, pato!', face: BOT({ angry: true }), hold: .2 },
  { t: 174.4, who: 'botones', txt: 'Bienvenido a la planta 99.', face: BOT({ happy: true }), hold: .1 },
  { t: 176.6, who: 'botones', txt: 'Última parada.', face: BOT({ angry: true }), hold: .2 },
  { t: 178.4, who: 'botones', txt: 'Ding.', face: BOT({ happy: true }), hold: .2 },
  /* 4 · Planta 99 */
  { t: 182.6, who: 'botones', txt: '¿Algún último piso, agente?', face: BOT({ happy: true }), hold: .2 },
  { t: 187.6, who: 'botones', txt: 'Cuarenta años. Arriba. Abajo.', face: BOT({ angry: true }), hold: .1 },
  { t: 190.8, who: 'botones', txt: 'Y todos pulsan TODOS los botones.', face: BOT({ angry: true }), hold: .2 },
  { t: 193.8, who: 'ramiro', txt: 'Bonita gorra.', face: { spy: true, shades: true }, hold: .2 },
  { t: 195.4, who: 'botones', mood: 'prisa', txt: '¡Puertas cerrándose!', face: BOT({ angry: true, disp: '<>' }), hold: 0 },
  { t: 199.4, who: 'botones', mood: 'prisa', txt: '¡Alarma!', face: BOT({ angry: true, lit: [12] }), hold: .1 },
  { t: 203.0, who: 'botones', mood: 'risa', txt: '¡Me hace cosquillas!', face: BOT({ laugh: true, lit: 'all', disp: '--' }), hold: 0 },
  { t: 205.0, who: 'ramiro', txt: 'Cosquillas.', face: { spy: true, angry: true }, hold: .2 },
  { t: 206.6, who: 'botones', mood: 'prisa', txt: '¡No! ¡Ni se le ocurra!', face: BOT({ wide: true }), hold: 0 },
  { t: 208.0, who: 'botones', mood: 'risa', txt: '¡Ji, ji! ¡No!', face: BOT({ laugh: true, lit: 'all' }), hold: 0 },
  { t: 209.6, who: 'botones', mood: 'risa', txt: '¡Planta 7! ¡Ja, ja!', face: BOT({ laugh: true, lit: 'all', disp: '7' }), hold: 0 },
  { t: 211.2, who: 'botones', mood: 'risa', txt: '¡Planta 42! ¡Jiii!', face: BOT({ laugh: true, lit: 'all', disp: '42' }), hold: 0 },
  { t: 214.6, who: 'botones', mood: 'bajito', txt: '...Ding.', face: BOT({ off: true }), hold: .3 },
  { t: 220.2, who: 'becario', txt: '¡Gracias, señor ascensor!', face: { happy: true }, hold: .1 },
  { t: 222.4, who: 'becario', txt: '¡Gracias!', face: { happy: true }, hold: .1 },
  { t: 223.6, who: 'botones', mood: 'bajito', txt: '¿...Gracias?', face: BOT({ wide: true, blush: true }), hold: .1 },
  { t: 225.2, who: 'botones', txt: 'Nadie me había dado las gracias.', face: BOT({ happy: true, blush: true }), hold: .2 },
  { t: 228.0, who: 'ramiro', txt: 'Buenos días, Monsieur.', face: { spy: true }, hold: .3 },
  { t: 230.2, who: 'botones', txt: '¿A qué planta, agente?', face: BOT({ happy: true }), hold: .1 },
  { t: 232.2, who: 'ramiro', txt: 'A la cero.', face: { spy: true, shades: true }, hold: .1 },
  { t: 233.6, who: 'ramiro', txt: '...Y sin pulsar todos.', face: { spy: true, shades: true }, hold: .2 },
  { t: 235.6, who: 'botones', txt: 'Ji.', face: BOT({ happy: true, blush: true }), hold: .3 },
];
const LABELS = [
  { t0: 4.4, t1: 7.0, big: 'TORRE VÉRTIGO', small: 'CIUDAD REJILLA · 99 PLANTAS', col: '#ffd84a' },
];
const SEQ = [[0, t => sceneC1(t)], [C2.A, t => sceneC2(t), 'cut'], [C3.A, t => sceneC3(t), 'cut'], [C4.A, t => sceneC4(t), 'cut']];
const speakerY = d => POS[d.who] ?? 0;
const FILM = {
  DUR: C4.END, vertical: true,
  CHAPTERS: [[0, '1/4 · Planta 0'], [C2.A, '2/4 · El contrapeso'], [C3.A, '3/4 · El agua'], [C4.A, '4/4 · Planta 99'], [C4.CRED, 'Créditos']],
  fonts: ['20px "Bebas Neue"', '700 20px "Space Mono"', '20px "Space Mono"'],
  load: [['Hormigonando el hueco…', () => huecoPaint()], ['Levantando la torre…', () => { torrePaint(); vestibuloPaint(); maquinasPaint(); }], ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => filmEventsP9(), audioInit: () => filmAudioInitP9(), beds: (t, n) => filmBedsP9(t, n), fade: t => 1 - sm((t - (C4.END - 2.4)) / 2.4),
  draw(t) { POS = {}; drawSeq(t); dlgDraw(DLG, t, { anchor: d => speakerY(d) }); for (const L of LABELS) labelDraw(L, t); },
};
bootFilm();
