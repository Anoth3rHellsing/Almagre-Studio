/* EL SAPO GIGANTE · jefe del bosque de setas. Encargo: algo enorme, húmedo y un poco ridículo que da saltos y puede aplastarte.
   La célula del bosque (1 5 3 4 2) bajada a re armónica, en 7/8 (2+2+3: carga, carga, salto y ¡plof!) y tocada por metales y fagot. La parte C es él croando: metales que se caen y tuba, sin melodía.
   Capa «fase2»: coro, campana y batería. Enciéndela con capas: { fase2: 1 } cuando pierda media vida. */
Musica.cancion('sapo', { titulo: 'El sapo gigante', bpm: 132, compas: '7/8', tono: 'd armonica', sala: 'teatro', nivel: 'pelea', vol: 1.36,
  partes: {
    I: { ac: 'Dm | Dm | Eb | A7' },
    A: { ac: 'Dm                | Dm                | Bb                | A                 | Dm                | Dm                | Gm                | A7',
      mel:   'd4:4 a4:4 f4:6    | g4:4 e4:4 d4:6    | bb3:4 f4:4 d4:6   | c#4:4 e4:4 a4:4 r:2 | d4:4 a4:4 f4:6  | g4:4 a4:4 d5:6    | bb4:4 a4:2 g4:2 d4:6 | e4:4 c#4:6 r:4' },
    B: { ac: 'Bb                | C                 | Dm                | Dm                | Eb                | Gm                | A                 | A7',
      mel:   'f4:4 bb4:4 d5:6   | e5:4 c5:4 g4:6    | f5:6 e5:4 d5:4    | a4:10 r:4         | g4:4 bb4:4 eb5:6  | d5:4 bb4:4 g4:6   | c#5:4 e5:4 a5:6   | g5:4 e5:6 r:4' },
    C: { ac: 'Dm | Eb | Dm | Eb | Gm | A7' } },
  forma: 'I A A2 B C A3 B2', vuelve: 1,
  capas: {
    base: [
      { inst: 'metales', linea: 'mel', v: 1, en: 'A*' },
      { inst: 'fagot', linea: 'mel', oct: -1, v: .6, pan: -.2, papel: 'voz', en: 'A2 A3' },
      { inst: 'trompeta', linea: 'mel', v: 1, en: 'B*' },
      { inst: 'trompa', linea: 'mel', dia: -2, v: .5, pan: .2, papel: 'voz', en: 'A3 B2' },
      { inst: 'metales', ritmo: 'A--.A-----....|..............', reg: 45, v: .75, papel: 'voz', o: { sfz: true, cae: -3 }, en: 'I C' },
      { inst: 'fagot', ritmo: '..............|1.3.5.3.1.v...', reg: 38, v: .8, papel: 'voz', en: 'C' },
      { inst: 'spiccato', ritmo: '1.1.3.1.1.3.5.', reg: 50, v: .5, pan: -.3, no: 'A C' },
      { inst: 'organo', ritmo: 'a-------------', reg: 50, v: .26, pan: .25, en: 'B*' },
      { inst: 'tuba', ritmo: '1--.1--.1---..', v: .54, no: 'C' },
      { inst: 'tambor', ritmo: 'X...x...X.....|X...x...X...x.', v: .66, no: 'C' },
      { inst: 'toms', ritmo: '..........g.m.|..........m.gg', v: .4, pan: .2, en: 'A3 B*' },
      { inst: 'timbal', ritmo: '1.......1...5.', v: .45, en: 'I C' },
      { inst: 'plato', ritmo: 'x.............|..............|..............|..............|..............|..............|..............|..............', v: .4, pan: -.2, en: 'A* B*' } ],
    fase2: [
      { inst: 'coro', ritmo: 'a-------------', reg: 53, v: .6, o: { voc: 'aa' } },
      { inst: 'campana', ritmo: '8.............|........5.....', reg: 60, v: .4, pan: .35 },
      { inst: 'caja', ritmo: '....X.......x.|....X...o.x.xx', v: .6 },
      { inst: 'charles', ritmo: 'x.o.x.o.x.o.o.', v: .3, pan: .3 },
      { inst: 'bajo', ritmo: '1.1.1.1.1.1.1.', v: .5 } ] } });
