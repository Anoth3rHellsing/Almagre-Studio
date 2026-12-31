# Migración de Almagre a ChatGPT y Codex

Cinco adaptadores de proyecto en `.agents/skills/` y reglas en `AGENTS.md`, sin dependencia de Claude en su activación. Se conservan los plugins originales, sus guías y assets. Estos adaptadores no son instalaciones personales independientes; las guías personales de instrucciones se gestionan aparte en ChatGPT, sin empaquetar código, motores o assets. para usarlos desde un chat con acceso al repo, pedir el skill por nombre y abrir su SKILL.md. En Codex abrir el repositorio como proyecto. Los recursos íntegros se conservan en el repositorio; las guías personales no sustituyen al motor ni a sus pruebas.

## Control de integración
- Base: main 4bdd02ed8ced9d3daa58f27fe6c13c5a5f13b144.
- Integrado: optimistic-wozniak (SKI y 1.37.10), por PR #35 con historial conservado.
- Integrado: eager-euler (guía de publicación de los 22 shorts de Risas).
- Integrado: tinta3d-humano (prototipo Tinta 3D, El mirador, pruebas y lecciones; builds de ambos cortos y cinco sync --check correctos, GPU real pendiente).
- Integrado: tinta3d-motor, cuya escena y lecciones están contenidas en tinta3d-humano; conserva la versión moderna 1.37.10 y el histórico de la sincronización 1.35.17 en el segundo padre. No se degrada el plugin.
- Integrados: la-ultima-tarde, escenarios-gpu-mar-bosque, vigilant-noether y zen-feynman. Conservadas las versiones más recientes de GPU, documentación y audio; se añadieron el corto, las lecciones, las protecciones restantes y la exportación reanudable.
- No borrar ramas, ni actualizar main hasta pasar sincronizaciones, builds y pruebas de película (incluidas audio, captura y determinismo). Los PR existentes #28 y #29 siguen siendo independientes.

- Segunda integración: builds de La última tarde y banco GPU, sintaxis Python y JavaScript de los archivos modificados y cinco sync --check correctos. Captura audiovisual y GPU real pendientes.
