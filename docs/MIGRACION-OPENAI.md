# Migración de Almagre a ChatGPT y Codex

Cinco adaptadores de proyecto en `.agents/skills/` y reglas en `AGENTS.md`, sin dependencia de Claude en su activación. Se conservan los plugins originales, sus guías y assets. No son instalaciones personales independientes; para usarlos desde un chat con acceso al repo, pedir el skill por nombre y abrir su SKILL.md. En Codex abrir el repositorio como proyecto. Para distribuirlos fuera del repo hará falta empaquetar cada skill completo y adaptar las referencias específicas de plataforma; no distribuir estos adaptadores solos.

## Control de integración
- Base: main 4bdd02ed8ced9d3daa58f27fe6c13c5a5f13b144.
- Integrado: optimistic-wozniak (SKI y 1.37.10), por PR #35 con historial conservado.
- Integrado: eager-euler (guía de publicación de los 22 shorts de Risas).
- Integrado: tinta3d-humano (prototipo Tinta 3D, El mirador, pruebas y lecciones; builds de ambos cortos y cinco sync --check correctos, GPU real pendiente).
- Pendientes de conciliación y validación: tinta3d-motor, la-ultima-tarde, escenarios-gpu-mar-bosque, vigilant-noether y zen-feynman. Conservar sus referencias; comparar contra esta integración, no asumir que los cambios antiguos sean únicos.
- No borrar ramas, ni actualizar main hasta pasar sincronizaciones, builds y pruebas de película (incluidas audio, captura y determinismo). Los PR existentes #28 y #29 siguen siendo independientes.
