# Mapa de Almagre · el datapad de Ramiro

El mapa de Almagre en pixel art, tal como lo lleva Ramiro en su datapad de campo de A.G.U.A. Un solo HTML, Canvas 2D y WebAudio, sin librerías; los vecinos son los sprites del elenco (`personajes/src/elenco.js`).

```
python build.py                 # → dist/mapa-almagre.html (+ -artifact.html para publicar)
node pruebas/capturas.js [dir]  # capturas en escritorio y móvil, hoja con todas las fotos y el mundo a ×3; avisa de errores de consola
```

## Cómo se usa

- **Tres niveles:** Almagre entero → una zona (la cámara se acerca y salen sus sitios numerados) → un sitio (más cerca, con su foto, quién está y en qué película sale).
- **Volver:** el botón VOLVER, `Esc`, o la miga de pan de arriba.
- **Moverse:** arrastrar; rueda o pellizco para el zoom. Con el teclado, flechas y `Enter`.
- **Capas:** TUBERÍAS (`T`, la red de alcantarillas de A.G.U.A.), GUARIDAS (`G`, cinco expedientes con candado), NOCHE (`N`, se enciende sola de 20:00 a 7:00) y SONIDO (`S`).
- **ESTÁS AQUÍ** (`R`): Ramiro, con gabardina, sobre el estanque.
- **Direcciones para compartir un sitio:** `#calle`, `#calle-molienda`, `#brasa`, `#guarida-pico`…

## Almagre, de oeste a este

| Zona | Sitios |
|---|---|
| **Mansión Ulloa** (más allá del río, por el puente de piedra) | jardín, biblioteca, salón de música, sótano |
| **La Ribera** | casita de Tito, el puente y el molino, el huerto de ciruelos |
| **Plaza Mayor** | la fuente, el Ayuntamiento, el Teatro Principal, el quiosco de música |
| **Calle Almagre** | Molienda Reserva, Hotel Medialuna y su azotea, el estudio de Teo, el cuarto B, el quiosco de Anselmo |
| **Parque del Invernadero** | el estanque, el cuartel de A.G.U.A. (debajo), el Invernadero, la Reserva Natural |
| **Brasa y Bruma** (paseo de la Bruma, entre el estanque y la playa) | la fachada, la cocina, el pase, la terraza |
| **La playa** | chiringuito La Ola, la torre del socorrista, el muelle y el faro, los helados del Doctor Beige |

Guaridas: la presa, Pico Nevado, Ciudad Rejilla, el Monte Toalla y la Isla Gris.

**Brasa y Bruma tiene sitio propio.** En el juego (*Archivos de A.G.U.A.*) su puerta es una fachada de la Plaza Mayor; en este mapa está en el paseo de tablas que baja del parque al mar, y la ficha lo dice con una fe de erratas.

## También es el mapa del juego

*Archivos de A.G.U.A.* (en [AlmagreStudios-ArchivosdeAgua](https://github.com/Anoth3rHellsing/AlmagreStudios-ArchivosdeAgua)) usa este mismo mundo como su mapa de las tuberías (M): su `build.py` toma `10_base`, `20_mundo`, `25_fotos` y `30_datos` en el ámbito `DATAPAD` (los copia a su `vendor/` con `traer.py`) y su `archivos-agua/src/76_datapad.js` lo dibuja con los sitios del juego. Lo que se cambie aquí sale también allí al ejecutar `traer.py`. No hay que tocar `40_datapad.js` (la pantalla web) ni declarar ahí nada que el juego necesite.

## Por dentro

- `src/10_base.js`: utilidades de píxel (`pen`, `R`, `P`, `E`, `L`, `D`), la letra de 3×5 para los rótulos y los árboles.
- `src/20_mundo.js`: el mundo de 640×360 (terreno tramado con Bayer, río, costa, montañas, el pueblo y cada sitio), su versión de noche con las luces y lo que se mueve (agua, fuente, humo y bruma, molino, teleférico, autobús de la línea 7, velero, gaviotas, neón, faro, un fantasma).
- `src/25_fotos.js`: las fotos de 128×80 de cada sitio y guarida, con el elenco.
- `src/30_datos.js`: zonas, sitios, guaridas y tuberías (textos y películas).
- `src/40_datapad.js`: cámara, ficha, toques, teclado, sonido y dibujo de la pantalla.
- `src/shell.html`: la carcasa del datapad (CSS).
