# Changelog · Almagre Studio (`sumi-e-canvas-film`)

Registro de versiones del skill `sumi-e-canvas-film` y mejoras del estudio. La versión vigente vive en [`plugins/sumi-e-canvas-film/.claude-plugin/plugin.json`](plugins/sumi-e-canvas-film/.claude-plugin/plugin.json) y `plugins/sumi-e-canvas-film/sync.py` la propaga automáticamente a `SKILL.md`, `README.md` y `README.en.md`.

## [1.35.23] — *Fuera de cámara* (especial de Navidad)
- Añadido el especial de Navidad de Ramiro Lagos (*Fuera de cámara*, 22:48): decorados con luz horneada, personajes iluminados por píxel y modo ligero para equipos sin tarjeta gráfica.
- Nuevo módulo del motor: bocadillos con carácter (`escenarios/src/17_bocadillos.js`).
- El reparto de SKI (`ski/src/`, `ski/cruce/src/`), sin sus capítulos: lo usa el especial.
- Los números 1.35.17–1.35.22 son de la rama de *Alta voz* y SKI, que todavía no está en `main`.

## [1.35.16] — *Panorama para mordisquear* (ep. 37)
- Añadido el episodio 37 (*Panorama para mordisquear*, Ramiro 20), su short (*Hay un topo*) y sus miniaturas en la tabla de la temporada y en las lecciones.
- Nuevo personaje Tequila, bar de cine negro con lamas en dos pasadas y pared de recortes.
- Infraestructura del repositorio:
  - Constructor compartido [`Claude-Hollywood/herramientas/construir.py`](Claude-Hollywood/herramientas/construir.py) para las 39 producciones que encadenan módulos y parches de la temporada 2+.
  - Sincronización automática de versión hacia `README.md` y `README.en.md` + modo `--check` en `sync.py`.
  - Flujo de CI en GitHub Actions (`.github/workflows/ci.yml`).
  - Eliminado el experimento `civ6-almagre/` para reducir el peso del repositorio.

## [1.35.15] — *Sin tiempo para marchitarse* (short y render)
- Render verificado y lecciones del short vertical (*Una fotocopia no se moja*) y de las miniaturas.

## [1.35.14] — *Sin tiempo para marchitarse* (ep. 36)
- Añadido el episodio 36 (*Sin tiempo para marchitarse*, Ramiro 19): Rejilla en gris con repintado selectivo de color, ventana con goteo sincronizado y circular animada.

## [1.35.13] — *Nunca digas cuac jamás* (short y miniaturas)
- Render verificado y lecciones del short (*Su fotocopia se lo sabe todo*) y sus miniaturas.

## [1.35.12] — *Nunca digas cuac jamás* (ep. 35)
- Añadido el episodio 35 (*Nunca digas cuac jamás*, Ramiro 18): máquina de escribir sincronizada carácter a carácter y corte de sonido de la cabina.

## [1.35.11] — *Un pato nunca es suficiente* (ep. 34)
- Añadido el episodio 34 (*Un pato nunca es suficiente*, Ramiro 17, Carnaval), su short y lecciones verificadas.

## [1.34.x] — `SKILL.md` ligero y aviso de actualización
- Separación de `REGLAS.md` (arranque mínimo) y `LEGADO.md` (motor anterior), manteniendo `SKILL.md` ligero.
- Especial *¿Truco o pato?* en la tabla de la temporada y arreglos en las zonas compartidas de Almagre (La Playa, La Ribera y La Reserva).
- Comprobación automática de versión al inicio de cada sesión (§0 de `SKILL.md`).
