/* EL JEFE · dos fases en la misma canción. Do menor, 3+3+2 machacón, tema grave. La capa «fase2» añade coro, campana y caja: se enciende al compás cuando el jefe pierde media vida (y Musica.ritmo(1.08) la acelera). */
Musica.cancion('jefe', { titulo: 'El jefe', bpm: 138, compas: '4/4', tono: 'c armonica', sala: 'teatro', nivel: 'pelea', vol: 1.24,
  partes: {
    I: { ac: 'Cm | Cm | Db | G7' },
    A: { ac: 'Cm | Cm | Ab | G | Cm | Cm | Fm | G',
      mel: 'c4:6 eb4:6 d4:4 | c4:6 g3:6 r:4 | ab3:6 c4:6 eb4:4 | d4:12 r:4 | c4:6 eb4:6 g4:4 | g4:4 f4:2 eb4:2 c4:8 | ab4:6 g4:2 f4:4 c4:4 | b3:6 d4:6 r:4' },
    B: { ac: 'Ab | Bb | Cm | Cm | Fm | Db | G | G7',
      mel: 'ab4:6 bb4:6 c5:4 | bb4:6 f4:6 d4:4 | eb4:6 g4:6 c5:4 | g4:12 r:4 | ab4:6 c5:6 ab4:4 | f4:6 ab4:6 db5:4 | d5:6 b4:6 g4:4 | b4:12 r:4' },
    C: { ac: 'Cm | Db | Cm | Db' } },
  forma: 'I A B A2 C B2', vuelve: 1,
  capas: {
    base: [
      { inst: 'metales', linea: 'mel', v: 1, en: 'A*' },
      { inst: 'violonchelo', linea: 'mel', oct: -1, v: .6, pan: -.15, papel: 'voz', en: 'A*' },
      { inst: 'trompeta', linea: 'mel', v: 1, en: 'B*' },
      { inst: 'trompa', linea: 'mel', dia: -2, v: .5, pan: .2, papel: 'voz', en: 'B*' },
      { inst: 'spiccato', ritmo: '1.13.31.1.13.35.', reg: 48, v: .55, pan: -.3 },
      { inst: 'tuba', ritmo: '1-....1-....1-..', v: .6 },
      { inst: 'organo', ritmo: 'a---------------', reg: 50, v: .3, pan: .25, en: 'B* C' },
      { inst: 'tambor', ritmo: 'X.....x.....x...|X.....x...x.x.x.', v: .8 },
      { inst: 'toms', ritmo: '...g..m....g..m.', v: .4, pan: .2, en: 'A2 B2 C' },
      { inst: 'timbal', ritmo: '1.....1.....5...', v: .45, en: 'I C' },
      { inst: 'plato', ritmo: 'x...............|................|................|................', v: .45, pan: -.2 } ],
    fase2: [
      { inst: 'trompeta', linea: 'mel', oct: 1, v: .7, pan: .1, papel: 'melodia', en: 'A*' },
      { inst: 'coro', ritmo: 'a---------------', reg: 65, v: .4, pan: -.2, o: { voc: 'aa' } },
      { inst: 'campana', ritmo: '8.........5.....', reg: 60, v: .4, pan: .35 },
      { inst: 'caja', ritmo: '....X..o....X.oo', v: .55 },
      { inst: 'charles', ritmo: 'xoxoxoxoxoxoxoxo', v: .28, pan: .3 },
      { inst: 'bajo', ritmo: '1.1.1.1.1.1.1.1.', v: .5 } ] } });
