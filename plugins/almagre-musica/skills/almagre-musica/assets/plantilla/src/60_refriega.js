/* LA REFRIEGA · combate con canción propia. El arranque del tema de SKI (re · la · si) puesto en menor y a toda prisa. Lo que enseña: un ostinato que empuja, melodía de metales con sitio, y una parte C sin melodía para que descanse el oído. */
Musica.cancion('refriega', { titulo: 'La refriega', bpm: 152, compas: '4/4', tono: 'd menor', sala: 'sala', nivel: 'pelea', vol: 1.44,
  partes: {
    I: { ac: 'Dm | Dm | Bb | A7' },
    A: { ac: 'Dm | F | Gm | A | Dm | C | Dm | A7,Dm',
      mel: 'd4:6 a4:6 bb4:4 | c5:4 bb4:2 a4:2 f4:8 | g4:6 a4:6 bb4:4 | a4:12 r:4 | d4:6 a4:6 bb4:4 | c5:4 d5:4 e5:4 c5:4 | d5:6 c5:2 a4:4 f4:4 | g4:4 e4:4 d4:4 r:4' },
    B: { ac: 'Bb | C | Dm | Dm | Bb | C | A | A7',
      mel: 'f5:6 d5:2 bb4:8 | g5:6 e5:2 c5:8 | a5:4 g5:2 f5:2 a5:4 f5:4 | d5:12 r:4 | f5:6 d5:2 bb4:8 | g5:6 e5:2 c5:8 | e5:4 c#5:4 a4:4 c#5:4 | e5:12 r:4',
      voz2: 'd4:16 | e4:16 | f4:16 | a4:12 r:4 | d4:16 | e4:16 | c#4:16 | g4:12 r:4' },
    C: { ac: 'Dm | Eb | Dm | Eb | Gm | Gm | A7 | A7' } },
  forma: 'I A A2 B C A3 B2', vuelve: 1,
  capas: {
    base: [
      { inst: 'trompa', linea: 'mel', v: 1, en: 'A A3' },
      { inst: 'trompeta', linea: 'mel', v: .95, en: 'A2 B*' },
      { inst: 'violin', linea: 'mel', oct: 1, v: .6, pan: -.25, en: 'A3 B2' },
      { inst: 'trompa', linea: 'voz2', v: .45, pan: .2 },
      { inst: 'spiccato', ritmo: '1.11.11.1.11.15.', reg: 50, v: .5, pan: -.3 },
      { inst: 'cuerdas', ritmo: 'a-------a-------', reg: 53, v: .26, pan: .3, en: 'A2 A3 B*' },
      { inst: 'fagot', ritmo: '1...3.1.5...3...|1.......v.......', reg: 38, v: .75, papel: 'voz', en: 'C' },
      { inst: 'bajo', ritmo: '1..1..1.1..1..5.', v: .58 },
      { inst: 'bombo', ritmo: 'x.....x.x.......|x.....x.x...x...', v: .62, no: 'I C' },
      { inst: 'caja', ritmo: '....x.......x...|....x..o....x.oo', v: .55, no: 'I C' },
      { inst: 'charles', ritmo: 'x.o.x.o.x.o.x.o.', v: .3, pan: .25, no: 'I' },
      { inst: 'tambor', ritmo: 'X.......x...x...', v: .55, en: 'I C' },
      { inst: 'redoble', ritmo: '................|................|................|........x-------', v: .4 },
      { inst: 'plato', ritmo: 'x...............|................|................|................|................|................|................|................', v: .45, pan: -.2, en: 'A A3 B*' } ],
    apuro: [ { inst: 'cuerdas', ritmo: '5---------------', reg: 74, v: .3, pan: -.4, o: { trem: 12 } }, { inst: 'timbal', ritmo: '1.1.....1.1.1...', v: .5 }, { inst: 'yunque', ritmo: '....x.......x...', v: .3, pan: .35 } ] } });
