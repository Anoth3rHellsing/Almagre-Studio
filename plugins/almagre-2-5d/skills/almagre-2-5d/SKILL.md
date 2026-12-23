---
name: almagre-2-5d
description: "Crea películas, cortos, intros y escenas animadas con personajes planos de pixel art dentro de un mundo 3D de verdad, al estilo Paper Mario, en un solo HTML y solo con código (WebGL2 propio, sin librerías): recortes de cartón con canto y sombra que se dan la vuelta como un naipe, cámara que gira y recorre el decorado, luz, agua, bocadillos y sonido de 8 bits. Úsalo cuando pidan 2.5D, Paper Mario, diorama, teatrillo, libro desplegable o personajes de papel en un mundo 3D. Si todo debe ser plano, usa almagre-2d; si los personajes también tienen volumen, almagre-3d."
license: CC-BY-NC-SA-4.0
---
# Almagre 2.5D

Versión **1.0.1** · El puente entre Almagre 2D y 3D: los sprites originales de SKI y Ramiro Lagos, el mundo del motor 3D. Una película = un objeto `FILM` + escenas; todo es función de `t`. 1 unidad = 1 cm, **x** derecha, **y** arriba (suelo 0), **z** hacia el fondo, grados. Un archivo de escenas de Almagre 2D funciona aquí sin cambios.

## Qué leer (y qué no)
| Vas a… | Lee | ≈ tokens |
|---|---|---|
| Empezar cualquier cosa | este archivo y `assets/plantilla/src/` (la demo: 3 escenas, 6 tomas) | 2 k + 4 k |
| Montar una escena que se vea bien, o dibujar una pieza | `references/ESCENA.md` | 1,5 k |
| Elegir personajes y animaciones | `references/PERSONAJES.md` | 0,8 k |
| Todas las funciones (también las del motor 3D) | `references/API.md` | 6 k |
| Una función concreta | `python scripts/api.py NOMBRE` (o `--busca palabra`, `--elenco`) | 0,2 k |

**No leas `motor/` entero** (0,9 MB): se consulta con `api.py`.

## Procedimiento
1. **Guion por tiempos.** Lista de tomas: segundo, escena, qué pasa, qué plano, quién habla. Si el encargo es abierto, decide tú y dilo en una frase.
2. **Copia la plantilla** (`cp -r assets/plantilla mi-pelicula`) y vacía `src/`: un archivo por escena y `src/90_pelicula.js` con `FILM` y `bootFilm()`.
3. **Escena:** volúmenes con medidas reales (`p.suelo`, `p.muro`, `p.caja`, `p.casa`) y recortes (`p.cosa`, `p.fondo`). `verifica.py . --planta ID` la dibuja en texto.
4. **Cámara con ángulo.** Aquí está la gracia: 15–35° de lado y algo de picado enseñan el canto del cartón y la sombra. De frente parece Almagre 2D.
5. **Verifica con una orden:** `python scripts/verifica.py mi-pelicula`. Arregla fallos y avisos **antes** de mirar imágenes; luego mira `dist/hoja.jpg`. Un cuadro grande: `--t 6.2`. Repite. Si va a verse en el móvil, también `--vertical`.
6. **Entrega** `dist/<nombre>.html` (funciona sin conexión) o `-artifact.html` para publicarlo. Vídeo: `python scripts/video.py dist/x.html` (`--vertical` para 9:16).

## Esqueleto
```js
escena('plaza', {
  monta(p) {                                                                            // lo quieto, una vez
    p.suelo({ x: [-3000, 3000], z: [-600, 2950], mat: M.adoquin() }).fondo('montes', { z: 3000, alto: 900, color: [110, 128, 170] });
    p.casa({ en: [-300, 420], ancho: 340, alto: 300, luz: .5 }).cosa('arbol', { en: [20, 460] }).cosa('farol', { en: [120, 330] }).cosa('hierba', { en: [60, 90] }); },
  luz: t => horaLuz(17.4, { az: 215, el: 32, focos: [{ en: [120, 230, 290], k: 1.4, radio: 450 }] }),
  vivo(t, D) { D.actor('ski', ruta(t, [[0, -300, 220], [2.4, 60, 220], [4.4, -80, 190]])); } });                // al volver, se da la vuelta como un naipe
const FILM = { titulo: 'Plaza', DUR: 7, pixel: 2.6,
  tomas: [{ t0: 0, escena: 'plaza', camara: t => travel(t, [[0, { ojo: [-420, 210, -420], mira: [-120, 90, 260], fov: 42 }], [3, { ojo: [60, 170, -380], mira: [0, 90, 260], fov: 42 }]]) },
          { t0: 4.4, escena: 'plaza', camara: t => encuadra('plaza', 5, ['ski'], { plano: 'medio', angulo: 26 }) }],
  dialogos: [{ t: 4.8, who: 'ski', txt: 'Hola.' }] };
bootFilm();
```

## Papel dentro de un mundo 3D
- **Los personajes miran a la cámara hasta 38°** (`abanico` lo cambia; `fijo: true` lo quita). Más allá se ven de lado, como papel que son. No los rodees 90° salvo que sea el chiste.
- **`D.cosa` y `D.actor` admiten `alabeo` e `inclina`** en los recortes: un cartel que cae, un árbol que se despliega del suelo (`inclina` de 90, tendido hacia el fondo, a 0), un decorado de libro desplegable.
- **`p.cosa(…, {cruz: true})`** cruza dos láminas: para árboles que la cámara rodea. `giro` orienta un recorte quieto.
- **Mezcla con volumen real** todo lo del motor 3D: `p.torno`, `p.tubo`, `p.cilindro`, `p.siembra`, terreno con `alt`, `orbita()`. Suelos, muros y casas, sólidos; seres y plantas, de cartón.
- **Acabado `recorte`** por defecto; `FILM.acabado: 'maqueta'` (con `apertura: .6–1.2` en la cámara) lo convierte en un diorama en miniatura.

## Reglas que no se rompen
- **Función de `t`.** Nada de contadores ni `Math.random()` al dibujar (`mulberry32(semilla)` sí). `verifica.py` lo comprueba.
- **Lo quieto en `monta`, lo que se mueve en `vivo`.** Las piezas (`pieza(…)`, `new Px(…)`) se crean una vez, fuera de `vivo`.
- **El muro mira a la derecha de quien camina de `de` a `a`.** Si no se ve, invierte los puntos.
- **Con `en: [x, z]` se apoya solo** en lo que haya debajo (hasta 200 cm). Para volar o nadar: `en: [x, y, z]` y `vuela: true`.
- **`motor/` no se edita** en una película. Los nombres repetidos los caza `build.py`: cámbialos en `src/`.
- **El argumento de las series no está aquí.** Usa a los personajes en historias nuevas, sin inventar secretos ni finales de su serie. Nada de marcas, personas reales ni personajes ajenos.
- **Di lo que no has podido comprobar:** un navegador sin gráfica no mide los fotogramas por segundo reales, y nadie ha escuchado el sonido hasta que alguien lo escucha.
