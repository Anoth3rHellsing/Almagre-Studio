/* LAS DUNAS · otro sitio, otro modo. Re hijaz (el mi bemol y el fa sostenido lo dicen todo), laúd, flauta y darbuka en maqsum. Lo que enseña: el color sale del modo y del ritmo, no de poner más cosas. */
Musica.cancion('dunas', { titulo: 'Las dunas', bpm: 100, compas: '4/4', tono: 'd hijaz', sala: 'aire', nivel: 'normal', vol: 1.36,
  partes: {
    I: { ac: 'D | D | D | Cm' },
    A: { ac: 'D | D | Cm | D | D | D | Gm,D | D',
      mel: 'a4:4 bb4:2 a4:2 g4:2 f#4:2 g4:4 | a4:8 r:8 | c5:4 bb4:2 a4:2 c5:2 bb4:2 g4:4 | f#4:8 r:8 | a4:4 bb4:2 a4:2 g4:2 f#4:2 g4:4 | a4:4 d5:8 c5:4 | bb4:4 a4:2 g4:2 f#4:4 eb4:4 | d4:10 r:6' },
    B: { ac: 'Gm | Gm | Cm | D | Gm | Eb | Cm | D',
      mel: 'd5:6 eb5:2 d5:4 bb4:4 | g4:8 r:8 | c5:6 d5:2 c5:4 g4:4 | a4:8 r:8 | d5:6 eb5:2 d5:4 bb4:4 | bb4:4 g5:8 eb5:4 | eb5:4 d5:2 c5:2 g4:4 c5:4 | a4:6 f#4:2 a4:4 r:4' } },
  forma: 'I A A2 B A3 I2', vuelve: 1,
  capas: {
    base: [
      { inst: 'laud', linea: 'mel', v: 1, en: 'A*' },
      { inst: 'flauta', linea: 'mel', oct: 1, v: 1, en: 'B' },
      { inst: 'flauta', linea: 'mel', oct: 1, v: .55, pan: -.3, papel: 'voz', en: 'A3' },
      { inst: 'cuerdas', linea: 'mel', v: .4, pan: .35, papel: 'voz', en: 'A2' },
      { inst: 'laud', ritmo: '1.....5.1...5...', reg: 50, v: .45, pan: .3, en: 'I* B' },
      { inst: 'contrabajo', ritmo: '1.....5.8...5...', v: .6 },
      { inst: 'darbuka', ritmo: 'D.t...t.D...t.k.|D.t...t.D.kkt.k.', v: .7, pan: .1 },
      { inst: 'triangulo_metal', ritmo: 'x...m...o...m...', v: .3, pan: -.45, en: 'A2 A3 I2' },
      { inst: 'palmas', ritmo: '....x.......x...', v: .35, pan: -.25, en: 'B' } ],
    peligro: [ { inst: 'violonchelo', ritmo: '1-------------5-', reg: 50, v: .6 }, { inst: 'marco', ritmo: 'B..b..b.B..b..b.', v: .5 } ],
    combate: [ { inst: 'darbuka', ritmo: 'D.tkD.tkD.tkDktk', v: .7, pan: -.2 }, { inst: 'tambor', ritmo: 'X.....x.X.......', v: .5 }, { inst: 'spiccato', ritmo: '1.11.11.1.11.15.', reg: 50, v: .75, pan: .2 }, { inst: 'metales', ritmo: 'a.....a.........', reg: 53, v: .6, o: { sfz: true } } ] } });
