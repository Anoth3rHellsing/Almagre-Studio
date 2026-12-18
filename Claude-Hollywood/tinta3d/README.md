# Tinta 3D · motor 3D para las películas (prototipo 0.1)

Un mundo 3D de verdad (cámara que rodea a los personajes, sombras proyectadas, reflejos en el agua, niebla en capas) que **se ve pintado a tinta**, no como un videojuego. WebGL2 a mano, sin librerías, y todo sale en **un solo HTML** con el reproductor de siempre (`bootFilm`), así que `herramientas/video.py` lo exporta a vídeo igual que cualquier película.

Demo: **«La montaña de tinta»** (24 s, cinco planos). Un caminante sin rostro, con sombrero de paja y bufanda roja, bordea un lago, cruza un puente de media luna y sube a un pabellón con un farol que se enciende al atardecer. La cámara hace dolly, sigue al personaje, se agacha bajo el puente, lo rodea y sube en grúa.

## Verlo

```bash
cd Claude-Hollywood/tinta3d/demo
python build.py                       # → dist/la-montana-de-tinta.html
```

Abrir `dist/la-montana-de-tinta.html` en Chrome (necesita WebGL2).

- Teclas **1 2 3 4**: estilo tinta · acuarela · low poly · natural. **E**: los cuatro a la vez, uno por cuadrante.
- URL: `?estilo=acuarela`, `?cuadros=1` (los cuatro), `?k=.5` (media resolución si un equipo va justo), `?t=12` (modo prueba, como siempre).
- Vídeo: `python herramientas/video.py tinta3d/demo/dist/la-montana-de-tinta.html montana.mp4` (como cualquier película). Si el Chromium sin ventana cae a WebGL por software, cada fotograma tarda más; `--jobs` ayuda.

## Qué se encontró de los intentos anteriores

- **Rama `escenarios-gpu-mar-bosque`** (`escenarios/src/28_gl.js`): mar y bosque en WebGL2 como **fondos**; se copiaban al lienzo 2D y los personajes de píxel iban encima en pantalla, no dentro del mundo. La cámara vivía en metros y los escenarios en centímetros: no se podían mezclar.
- **Rama `la-ultima-tarde`**: el lobo de primitivas con 27 huesos, del pelo en capas al low poly (surface nets + Garland–Heckbert, ~2600 caras, 15× más rápido y más bonito). Sin mapa de sombras (sombras de contacto falsas) y 3–8 s por fotograma en SwiftShader.
- **PLAN.md** descartó Three.js porque rompe «un HTML, sin librerías» y el aspecto de pintura plana. Lo que pedía después (cámara que se mueva alrededor de la acción) es lo que un sprite 2D no puede hacer.

Lo nuevo resuelve las tres cosas: el personaje está **dentro** del mundo (proyecta sombra, se refleja en el lago, lo tapa el puente), hay **sombras reales**, y el estilo de tinta sale de un **pase de postproceso** que es el mismo para cualquier escena.

## Arquitectura

Global único `T3D`; cada archivo es un `(function (T) { … })(T3D)`, así no choca con los nombres del motor 2D cuando se concatenan. **Metros, y arriba**, la cámara mira a −z.

| Archivo | Qué hace |
|---|---|
| `src/00_mat.js` | Vectores, `M4` (perspectiva, look-at, inversa, TRS), cuaterniones, ruido, `ease`. |
| `src/01_malla.js` | Constructor de mallas procedurales: caja, esfera, **torno** (perfil girado: túnicas, tejados, faroles), cilindro, tubo a lo largo de un camino, terreno por función, roca, tira, unión. Color por vértice y peso de tinta por vértice. |
| `src/02_gpu.js` | WebGL2 mínimo: programas, uniformes, VAO con instancias, FBO con varios colores, pase a pantalla completa. |
| `src/03_sombreadores.js` | Todo el GLSL. Iluminación media lambert con luz de rebote, sombra PCF, niebla doble (aérea por distancia + bruma baja por altura), agua con reflejo planar, cielo de papel con sol-sello rojo y nubes a pincel, y **el pase de tinta**. |
| `src/04_escena.js` | Grafo de escena (nodos con hijos, `anima(t, n)`, luces puntuales, instancias), partículas sin estado (pétalos), materiales y `T3D.render`. |
| `src/05_figura.js` | Figura sin rostro de piezas rígidas con andar procedural, bufanda como cadena en el mundo (cae, ondea con el viento), `T3D.ruta` (Catmull-Rom con tabla de longitud para caminar a velocidad constante). |
| `src/07_humano.js` | **Personaje humano con huesos**: el cuerpo es una suma suave de formas (elipsoides, conos redondeados, cajas) que se convierte en **una sola malla** (~43 k vértices, ~8 s al cargar); cada vértice lleva 4 huesos y pesos. 19 huesos + 8 de bufanda, IK de dos huesos para piernas y brazos, `T3D.andar` (caminar sobre una ruta con los pies clavados donde pisan, talón y punta), cola de bufanda en cadena. Cara esculpida sin rasgos pintados. |
| `src/06_director.js` | Lista de planos con corte seco: `fijo`, `dolly`, `orbita`, `grua`, `sigue`; curvas, cámara en mano, zoom. |
| `demo/escena.js`, `demo/pelicula.js` | La demo: mundo, ruta del caminante, luz del atardecer, planos, sonido y `FILM`. |
| `corto/` | **«El mirador»** (23 s, seis planos): corto de prueba del personaje con huesos. `python build.py` → `dist/el-mirador.html`. |
| `pruebas/` | Verificación sin navegador (abajo). `pruebas/humano/` es la vuelta completa del personaje y su paso de lado. |

**Pases de `T3D.render`** (todo función de `t`): sombra (sol ortográfico) → reflejo del agua (la escena espejada a media resolución, con plano de recorte) → G-buffer (color + normal en vista + peso de tinta) → **tinta** directo al lienzo.

**El pase de tinta** (`FS_TINTA`): contornos por discontinuidad de profundidad y de normal, multiplicados por el peso de tinta de cada material; trazo que «hierve» a 12 fps y se rompe a tramos; oscurecimiento de borde de acuarela; brillo de lo emisivo (el farol); desenfoque de foco; monocromo de tinta que deja pasar solo el rojo almagre; fibras de papel y viñeta. Cada estilo es **una tabla de números** (`T3D.ESTILOS`): cambiar de tinta a low poly es cambiar cuatro vec4, no otro motor.

### Escribir una escena

```js
const esc = T3D.escena();
const g = T3D.malla().torno([[0, 0], [.3, .1], [.5, 1.2], [0, 1.6]], { seg: 14 }).listo();
esc.raiz.hijos.push(T3D.nodo({ geo: g, p: [0, 0, -5], mat: T3D.mat({ color: [.6, .2, .15], tinta: 1 }),
  anima: (t, n) => { n.q = T3D.Q.euler(0, t * .5, 0); } }));
esc.ambiente = t => ({ sol: [.4, .6, .3], cielo: [.9, .87, .8], niebla: { c: [.92, .9, .86], k: .004, a: .003, h: 1 } });
const cam = T3D.director([{ t0: 0, t1: 6, tipo: 'orbita', centro: [0, 1, -5], radio: 6, alto: 1.5, ang0: 0, ang1: 1.2, fov: 40 }]);
// dentro de FILM.draw(t):
const c = cam(t); T3D.render(esc, c, t, { w: W, h: H, estilo: 'tinta' }); T3D.pegar(ctx, W, H);
```

Se puede dibujar 2D encima con `ctx` después de `T3D.pegar` (títulos, sellos, subtítulos), como en la demo.

## Cómo se verificó (sin GPU ni navegador en la nube)

`pruebas/grabar.js` corre el motor y la demo en Node con un WebGL2 simulado que **graba** cada llamada; `pruebas/fotogramas.py` las **reproduce** en OpenGL real por software (Mesa llvmpipe por EGL) y saca PNG y una hoja de contactos:

```bash
cd tinta3d/pruebas
python fotogramas.py --t 2.5,7.5,11,14,17,22 --w 640 --h 360 --out out/   # --estilo acuarela | lowpoly | natural | cuadros
```

Sin PyOpenGL ni libEGL, `fotogramas.py` usa `pruebas/gl_ctypes.py` (OpenGL 3.3 por ctypes con GLX sobre Xvfb, sin instalar nada). Otras películas: `--peli corto` (o `--peli pruebas/humano`); la carpeta debe definir `PELI = { construir(), cuadroGL(t, o) }`. Vídeo directo: `--video salida.mp4 --t 0:23:24` (el motor manda cada cuadro por una tubería y ffmpeg lo codifica al vuelo; sin sonido). «El mirador» a 960×540 sale a ~0,35 s por cuadro en CPU, en tres trozos en paralelo.

Los sombreadores se validaron además con `glslangValidator` como GLSL ES 3.00. Rendimiento medido: ~100 llamadas de dibujo y ~700 k triángulos por fotograma; 0,3 s por fotograma a 640×360 **en CPU**. **No se ha visto en un navegador con GPU real**: es lo primero que hay que mirar.

## Límites de este prototipo (y por dónde seguir)

- Hay dos personajes: `T3D.figura` (piezas rígidas, la demo) y `T3D.humano` (con huesos, el corto). El con huesos se ve mucho mejor; el rígido carga al instante. Falta decidir cuál queda por defecto.
- Al pararse, `T3D.andar` lleva los pies a su sitio mezclando: pueden deslizarse un poco. Faltan dedos, ropa que se mueva aparte del cuerpo y caras con expresión (la serie las quiere sin rasgos).
- Una sola luz con sombra (el sol); las puntuales (el farol) iluminan sin sombra.
- El tejado del pabellón tiene un pliegue en las esquinas que conviene suavizar.
- No está en el skill público ni en `sync.py`: es un módulo nuevo y aparte del motor 2D. Si se adopta, habría que añadirlo y subir la versión del plugin.
