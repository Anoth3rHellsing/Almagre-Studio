---
name: almagre-musica
description: "Compone música original para juegos, vídeos y películas solo con código (WebAudio, sin muestras ni librerías) y la mide antes de entregarla: canciones con tema, forma y bucle sin costura, capas que se encienden con el peligro o el combate, cambios al compás, remates (victoria, objeto, derrota) y exportación a WAV/OGG. Úsalo cuando pidan música, banda sonora, tema, canción, bucle, ambiente musical, jingle, música de combate, de pueblo, de mazmorra o de jefe, o cuando la música de un juego suene a pitidos, canse o corte mal. También el sonidito de subir de nivel o de encontrar un objeto. Para efectos sin notas (pasos, golpes) no hace falta."
license: CC-BY-NC-SA-4.0
---
# Almagre Música

Versión **1.0.0** · Una canción son datos: acordes, líneas en texto y pistas por capas. El motor la toca en directo o la graba. **No puedes oírla:** por eso aquí todo se comprueba, se mide y se dibuja.

## Qué leer
| Vas a… | Lee | ≈ tokens |
|---|---|---|
| Componer cualquier cosa | este archivo, `references/CANCION.md` y los ejemplos de `assets/plantilla/src/` que se parezcan a tu encargo: lugar con capas `10_valle.js` o `45_setas.js` (5/4), jefe con segunda fase `70_jefe.js` o `75_sapo.js` (7/8), remates `80_remates.js` | 2 k + 2 k + 1 k cada uno |
| Que suene a algo y no a relleno (melodía, acordes, ritmos por lugar) | `references/COMPONER.md` | 3 k |
| Elegir instrumentos | `references/INSTRUMENTOS.md` (tabla) | 1,5 k |
| Ponerla en un juego (capas, director, cambios, exportar) | `references/JUEGO.md` | 2 k |
| Arreglar un aviso, un volumen o algo que suena raro | `references/MEZCLA.md` | 2 k |

No leas `motor/`: no hace falta para componer.

## Procedimiento
1. **Encargo en una frase por canción:** dónde suena, qué siente quien juega, qué hace (pasear, pelear, leer), cuánto rato se oye. Si falta algo, decídelo tú y dilo. Si no sabes con qué motor está hecho el juego, entrega la versión web y los OGG.
2. **El tema antes que nada.** Un gancho de 3–6 notas que se pueda silbar. Si el personaje o el juego ya tiene tema, sácalo de ahí: las demás canciones lo citan (en menor, a otra velocidad, solo el arranque).
3. **Empieza el proyecto:** `python scripts/nueva.py mi-musica` (motor y constructor, sin canciones; `--con valle,remates` trae ejemplos). Un archivo por canción en `src/`: `10_bosque.js`, `20_jefe.js`…
4. **Escribe por este orden:** acordes de A → melodía de A → B que contraste → forma → bajo → ritmo → acompañamiento → una voz secundaria → capas. Pasa `python scripts/verifica.py mi-musica --rapido` (dos segundos) en cuanto haya algo escrito.
5. **Mide:** `python scripts/verifica.py mi-musica --solo ID`. Arregla los FALLOS, y los avisos salvo que sean a propósito.
6. **Mira `dist/ver/ID.png`** y, si tiene capas, `ID-todo.png`. La melodía (ámbar) tiene que dibujar una línea reconocible y verse también en el espectro de abajo; las secciones tienen que distinguirse entre sí.
7. **Iguala** con `--iguala`: lleva a su nivel las canciones que estén fuera, escribe su `vol` y mide ya con él. Lo que esté dentro no lo toca. Si es para un juego web, escribe `src/90_juego.js` con el `DIRECTOR` y pasa `--vivo`.
8. **Entrega** `dist/musica.html` (el reproductor, para que alguien la oiga) y lo que pida el juego. Web: `dist/musica-juego.js`. Godot: `python scripts/exporta.py mi-musica --godot`, que deja `dist/godot/` lista para copiar. Otros motores: `exporta.py --capas --ogg`. Di qué no has podido comprobar.

## Una canción entera
```js
Musica.cancion('molino', { titulo: 'El molino', bpm: 96, compas: '4/4', tono: 'g mayor', nivel: 'normal', sala: 'sala', vol: 1,
  partes: {                                   // 16 pasos por compás en 4/4 (semicorcheas). Cada compás tiene que sumar justo
    A: { ac:  'G              | Em                  | C                    | D7',
         mel: 'd5:6 b4:2 g4:8 | e5:4 d5:2 b4:2 g4:8 | e4:4 g4:4 c5:6 b4:2  | a4:12 r:4' },
    B: { ac:  'C              | G                   | Am                   | D7',
         mel: 'e5:8 c5:8      | d5:12 r:4           | c5:4 b4:4 a4:4 e5:4  | f#5:8 r:8' } },
  forma: 'A A2 B A3 B2', vuelve: 0,           // A2 es la parte A otra vez, con otras pistas
  capas: {
    base: [                                   // la primera capa suena de entrada
      { inst: 'clarinete', linea: 'mel', en: 'A A3 B' }, { inst: 'violin', linea: 'mel', en: 'A2 B2' },
      { inst: 'flauta', linea: 'mel', oct: 1, v: .5, pan: -.3, papel: 'voz', en: 'A3 B2' },
      { inst: 'guitarra', ritmo: '..a...a...a...a.', v: .45, pan: .3 },
      { inst: 'contrabajo', ritmo: '1.......5.......', v: .6 },
      { inst: 'marco', ritmo: 'b.....r.a.....r.', v: .4, no: 'A' } ],
    combate: [ { inst: 'tambor', ritmo: 'X.....x.x.......', v: .8 }, { inst: 'spiccato', ritmo: '1.11.11.1.11.15.', reg: 43, v: .6 } ] } });
```

## Reglas que no se rompen
- **Primero una melodía.** Acordes más percusión no es una canción. Si es ambiente, `ambiente: true`, y aun así algo tiene que pasar.
- **Nada se repite igual.** Cada vuelta de una parte cambia de instrumento, gana una voz o pierde la batería.
- **El silencio se escribe.** Frases que acaban en nota larga o silencio, y una sección con menos pistas.
- **Cuatro papeles, y cada uno en su sitio:** melodía al centro y arriba, bajo al centro, acompañamiento a los lados y por debajo de la melodía, percusión. `v` de cada uno: melodía 1, bajo .6, acompañamiento .25–.5, percusión .3–.8.
- **Un sitio, un color:** un modo, un compás y un instrumento protagonista por lugar. Dos canciones del mismo juego no comparten los tres.
- **El bucle no acaba en la tónica:** el último compás empuja hacia el primero.
- **Para bajar un pasaje, quita pistas.** Bajar `v` a todo apenas se nota.
- **Los volúmenes se miden, no se adivinan.** `cal` no se toca; `vol` lo pone `--iguala`, y solo se retoca a mano dentro de su nivel.
- **Música original.** Nada de melodías de otros, ni «parecida a» una canción concreta nota por nota. Si piden el estilo de alguien, toma tempo, instrumentos y ambiente.
- **El argumento de las series no está aquí.** Si es para SKI o Ramiro Lagos, usa su tema (el de SKI está en `src/10_valle.js`, parte A) sin inventar secretos ni finales.
- **Di que nadie la ha oído.** Medida no es escuchada: señala qué canción y qué segundo conviene oír primero.
