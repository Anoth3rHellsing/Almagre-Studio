# AGENTS.md — Almagre Studio
El estudio y sus producciones pertenecen a Almagre. Trabaja en español salvo que el usuario indique otra cosa. Mantén un HTML autocontenido, Canvas 2D/WebGL2 y WebAudio sin dependencias de runtime; no cambies la identidad artística ni el canon.
- Lee `CLAUDE.md` como índice técnico y reglas históricas (omite las instrucciones exclusivas de Claude y sus comandos de instalación). No borres sus guías.
- Elige el skill de `.agents/skills/` según el motor. La única fuente de plantillas, guías y herramientas es `plugins/<skill>/skills/<skill>/`. Lee sus referencias por necesidad; consulta las lecciones por síntoma, no completas.
- Escenas y películas: guion por tiempos, simulación reproducible, cachear lo estático, evitar `ctx.filter` por cuadro, nombres únicos al concatenar, revisar plano, diálogos, sonido y rendimiento. Usa `?t=SEG` y `verifica.py`; informa pruebas que no puedas ejecutar.
- Al cambiar el motor, actualiza fuentes canónicas, versiones y changelog; sincroniza en orden: sumi-e, 3D, 2D, 2.5D, música (si existe). No edites copias publicadas a mano. Verifica con cada `sync.py --check`.
- En música original de Almagre usa el flujo procedural del estudio; no reproduzcas melodías protegidas ajenas. Voces externas solo por petición y con autorización. No envíes datos privados a servicios.
- Al tocar mapas, elenco o motor compartido avisa a Archivos de A.G.U.A.; `traer.py --comprobar` primero. No modifiques repos terceros sin petición.
- Entrega HTML y, si se pide, MP4; no prometas un Artifact específico de Claude. No publiques ni actualices plugins personales/servicios sin permiso. Conserva ramas y producciones durante migraciones; no hagas force-push ni borres refs.
