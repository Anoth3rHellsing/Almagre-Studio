---
name: sumi-e-canvas-film
description: "Crear películas, cortometrajes, cuentos, intros o fondos animados en 2D en un solo HTML, solo con código (Canvas 2D y sonido sintetizado): acuarela, tinta sumi-e, papel recortado y gouache con personajes articulados (motor Lienzo), o mapas con profundidad y personajes pixel que hablan con bleeps, como en Almagre (motor Escenarios). Dos plantillas que funcionan, guion, cámara, música y verificación con una orden. Modos: control, auto y asistido; lee un tiquete de producción. Para 3D con cámara libre, usa almagre-3d."
license: CC-BY-NC-SA-4.0
---

# Películas animadas en Canvas 2D (un solo HTML)

De 10 s a 18 min, un HTML sin librerías ni archivos externos, con el sonido sintetizado (o voces de ElevenLabs si el usuario las quiere). Hay dos motores: elige uno y lee solo lo suyo.

| Pedido | Motor | Plantilla | Lee |
|---|---|---|---|
| Cuento, corto, intro, fondo o short **pintado**: acuarela, sumi-e, papel recortado, gouache; personajes dibujados que caminan y gesticulan | **Lienzo** | `assets/plantilla-2d/` | `LIENZO.md` |
| Película con **personajes pixel** en interiores y calles muy detallados; **Almagre** y su temporada | **Escenarios** | `assets/plantilla/` | `REGLAS.md`, `GUIA-ESCENARIOS.md`, `ESCENARIOS.md` |
| **Mar abierto, playa o bosque denso** que se mueven de verdad, de fondo | **Escenarios** (`glMar`, `glBosque`, con WebGL2) | `assets/plantilla/` | «Entornos GPU» en `ESCENARIOS.md` |
| Cámara que gira o recorre el decorado en 3D | skill `almagre-3d` | | |
| Pixel art entero, series **SKI** y **Ramiro Lagos** | skill `almagre-2d` | | |
| Personajes de papel en un mundo 3D (Paper Mario) | skill `almagre-2-5d` | | |

## Qué leer (y qué no)
| Archivo (`references/`) | Cuándo | ≈ tokens |
|---|---|---|
| `LIENZO.md` | Siempre con Lienzo | 3 k |
| `API-LIENZO.md` | Al escribir escenas de Lienzo | 5 k |
| `REGLAS.md` | Siempre con Escenarios: las 40 reglas que más se rompieron | 2 k |
| `GUIA-ESCENARIOS.md` | Película con Escenarios: mapas, sonido, rendimiento, revisión | 4 k |
| `ESCENARIOS.md` | Antes de hacer o tocar un mapa | 10 k |
| `ALMAGRE.md` | La película pasa en Almagre: zonas compartidas y qué estrenó cada episodio | 5 k |
| `PRODUCCION.md` | Tiquete, modos auto y asistido, archivo, compartir lecciones | 3 k |
| `FONDOS.md`, `LEGADO.md`, `RIG.md` | Técnica de acuarela y papel a mano, magia de tinta, rig con manos de cinco dedos | 3 k · 9 k · 5 k |
| `LECCIONES.md` | **No lo leas entero** (100 k): `python scripts/lecciones.py síntoma` | 0,5 k |

Para una función de Lienzo: `python scripts/api.py NOMBRE`, `--busca palabra` o `--elenco`.

## 0. Antes de empezar
- **¿Está al día este skill?** Esta copia es la versión **1.37.10** (`sync.py` escribe aquí la de `plugin.json`). Si tienes acceso a la red, lee el campo `version` de la versión publicada: https://raw.githubusercontent.com/Anoth3rHellsing/Almagre-Studio/main/plugins/sumi-e-canvas-film/.claude-plugin/plugin.json. Si esa URL no responde y hay `gh` con sesión iniciada, prueba `gh api repos/Anoth3rHellsing/Almagre-Studio/contents/plugins/sumi-e-canvas-film/.claude-plugin/plugin.json --jq .content | base64 -d`. Si la publicada es mayor, **propón al usuario actualizar**: una sola vez por conversación, en una frase y antes de empezar. Si dice que no o no contesta, sigue con la versión que tiene. Sin red, o si la consulta falla, no lo menciones. Nunca actualices sin su permiso. Cómo se actualiza:
  - **Claude Code:** `claude plugin marketplace update almagre-studio` y después `claude plugin update sumi-e-canvas-film@almagre-studio` (o desde `/plugin`). Luego hay que reiniciar Claude Code.
  - **claude.ai o Claude Desktop:** descargar el zip nuevo (https://github.com/Anoth3rHellsing/Almagre-Studio/raw/main/dist/sumi-e-canvas-film.zip) y subirlo en **Customize → Skills** en lugar del anterior.
- **Modo** (argumento o campo del tiquete; sin nada, **control**). *Control*: si falta algo que cambia el resultado, una sola ronda de 3–5 preguntas; después decide tú y deja a la vista lo que decidiste. *Auto*: con la idea basta; lo sagrado y lo de «no quiero» no se tocan. *Asistido*: se conversa el plan y no se construye hasta un sí explícito. Detalle y tiquete (`assets/tiquete.html`, en inglés `assets/ticket.html`) en `PRODUCCION.md`.
- **Derechos:** nada de personajes, escudos ni logotipos de franquicias; avisa en una frase y propón un diseño original. Violencia: implícita y estilizada.
- **Idioma** de narración y diálogos: el de la conversación.
- **Si el usuario ya tiene películas hechas**, esa carpeta es la referencia. En una serie, lleva una biblia (personajes, motivos, guiones) y escribe ahí el episodio antes de programar.

## 1. Guion antes que código
- Tabla de tiempos absolutos: escena, inicio, fin, transición, diálogo o narración, eventos de sonido. Los tiempos van como constantes de la escena, no como números sueltos.
- Proporciones que funcionaron (≈ 7–10 min): apertura 25–30 s; Acto I ~2 min (presentar el conflicto en cada personaje); Acto II ~3–4 min; Acto III ~2–3 min con el clímax en un instante (silencio → golpe → destello); cierre de 25–30 s que queda quieto. 10 min es el techo práctico por sesión; algo más largo (*Agua pasada*, 18:15) se hace por fases.
- **Una regla de mundo clara hace el clímax** («una copia no se moja»; «con luna llena la magia se apaga»). Muéstrala antes de usarla.
- **Motivos que abren y cierran** (un tarro, un hilo rojo, un farol) y **callbacks** de episodios anteriores (el mismo lugar, el mismo gesto invertido).
- **Trama y subtrama** se cruzan una vez con un objeto que pasa de una a otra (*Algo que traer*).
- Final abierto = una pregunta concreta para el siguiente episodio; anótala en la biblia.
- **Si el usuario trae un guion por bloques:** cada frase con un hecho físico visible se convierte en un plano o en un efecto con su tiempo. Respétalo al pie de la letra en lo que pasa y en el ritmo; traduce solo el lenguaje visual avisando antes.

## 2. Construir
1. Copia la plantilla: `cp -r assets/plantilla-2d mi-pelicula` (o `assets/plantilla`) y vacía `src/`. El motor (`motor/`) no se edita.
2. Un archivo por escena y otro para `FILM`. `python build.py` avisa de nombres repetidos y errores de sintaxis, y deja `dist/pelicula.html` y su versión `-artifact.html`.
3. Primero la película entera en basto, con sus tiempos y sus planos; después el detalle.

**Reglas de los dos motores**
- **Todo es función de `t`.** Nada de contadores ni `Math.random()` al dibujar.
- **Lo quieto se pinta una vez al cargar**; en cada cuadro solo se pegan imágenes y se dibuja lo vivo. **Nunca `ctx.filter` en cada cuadro.**
- **Los módulos se concatenan:** busca un nombre antes de declararlo.
- **Volumen** entre −14 y −18 LUFS, sin saturar; silencio justo antes del golpe.

## 3. Verificar con una orden
```bash
python scripts/verifica.py mi-pelicula              # Lienzo: construye, revisa cada toma y diálogo, determinismo, sonido, y deja dist/hoja.jpg
python scripts/verifica.py mi-pelicula --t 6.2      # un instante: ficha en texto + imagen grande
python scripts/verifica.py dist/pelicula.html       # cualquier HTML ya hecho, también de Escenarios
```
Arregla fallos y avisos **antes** de mirar imágenes; luego mira la hoja, una sola imagen, y amplía lo que dude. Avisa de personajes cortados, tapados, que flotan o se confunden con el fondo, letra sobre la cara, planos lavados u oscuros y volumen. No avisa de lo feo: composición, ritmo y emoción los juzgas tú mirando.
Pasa también `--vertical` si se verá en el móvil. Si algo se ve raro: `python scripts/lecciones.py síntoma`. Verifica lo que el usuario señala reproduciendo exactamente ese plano.

**Otras herramientas** (`scripts/`): `capturas.py` y `hoja.py` (capturas sueltas), `audio.py`, `rendimiento.py`, `notas.js`, `video.py` (MP4; `--vertical` para 9:16; sin argumentos, todas las de la carpeta), `convertir-a-mp4.pyw` (lo mismo con ventana) y `clips.py` (clips cortos con gancho, desde `clips.json`).

## 4. Entregar
- El `.html` completo y, si se puede, la versión `-artifact.html` publicada. Resume actos y escenas en pocas líneas.
- **Di lo que no has podido comprobar:** nadie ha escuchado el sonido hasta que alguien lo escucha, y un navegador sin gráfica no mide los fotogramas reales.
- Películas de la casa: código, archivo y juego en `PRODUCCION.md`.
- Tras la primera entrega puedes proponer, una sola vez, compartir lo aprendido (`PRODUCCION.md`, «Aportar lecciones»). Nunca se envía nada sin un sí al texto exacto.
