/* EL VALLE · exploración. El tema de SKI (re mixolidio, 6/8) sobre un paso de camino. Capas: base, peligro (algo ronda) y combate (el mismo tema, con tambores y trompas).
   Lo que enseña: un tema que cambia de voz en cada vuelta, una parte C que respira y capas que se encienden sin cambiar de canción. */
Musica.cancion('valle', { titulo: 'El valle', bpm: 84, compas: '6/8', tono: 'd mixolidio', sala: 'sala', nivel: 'normal', vol: 1,
  partes: {
    I: { ac: 'D | C | D | C' },
    A: { ac:   'D                | C,D                      | G                     | A          | D                | C                    | D7                       | A7,D',
      mel:     'd4:3 a4:2 b4:1   | c5:2 b4:1 a4:2 f#4:1     | g4:2 a4:1 b4:2 d5:1   | a4:5 r:1   | d4:3 a4:2 b4:1   | c5:2 d5:1 e5:2 c5:1  | d5:2 c5:1 a4:2 f#4:1     | g4:2 e4:1 d4:2 r:1',
      voz2:    'f#4:6            | e4:3 f#4:3               | d4:6                  | e4:6       | f#4:6            | g4:6                 | f#4:6                    | e4:3 d4:3' },
    B: { ac:   'G                | D                        | C                     | D          | G                | D                    | G,A                      | D',
      mel:     'b4:3 d5:2 b4:1   | a4:3 f#4:3               | g4:2 a4:1 c5:2 b4:1   | a4:5 r:1   | b4:3 d5:2 e5:1   | f#5:2 e5:1 d5:2 a4:1 | b4:2 g4:1 a4:2 c#5:1     | d5:5 r:1',
      voz2:    'd4:6             | d4:6                     | e4:6                  | f#4:6      | g4:6             | a4:6                 | g4:3 e4:3                | f#4:6' },
    C: { ac:   'Bm               | G                        | D                     | A          | Bm               | G                    | Em7                      | C',
      mel:     'f#4:4 b4:2       | a4:3 g4:2 r:1            | f#4:4 a4:2            | e4:4 r:2   | f#4:4 b4:2       | d5:3 b4:2 r:1        | b4:4 g4:2                | e4:4 r:2' } },
  forma: 'I A A2 B C A3 B2 C2', vuelve: 1,
  capas: {
    base: [
      { inst: 'silbido', linea: 'mel', oct: 1, v: 1, en: 'A' },
      { inst: 'violin', linea: 'mel', v: 1, en: 'A2 B2' },
      { inst: 'clarinete', linea: 'mel', v: 1, en: 'B' },
      { inst: 'flauta', linea: 'mel', oct: 1, v: .95, en: 'A3 B2' },
      { inst: 'trompa', linea: 'mel', v: .9, en: 'C C2' },
      { inst: 'cuerdas', linea: 'voz2', v: .45, pan: -.3, en: 'A2 A3 B*' },
      { inst: 'guitarra', ritmo: '..a..a', reg: 52, v: .42, pan: .3, no: 'C*' },
      { inst: 'kantele', ritmo: '135853', reg: 50, v: .42, pan: -.35, en: 'I C* A3' },
      { inst: 'contrabajo', ritmo: '1..5..', v: .62 },
      { inst: 'marco', ritmo: 'b.ra.r|b.rara', v: .5, pan: .12, no: 'C' } ],
    peligro: [
      { inst: 'spiccato', ritmo: '1.11.1', reg: 45, v: .7, pan: -.2 },
      { inst: 'cuerdas', ritmo: '5-----', reg: 50, v: .34, pan: .3, o: { trem: 9 } },
      { inst: 'timbal', ritmo: '1..1..|1...11', v: .6 } ],
    combate: [
      { inst: 'trompa', linea: 'mel', v: .8, pan: -.15, papel: 'voz', no: 'C*' },
      { inst: 'metales', ritmo: 'a..a.a', reg: 53, v: .42, pan: .25, o: { sfz: true } },
      { inst: 'tambor', ritmo: 'X..x..|X..x.x', v: .75 },
      { inst: 'caja', ritmo: '..x..x|..xoxx', v: .42, pan: .1 },
      { inst: 'redoble', ritmo: '......|......|......|...x--', v: .45 } ] } });
