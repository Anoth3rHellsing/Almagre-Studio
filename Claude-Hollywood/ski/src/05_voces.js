/* =====================================================================
   SKI · LAS VOCES DE LA SERIE (ánimos de los bleeps). La velocidad (cps) tiene que coincidir con CPS de cada dialogos.py.
   Las voces de cada personaje (ELENCO[who].voz: base y onda) las da su ficha (ski.js, 10_reparto.js).
   ===================================================================== */
Object.assign(MOODS, Object.fromEntries(Object.entries({
  grito: { cps: 26, every: 2, pitch: .86, wave: 'square', vol: .06, shake: true, dur: .05 },
  bajito: { cps: 16, every: 3, pitch: 1.04, wave: 'triangle', vol: .03, dur: .05 },
  lento: { cps: 13, every: 2, pitch: .94, wave: 'sine', vol: .05, dur: .07 },
  pensar: { cps: 15, every: 2, pitch: .96, wave: 'triangle', vol: .04, dur: .06 },
  grimr: { cps: 10, every: 2, pitch: .42, wave: 'sawtooth', vol: .05, dur: .14, glide: .9 },   // piedra: muy grave y lento, casi un zumbido
  brann: { cps: 17, every: 2, pitch: .7, wave: 'triangle', vol: .055, dur: .08 },
  pim: { cps: 26, every: 2, pitch: 1.45, wave: 'square', vol: .035, dur: .035, shake: true },
  coro: { cps: 20, every: 1, pitch: 1.2, wave: 'square', vol: .05, dur: .05 },
  abuela: { cps: 14, every: 2, pitch: 1.18, wave: 'triangle', vol: .045, dur: .07, glide: .96 },   // la Seta Mayor
  pedante: { cps: 20, every: 2, pitch: 1.06, wave: 'pulse', vol: .04, dur: .04 },                // Pliego: seco, pulcro
  viejo: { cps: 12, every: 2, pitch: .6, wave: 'sawtooth', vol: .045, dur: .09 },                // el Hongo
  feriante: { cps: 28, every: 2, pitch: 1.32, wave: 'square', vol: .035, dur: .035, glide: 1.06 },   // Tenazas: rápido y chillón, de mercadillo
  seco: { cps: 18, every: 2, pitch: .9, wave: 'pulse', vol: .042, dur: .05 },                     // la Patrona: medio, plano, sin subidas
  aguijon: { cps: 9, every: 3, pitch: .5, wave: 'triangle', vol: .055, dur: .12 },               // Aguijón: muy grave y corto, dos o tres bleeps por frase
  viscoso: { cps: 14, every: 2, pitch: .56, wave: 'sine', vol: .06, dur: .13, glide: .88 },           // la Recolectora: grave, suave y lento, con un deslizamiento viscoso
  impreso: { cps: 19, every: 2, pitch: 1.0, wave: 'pulse', vol: .038, dur: .03 },                     // los funcionarios de Bajamar: monótono, de máquina de escribir
  estoque: { cps: 24, every: 2, pitch: 1.5, wave: 'square', vol: .034, dur: .025 },                   // don Estoque: agudo y cortante, en staccato
}).filter(([k]) => !MOODS[k])));
