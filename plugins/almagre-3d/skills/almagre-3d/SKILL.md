---
name: almagre-3d
description: Crea películas y escenas animadas en 3D en un solo HTML, solo con código (motor WebGL2 propio, sin librerías), con cámara libre, sombras, luz rebotada, agua, texturas de acuarela, personajes pixel con volumen, diálogos y sonido sintetizado. Úsalo cuando pidan un corto, tráiler, escena, intro o animación en 3D, con cámara que gira o recorre el decorado, o «como Almagre pero en 3D». Para acuarela plana, siluetas o los decorados 2D ya hechos de Almagre, usa sumi-e-canvas-film.
license: CC-BY-NC-SA-4.0
---
# Almagre 3D

Versión **1.0.10** · Una película = un objeto `FILM` + escenas. Todo es función de `t`. 1 unidad = 1 cm, **x** derecha, **y** arriba (suelo 0), **z** hacia el fondo, grados.

## Qué leer (y qué no)
| Vas a… | Lee | ≈ tokens |
|---|---|---|
| Empezar cualquier cosa | este archivo y `assets/plantilla/src/` (la demo: 5 tomas, 2 escenas) | 2 k + 5 k |
| Construir, iluminar, animar, mover la cámara | `references/API.md` | 4 k |
| Una función concreta | `python scripts/api.py NOMBRE` (o `--busca palabra`, `--elenco`) | 0,2 k |
| Montar una escena que se vea bien | `references/ESCENA.md` | 1,5 k |
| Algo se ve raro o va lento | `python scripts/lecciones.py síntoma` | 0,5 k |
| Tocar el motor o entender cómo calcula | `references/CALCULO.md` | 2 k |

**No leas enteros** `motor/` ni `references/LECCIONES-2D.md` (100 k tokens): se consultan con los scripts.

## Procedimiento
1. **Guion por tiempos.** Lista de tomas: segundo, escena, qué pasa, qué plano, quién habla. Si el encargo es abierto, decide tú y dilo en una frase.
2. **Copia la plantilla** y vacía `src/`: `cp -r assets/plantilla mi-pelicula`. Un archivo por escena (`src/20_….js`) y `src/90_pelicula.js` con `FILM` y `bootFilm()`.
3. **Escena en gris → plano en texto.** Volúmenes con medidas reales, sin adornos. `verifica.py . --planta ID` dibuja la planta en texto: comprueba ahí que nada se cruza antes de gastar una imagen.
4. **Cámaras.** `encuadra()` para cualquier plano con personajes (no atraviesa muros, sirve en vertical y deja sitio al diálogo); `travel()` y `orbita()` para los recorridos.
5. **Luz, materiales y utilería.** Sigue `ESCENA.md`. Interiores con `gi: true`.
6. **Verifica con una orden:** `python scripts/verifica.py mi-pelicula`. Arregla fallos y avisos **antes** de mirar imágenes; luego mira `dist/hoja.jpg` (una sola imagen). Para un detalle: `--t 6.2`. Repite.
7. **Entrega** `dist/<nombre>.html` (funciona sin conexión), o `-artifact.html` para publicarlo. Vídeo: `python scripts/video.py dist/x.html` (`--vertical` para 9:16).

## Esqueleto
```js
escena('cuarto', { gi: true,
  monta(p) { p.suelo({ x: [-200, 200], z: [-100, 400], mat: M3.parque() });          // lo quieto, una vez
    p.muro({ de: [-200, 400], a: [200, 400], alto: 260, mat: M3.yeso(), huecos: [{ u: [130, 270], y: [90, 210] }] }); },
  luz: t => ({ sol: { az: 20, el: 30, k: 4 }, cielo: { k: 3 }, haz: 1 }),
  vivo(t, D) { D.actor('teo', ruta(t, [[0, -120, 150], [3, 40, 220]])); } });         // lo que se mueve, cada cuadro
const FILM = { titulo: 'Cuarto', DUR: 6,
  tomas: [{ t0: 0, escena: 'cuarto', camara: t => travel(t, [[0, { ojo: [0, 150, -90], mira: [0, 80, 300] }], [3, { ojo: [40, 110, -40], mira: [0, 70, 300] }]]) },
          { t0: 3, escena: 'cuarto', camara: t => encuadra('cuarto', 3.5, ['teo'], { plano: 'medio', angulo: 20 }) }],
  dialogos: [{ t: 3.4, who: 'teo', txt: 'Hola.' }] };
bootFilm();
```

## Reglas que no se rompen
- **Función de `t`.** Nada de contadores ni `Math.random()` al dibujar (`mulberry32(semilla)` sí). `verifica.py` lo comprueba.
- **Lo quieto en `monta`, lo que se mueve en `vivo`.** Las piezas se crean fuera de `vivo`: crearlas en cada cuadro las sube a la gráfica cada vez.
- **Lo repetido, con `siembra`** (una llamada para miles).
- **El muro mira a la derecha de quien camina de `de` a `a`.** Si no se ve, invierte los puntos.
- **Voz:** `mood` es normal, prisa, tecnico, sueno o agotado. Posturas (`f`): happy, blink, sleep, tired, wide, blush, legL/legR; no todos los personajes las tienen todas (`api.py --busca mouthO`). La boca se mueve sola al hablar.
- **`motor/` no se edita** en una película: los nombres repetidos los caza `build.py`; cámbialos en `src/`.
- **Nada de marcas, personas reales ni personajes ajenos.** El elenco de Almagre está en `api.py --elenco`; un personaje nuevo se hace con `voxeles(cuadrícula, paleta)`.
- **Di lo que no has podido comprobar:** un navegador sin gráfica no mide los fotogramas por segundo reales, y nadie ha escuchado el sonido hasta que alguien lo escucha.
- **Al terminar**, si aprendiste algo que no está en `lecciones.py`, propón añadirlo a `references/LECCIONES.md` (sin datos personales y enseñando antes el texto).
