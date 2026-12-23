---
name: almagre-2d
description: "Crea películas, cortos, intros y escenas animadas en pixel art 2D con profundidad, en un solo HTML y solo con código (Canvas 2D, sin librerías): el estilo de las series SKI y Ramiro Lagos, con decorados en perspectiva, personajes pixel animados, luz y noche, agua, bocadillos con carácter y sonido de 8 bits. Úsalo cuando pidan pixel art, estilo retro, 8 o 16 bits, videojuego clásico, SKI o Ramiro Lagos. Si los personajes son planos pero el mundo debe ser 3D (estilo Paper Mario), usa almagre-2-5d; todo en 3D, almagre-3d; acuarela, tinta o papel, sumi-e-canvas-film."
license: CC-BY-NC-SA-4.0
---
# Almagre 2D

Versión **1.0.1** · Una película = un objeto `FILM` + escenas. Todo es función de `t`. 1 unidad = 1 cm, **x** derecha, **y** arriba (suelo 0), **z** hacia el fondo. Las escenas se escriben igual que en Almagre 2.5D: un mismo archivo sirve en las dos.

## Qué leer (y qué no)
| Vas a… | Lee | ≈ tokens |
|---|---|---|
| Empezar cualquier cosa | este archivo y `assets/plantilla/src/` (la demo: 3 escenas, 6 tomas) | 1,5 k + 4 k |
| Montar una escena que se vea bien, o dibujar una pieza | `references/ESCENA.md` | 1,5 k |
| Elegir personajes y animaciones | `references/PERSONAJES.md` | 0,8 k |
| Todas las funciones | `references/API.md` | 4 k |
| Una función concreta | `python scripts/api.py NOMBRE` (o `--busca palabra`, `--elenco`) | 0,2 k |

**No leas `motor/` entero** (0,8 MB): se consulta con `api.py`.

## Procedimiento
1. **Guion por tiempos.** Lista de tomas: segundo, escena, qué pasa, qué plano, quién habla. Si el encargo es abierto, decide tú y dilo en una frase.
2. **Copia la plantilla** (`cp -r assets/plantilla mi-pelicula`) y vacía `src/`: un archivo por escena y `src/90_pelicula.js` con `FILM` y `bootFilm()`.
3. **Elige el acabado:** `pixel: 2.6` (todo píxel, serie SKI) o `pixel: 0` (decorado pintado, serie de Ramiro Lagos).
4. **Escenas** siguiendo `ESCENA.md`: planta, tres profundidades, luz, cosas, aire.
5. **Verifica con una orden:** `python scripts/verifica.py mi-pelicula`. Arregla fallos y avisos **antes** de mirar imágenes; luego mira `dist/hoja.jpg`. Un cuadro grande: `--t 6.2`. Repite. Si va a verse en el móvil, también `--vertical`.
6. **Entrega** `dist/<nombre>.html` (funciona sin conexión) o `-artifact.html` para publicarlo. Vídeo: `python scripts/video.py dist/x.html` (`--vertical` para 9:16).

## Esqueleto
```js
escena('plaza', {
  monta(p) {                                                                            // lo quieto, una vez
    p.suelo({ x: [-3000, 3000], z: [-600, 2950], mat: M.adoquin() }).fondo('montes', { z: 3000, alto: 900, color: [110, 128, 170] });
    p.casa({ en: [-300, 420], ancho: 340, alto: 300, luz: .5 }).cosa('arbol', { en: [20, 460] }).cosa('farol', { en: [120, 330] }).cosa('hierba', { en: [60, 90] }); },
  luz: t => horaLuz(19, { focos: [{ en: [120, 230, 290], k: 1.4, radio: 450 }] }),
  vivo(t, D) { D.actor('ski', ruta(t, [[0, -300, 220], [3, 40, 220]])); D.particulas({ tipo: 'hojas' }); } });   // lo que se mueve, cada cuadro
const FILM = { titulo: 'Plaza', DUR: 7, pixel: 2.6,
  tomas: [{ t0: 0, escena: 'plaza', camara: t => travel(t, [[0, { ojo: [-200, 150, -480], mira: [-160, 140, 300], fov: 38 }], [3, { ojo: [40, 150, -420], mira: [40, 140, 300], fov: 38 }]]) },
          { t0: 3.4, escena: 'plaza', camara: t => encuadra('plaza', 4, ['ski'], { plano: 'medio' }) }],
  dialogos: [{ t: 3.8, who: 'ski', txt: 'Hola.' }] };
bootFilm();
```

## Reglas que no se rompen
- **Función de `t`.** Nada de contadores ni `Math.random()` al dibujar (`mulberry32(semilla)` sí). Nunca `ctx.filter` en cada cuadro.
- **Lo quieto en `monta`, lo que se mueve en `vivo`.** Las piezas de `Px` se crean una vez, fuera de `vivo`.
- **La cámara mira siempre al frente.** `mira` desplaza el cuadro, no lo gira: por eso las paredes no se tuercen. Para rodear a alguien hace falta Almagre 2.5D.
- **Un actor se dibuja delante de lo que tiene más `z`.** Si algo lo tapa, compara las `z`.
- **Con `en: [x, z]` se apoya solo** en el suelo o la caja que haya debajo (hasta 200 cm). Para volar o nadar: `en: [x, y, z]` y `vuela: true`.
- **`motor/` no se edita** en una película. Los nombres repetidos los caza `build.py`: cámbialos en `src/`.
- **El argumento de las series no está aquí.** Usa a los personajes en historias nuevas, sin inventar secretos ni finales de su serie. Nada de marcas, personas reales ni personajes ajenos.
- **Di lo que no has podido comprobar:** nadie ha escuchado el sonido hasta que alguien lo escucha.
