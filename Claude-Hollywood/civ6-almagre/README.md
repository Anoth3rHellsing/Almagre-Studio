# Almagre para Civilization VI

Dos mods de *Civilization VI: Gathering Storm* con el mundo de Almagre, y el arte sacado directamente del elenco pixel de las películas (`personajes/src/elenco.js`).

![Hoja de contacto](vista-previa.png)

| Carpeta | Qué es |
|---|---|
| `Almagre/` | **La civilización.** Líder: Don Próspero Copete. Unidad única: **Ramiro Lagos**, que sustituye al Robot Gigante de la Muerte. |
| `ElencoDeAlmagre/` | **El ejército del elenco.** Las unidades normales del juego llevan la cara y el nombre de los vecinos de Almagre. |
| `cartones/` | **Experimento 3D.** Recortes de cartón (malla + textura) de Ramiro y de las 14 unidades del ejército. |
| `herramientas/` | `sprites.js` lee el elenco sin navegador; `fondos.js` pinta la calle Almagre; `artdef.py` prepara el aspecto de Ramiro. |
| `build.py` | Rehace todo el arte y `vista-previa.png`. |

## Qué hace cada cosa en el juego

**Almagre**
- **Feria del Regalo** (de *Algo que traer*): tus rutas comerciales internacionales dan +2 de cultura. Las rutas que otras civs mandan a tus ciudades les dan +2 de oro a ellas, porque en la feria nada se vende.
- **Don Próspero Copete · Un alcalde de copa:** los constructores tienen +1 carga y +1 de movimiento, porque arregla los baches en persona.
- **Agenda «Demasiado buena persona»:** con el tiempo le cae bien todo el mundo, y más quien tiene mucha cultura.
- **Ramiro Lagos, agente de A.G.U.A.** (sustituye al Robot Gigante de la Muerte):
  - copia todo lo del robot (coste, tecnología, uranio y promociones) y tiene **+5 de fuerza**;
  - **Cuac-fu:** +7 al atacar;
  - **¡Cuac!:** +5 al defender;
  - **Es pato:** +1 de movimiento.
  - Solo dice «Cuac.».
- **Extras:**
  - quince ciudades con los sitios de las películas (La Ribera, Molienda, Pico Nevado, Monte Toalla…);
  - los vecinos como nombres de ciudadanos;
  - colores almagre y crema;
  - frases de diplomacia y entradas de la Civilopedia.
- **Pantalla de carga y diplomacia:** Próspero en pixel art delante de la calle Almagre de noche, pintada con el mismo motor que el banner del canal.

**El ejército del elenco**

| Unidad | Personaje |
|---|---|
| Guerrero | becario de cartón |
| Explorador | patito |
| Colono | Tito Mimbre |
| Constructor | Hortensia |
| Arquero | Valeria |
| Espadachín | Teo con sartén |
| Catapulta | Don Tarifa |
| Caballero | Madame Dúplex |
| Mosquetero | Rosa |
| Comerciante | la Tetera |
| Infantería de línea | Cubito |
| Infantería | Fermín |
| Espía | Lina |
| Tanque | el Profesor Témpano |

Cambia el retrato, la bandera de la unidad y el nombre (por ejemplo, «Cubito (Infantería de línea)»). La lista está en `ELENCO_UNIDADES` de `build.py`, que genera el arte y los datos a la vez.

## Qué está probado y qué no

- **Probado aquí:**
  - todo el SQL se ejecuta sin errores en una base de datos de prueba con las mismas tablas;
  - Ramiro copia bien la fila del robot y sale con 135 de fuerza y uranio;
  - todos los XML están bien formados;
  - no falta ningún texto;
  - todas las texturas que nombran los íconos existen.
- **No probado:** nadie ha abierto todavía *Civilization VI* con estos mods. La estructura (tablas, columnas, `.modinfo`, artdef del líder) está copiada de mods publicados que funcionan, pero el primer arranque puede sacar algún error. Si pasa, mira `Documentos/My Games/Sid Meier's Civilization VI/Logs/Database.log` y `Modding.log`.
- **El cartón 3D es un experimento:** ningún tutorial cubre un plano sin animar enganchado a una unidad. Abajo están los pasos más probables.

## 1 · Probar el juego sin arte (5 minutos)

1. Copia la carpeta `Almagre` a `Documentos/My Games/Sid Meier's Civilization VI/Mods/`.
2. En el juego: **Mods (Contenido adicional)** → activa *Almagre* → partida con reglas de Gathering Storm → elige a Don Próspero.

Ya funciona todo lo de juego, pero los íconos salen en blanco y Ramiro es invisible: el arte necesita el paso 2. No copies `ElencoDeAlmagre` sin compilar, porque pondría en blanco los íconos de esas unidades.

## 2 · Con el arte: compilar con ModBuddy

Hace falta Windows y **Sid Meier's Civilization VI Development Tools**, que es gratis en Steam, en la sección Herramientas.

1. **Aspecto de Ramiro.** En la carpeta `civ6-almagre`, ejecuta:
   ```
   python herramientas/artdef.py robot "C:/Program Files (x86)/Steam/steamapps/common/Sid Meier's Civilization VI"
   ```
   El script busca la entrada del Robot Gigante de la Muerte en los `.artdef` del juego, la copia como `UNIT_ALMAGRE_RAMIRO` y escribe `Almagre/ArtDefs/Units.artdef`. Así Ramiro se ve como el robot en el mapa.
2. **ModBuddy.** Haz lo siguiente:
   1. Crea un proyecto vacío llamado `Almagre`.
   2. Añade las carpetas `Data`, `Text`, `ArtDefs` y `Textures`.
   3. En las propiedades del proyecto, copia las acciones de `Almagre.modinfo` (*Front End Actions* e *In-Game Actions*) y añade en las dos una acción **UpdateArt** con el archivo `(Mod Art Dependency File)`.
   4. Pon la dependencia de Gathering Storm.
3. **Texturas.** Con el **Asset Editor**, importa los `.dds` de `Almagre/Textures/`:
   - los íconos y `LEADER_ALMAGRE_PROSPERO_BACKGROUND`, como **UITexture**, en un XLP de clase *UITexture*;
   - `FALLBACK_NEUTRAL_ALMAGRE_PROSPERO`, como **LeaderFallback**, en `LeaderFallbacks.xlp` (paquete `LeaderFallbacks`, el que nombra `ArtDefs/FallbackLeaders.artdef`).
4. **Mod Art.** En la pestaña *Mod Art* del proyecto, añade estos consumidores:
   - **UI** (las UITexture);
   - **LeaderFallback** (`FallbackLeaders.artdef`);
   - **Units** (`Units.artdef`).
5. **Build.** ModBuddy deja el mod compilado en la carpeta `Mods` con su propio `.modinfo`.

`ElencoDeAlmagre` se compila igual. Solo tiene íconos: `Textures/Elenco_Unidades*.dds` como UITexture.

Las texturas son DDS sin comprimir (B8G8R8A8), que es lo que pide el Asset Editor. Junto a cada una hay una copia PNG en `Textures/png/`.

## 3 · El cartón 3D (experimento)

**La idea:** cada personaje es un recorte de cartón. La malla de `cartones/*.obj` sigue el contorno del sprite píxel a píxel, así que el material no necesita transparencia. Tiene doble cara, entre 32 y 124 triángulos, y la textura va a 512×512 (×8, píxel nítido).

**Gira el cartón de perfil**, con el plano en la dirección en la que camina la unidad. Así:
- al andar a izquierda o derecha, el pato se ve entero;
- por detrás, el sprite sale en espejo y mira hacia donde camina;
- en las diagonales se ve a media anchura, como un teatrito de papel.

**El camino, según los tutoriales de CivFanatics** (ver Fuentes; nada de esto está probado):
1. **Blender:**
   1. Importa `cartones/Carton_Ramiro.obj`.
   2. Importa también el modelo del robot (`.fgx`) con **CivNexus6** para tener su esqueleto.
   3. Escala y gira el cartón para que quede a su altura y de perfil.
   4. Emparéntalo con el esqueleto (Ctrl+P) y mete todos sus vértices en un solo grupo con el nombre del **hueso raíz**. Así el cartón se mueve con la unidad sin doblarse.
   5. Ya está en triángulos: el importador de Civ VI solo acepta triángulos.
2. **CivNexus6:** abre una copia del `.fgx` del robot, sobrescribe la malla con la del cartón (así conserva el esqueleto) y guarda `.fgx` + `.geo`.
3. **Asset Editor:**
   1. Crea la textura desde `cartones/Carton_Ramiro.dds` (BaseColor) y un `.mtl`.
   2. Crea un `.ast` copiando el del robot.
   3. Crea un XLP `Almagre_Cartones.xlp` de clase *Unit*, paquete `units/almagre_cartones`, con la entrada `Carton_Ramiro`.
4. **Artdef:**
   ```
   python herramientas/artdef.py carton "RUTA/Sid Meier's Civilization VI"
   ```
   Copia la unidad y el miembro del robot (su esqueleto y sus animaciones), le deja una sola pieza (el bin `Carton/Carton_Ramiro`) y crea ese bin. Ábrelo en el Asset Editor para comprobarlo con el **Asset Previewer** antes de compilar.

Si funciona con Ramiro, el ejército del elenco se hace igual, unidad por unidad: los cartones ya están en `cartones/`.

## Rehacer el arte

```
python build.py               # todo, y vuelve a pintar la calle (necesita Playwright de Node)
python build.py --sin-fondo   # todo menos la calle (usa herramientas/calle.png)
```

Requiere Python 3 con Pillow y Node. Lee el elenco tal cual, así que si cambia un personaje en `elenco.js`, cambia también en el mod.

## Fuentes

- **Estructura de civ y líder, unidad única, íconos, pantallas de carga y `FallbackLeaders.artdef`:** el mod de ejemplo [CIV_Modded_Civilization_SQL](https://github.com/williamdee1/CIV_Modded_Civilization_SQL).
- **Modificadores y requisitos del juego base:** los usos en [Better Balanced Game](https://github.com/CivilizationVIBetterBalancedGame/BetterBalancedGame).
- **Arte 3D en unidades:**
  - [Rough Guide to Units.artdef](https://forums.civfanatics.com/threads/rough-guide-to-units-artdef.603687/);
  - [Art Assets in Civilization 6: A Modding Guide](https://forums.civfanatics.com/threads/art-assets-in-civilization-6-a-modding-guide.612050/);
  - [Importing custom 3D model: non animating asset piece](https://forums.civfanatics.com/threads/importing-custom-3d-model-non-animating-asset-piece.650657/);
  - [About units assets and using them in mods](https://forums.civfanatics.com/threads/about-units-assets-and-using-them-in-mods.616095).
- **Para seguir con el 3D:**
  - [Integrate a 3D model as a new unit](https://forums.civfanatics.com/threads/tutorial-integrate-a-3d-model-as-a-new-unit.635814/);
  - el [proyecto de ejemplo del T-34](https://forums.civfanatics.com/resources/example-modbuddy-project-for-3d-model-import-t-34.26004/).
