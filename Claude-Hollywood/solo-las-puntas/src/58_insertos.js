/* =====================================================================
   SOLO LAS PUNTAS · LOS INSERTOS: escenas que se meten en medio sin retocar los tiempos de las de antes
   Cada inserto entra en el tiempo «viejo» A (el de las escenas originales) y dura D; las escenas de después siguen con su tiempo viejo.
   realOf(viejo) → tiempo real; nkWhere(real) → o el tiempo viejo, o el inserto y su tiempo local (base + lo que lleva).
   Los diálogos, los rótulos, los capítulos y el sonido de las escenas viejas se pasan a tiempo real con realOf; los de cada inserto,
   desde su tiempo de diseño (base) a su comienzo real.
   ===================================================================== */
const DLG_TORTUGA = [
  { t: NKX.ROCA, who: 'ramiro', mood: 'tecnico', txt: '¿...Una roca?', face: { spy: true }, hold: .3 },
  { t: NKX.ROSA, who: 'rosa', txt: 'Es la Tortuga del barrio, agente. Hiberna. No la despierte.', face: {}, hold: .3 },
  { t: NKX.DIEZ, who: 'ramiro', mood: 'tecnico', txt: '...Diez.', face: { spy: true }, hold: .3 },
  { t: NKX.LARGA, who: 'rosa', mood: 'prisa', txt: 'Larga historia, agente. ...¡Corra!', face: {}, hold: .2 },
  { t: NKX.NOCHES, who: 'ramiro', mood: 'tecnico', txt: '...Buenas noches.', face: { spy: true, shades: true }, hold: .5 },
  { t: NKX.NO, who: 'ramiro', mood: 'tecnico', txt: '...No.', face: { spy: true, shades: true }, hold: .4 },
  { t: NKX.BUENO, who: 'ramiro', mood: 'tecnico', txt: '...Bueno.', face: { spy: true, shades: true }, hold: .3 },
  { t: NKX.TIENE, who: 'rosa', txt: 'Agente... ¿eso es un perro?', face: {}, hold: .2 },
  { t: NKX.NOMBRE, who: 'ramiro', mood: 'tecnico', txt: 'Cachupín.', face: { spy: true, shades: true }, hold: .5 },
];
const NK_INSERTS = [
  { A: 56.4, base: 0, D: NKNT.END, nombre: 'Las noticias', scene: sceneNoticias, events: evNoticias, dlg: DLG_NOTICIAS, bed: 56.3 },
  { A: 95.6, base: 0, D: NKCI.END, nombre: 'La cita', scene: sceneCita, events: evCita, dlg: DLG_CITA, bed: 95.5 },
  { A: 95.6, base: NKX.A, D: NKX.END - NKX.A, nombre: 'La tortuga y los quiltros', scene: sceneTortuga, events: filmEventsTortuga, dlg: DLG_TORTUGA, bed: 95.5 },
  { A: 136.8, base: 0, D: NKMO.END, nombre: 'Treinta años de puntas', scene: sceneMotivo, events: evMotivo, dlg: DLG_MOTIVO, bed: 136.7 },
  { A: 189.6, base: 0, D: NKTA.END, nombre: 'La tarjeta', scene: sceneTarjeta, events: evTarjeta, dlg: DLG_TARJETA, bed: 189.5 },
  { A: 219.8, base: 0, D: NKCO.END, nombre: 'La condena', scene: sceneCondena, events: evCondena, dlg: DLG_CONDENA, bed: 208 },
  { A: 240.0, base: 0, D: NKPC.END, nombre: 'Poscréditos', scene: scenePoscreditos, events: evPoscreditos, dlg: DLG_POSCREDITOS, bed: 208 },
];
{ let acc = 0; for (const I of NK_INSERTS) { I.start = I.A + acc; acc += I.D; } }
const NK_TOTAL = NK_INSERTS.reduce((a, I) => a + I.D, 0);
const realOf = o => o + NK_INSERTS.reduce((a, I) => a + (I.A <= o ? I.D : 0), 0);
function nkWhere(t) { let acc = 0; for (const I of NK_INSERTS) { if (t < I.start) return { old: t - acc }; if (t < I.start + I.D) return { ins: I, local: t - I.start + I.base }; acc += I.D; } return { old: t - acc }; }
const insToReal = (I, td) => td - I.base + I.start;
