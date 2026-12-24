/* EL BOSQUE DE SETAS · exploración. Encargo: pasear entre setas gigantes, curiosidad y una pizca de «esto no es normal»; se oye mucho rato.
   LA CÉLULA DEL JUEGO: fa · do · la · si · sol (1 5 3 #4 2: salto de quinta, caída y la cuarta lidia que brilla). En 5/4 (3+3+6 y 6+2). El sapo la lleva a re armónica y al grave; la subida de nivel la lanza hacia arriba.
   Capas: base, peligro (te han visto) y combate (te atacan: mismo tempo, tambores, ostinato y trompas con el tema). */
Musica.cancion('setas', { titulo: 'El bosque de setas', bpm: 108, compas: '5/4', tono: 'f lidio', sala: 'aire', nivel: 'normal', vol: 1.08,
  partes: {
    I: { ac: 'F | G/F' },
    A: { ac:  'F:12,G/F:8                 | F                | Dm7:12,G:8               | C              | F:12,G/F:8                 | Am                    | G:12,C:8                  | F:12,G/F:8',
      mel:    'f4:3 c5:3 a4:6 b4:6 g4:2   | a4:12 r:8        | d4:3 a4:3 f4:6 g4:6 b4:2 | c5:14 r:6      | f4:3 c5:3 a4:6 b4:4 d5:4   | e5:8 d5:2 c5:2 a4:8   | b4:3 d5:3 b4:6 c5:4 g4:4  | a4:3 g4:3 f4:8 r:6',
      eco:    'r:20                       | r:10 f5:3 c6:3 a5:4 | r:20                  | r:10 g5:3 e5:3 c5:4 | r:20                  | r:20                  | r:20                      | r:12 b5:3 d6:3 r:2' },
    B: { ac:  'Am             | Em             | F                  | G              | Dm                  | Em                | F:12,G:8                 | C',
      mel:    'e5:12 d5:4 c5:4 | b4:12 g4:4 r:4 | a4:6 c5:6 f5:4 e5:4 | d5:14 r:6     | f5:12 e5:4 d5:4     | e5:6 b4:6 g4:8    | a4:6 c5:6 d5:4 b4:4      | c5:14 r:6',
      voz2:   'c5:20          | g4:20          | f4:12 a4:8         | b4:14 r:6      | a4:12 g4:4 f4:4     | g4:12 e4:8        | f4:12 g4:8               | e4:14 r:6' },
    C: { ac:  'Dm7            | Eb/D           | Dm7                | G7',
      mel:    'a4:12 c5:8     | bb4:14 r:6     | a4:12 f4:8         | b4:14 r:6' } },
  forma: 'I A B C A2 B2', vuelve: 1,
  capas: {
    base: [
      { inst: 'ocarina', linea: 'mel', v: 1, en: 'A' },
      { inst: 'clarinete', linea: 'mel', v: 1, en: 'B' },
      { inst: 'vibrafono', linea: 'mel', v: .95, en: 'C' },
      { inst: 'flauta', linea: 'mel', oct: 1, v: .9, en: 'A2' },
      { inst: 'ocarina', linea: 'mel', v: .55, pan: -.25, papel: 'voz', en: 'A2' },
      { inst: 'violin', linea: 'mel', v: 1, en: 'B2' },
      { inst: 'celesta', linea: 'eco', v: .5, pan: .4 },
      { inst: 'cuerdas', linea: 'voz2', oct: -1, v: .4, pan: -.3, en: 'B2' },
      { inst: 'marimba', ritmo: '1..5..8...5.3...5...|1..5..8...5.9...8...', reg: 48, v: .4, pan: .32, no: 'C' },
      { inst: 'pizz', ritmo: '......a.........a...', reg: 53, v: .34, pan: -.35, en: 'A* B2' },
      { inst: 'colchon', ritmo: 'a-------------------', reg: 48, v: .3, en: 'I C' },
      { inst: 'contrabajo', ritmo: '1...........5...v...', v: .6, no: 'C' },
      { inst: 'madera', ritmo: 'g.....x.....g...a...|g.....x.....g.....oa', v: .3, pan: .2, no: 'C I' },
      { inst: 'madera', ritmo: '..............a..o..|.......o............', v: .3, pan: -.5, en: 'I C' },
      { inst: 'marco', ritmo: 'b.....r.....b...r...', v: .38, en: 'A2 B2' } ],
    peligro: [
      { inst: 'cuerdas', ritmo: '5-------------------', reg: 50, v: .6, pan: .3, o: { trem: 10 } },
      { inst: 'spiccato', ritmo: '1..1..1.....1...1...', reg: 50, v: .75, pan: -.2 },
      { inst: 'timbal', ritmo: '1...........1.......|1...........1...1.1.', v: .7 } ],
    combate: [
      { inst: 'trompa', linea: 'mel', oct: -1, v: .6, pan: -.15, papel: 'voz' },
      { inst: 'spiccato', ritmo: '1.11.11.11.11.1.1.15', reg: 45, v: .68, pan: .25 },
      { inst: 'metales', ritmo: 'A.....a.....A.......|A.....a.....A...a...', reg: 53, v: .55, pan: .2, o: { sfz: true } },
      { inst: 'tambor', ritmo: 'X.....x.....X...x...|X.....x..x..X...x.x.', v: .9 },
      { inst: 'caja', ritmo: '......x.........x...|......x.....o...x.xx', v: .5, pan: .1 },
      { inst: 'charles', ritmo: 'x.o.x.o.x.o.x.o.x.o.', v: .28, pan: -.3 } ] } });
