<p align="center">
  <img src="assets/claude-hollywood.png" alt="Almagre Studio: pixel art popcorn bucket with the little cup character Aguada in front" width="820">
</p>

<h3 align="center">Animated films made purely with code: art, music, and voices.</h3>

<p align="center">
  <a href="#install"><img alt="Claude Code Plugin" src="https://img.shields.io/badge/Claude%20Code-plugin-d4572a"></a>
  <img alt="Single HTML" src="https://img.shields.io/badge/output-single%20HTML-2b2b2b">
  <img alt="Zero libraries" src="https://img.shields.io/badge/libraries-0-2b2b2b">
  <img alt="Synthesized sound" src="https://img.shields.io/badge/sound-100%25%20synthesized-6a4c93">
  <a href="LICENSE"><img alt="CC BY-NC-SA 4.0 License" src="https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-blue"></a>
</p>

<p align="center">
  <a href="README.md">Español</a> | <b>English</b>
</p>

---

**Almagre Studio** is a skill for Claude that turns an idea into an animated short film from 1 to 10 minutes long.

- **A single HTML file.** Opens directly in any browser and requires no server, external libraries, or external image assets.
- **Everything stems from code:**
  - Watercolor and 3D backgrounds;
  - Characters;
  - Sunlight beams filtering through window blinds;
  - Dust motes suspended in the air;
  - Simulating drape and falling fabric;
  - Music, footsteps, sound effects, and 8-bit voices.
- **Claude works just like a studio:** writes the script by acts, choreographs camera shots, and paints every texture piece by piece. It then composes the procedural soundtrack and audits its own work frame by frame before delivery.

## ▶ Watch it in action: *Claude Hollywood 101*

<p align="center">
  <a href="https://htmlpreview.github.io/?https://github.com/Anoth3rHellsing/Almagre-Studio/blob/main/claude-hollywood-101.html">
    <img src="assets/claude-hollywood-101.gif" alt="Clips from Claude Hollywood 101: Aguada in the greenhouse, world frozen into wireframe, watercolor layering, slow motion stone, and title card" width="720">
  </a>
</p>

In this 3:26 short, **Aguada**, a little pixel-art cup with an artist's beret, explains how the skill works from inside the very world the skill drew:

1. Freezes the greenhouse to reveal its mathematical 3D skeleton.
2. Paints a watercolor wash layer by layer.
3. Throws a stone in slow motion.
4. Strikes the greenhouse glass panels like musical notes.

**[Watch Claude Hollywood 101](https://htmlpreview.github.io/?https://github.com/Anoth3rHellsing/Almagre-Studio/blob/main/claude-hollywood-101.html)** (with audio, in Chrome or Edge). You can also download [`claude-hollywood-101.html`](claude-hollywood-101.html) and open it locally.

## Install

### In Claude Code

```text
/plugin marketplace add Anoth3rHellsing/Almagre-Studio
/plugin install sumi-e-canvas-film@almagre-studio
```

In a single line (Claude Code 2.1.275 or newer):

```text
/plugin install sumi-e-canvas-film --marketplace Anoth3rHellsing/Almagre-Studio
```

From your terminal:

```bash
claude plugin marketplace add Anoth3rHellsing/Almagre-Studio
claude plugin install sumi-e-canvas-film@almagre-studio
```

### In claude.ai or Claude Desktop

1. Download **[`dist/sumi-e-canvas-film.zip`](dist/sumi-e-canvas-film.zip)**.
2. In Claude, go to **Customize → Skills**, click **+ → Create skill → Upload a skill**, and select the zip file.
3. Make sure **Code execution** and **File creation** are enabled in your settings.

### Update

> **Already have the skill? Update it.** Current version: **1.37.10** ([changelog](CHANGELOG.md)). Since 1.34, `SKILL.md` is lighter (with `REGLAS.md` to get started and `LEGADO.md` holding everything from before) and Claude will automatically let you know when a newer version is out.

In Claude Code (then restart Claude Code):

```bash
claude plugin marketplace update almagre-studio
claude plugin update sumi-e-canvas-film@almagre-studio
```

In claude.ai or Claude Desktop: download [`dist/sumi-e-canvas-film.zip`](dist/sumi-e-canvas-film.zip) again and upload it under **Customize → Skills** in place of the old one.

## How to use

Ask for a movie just like you would commission an animation studio:

```text
/sumi-e-canvas-film:sumi-e-canvas-film assisted
I want a 4-minute short film: an old antique teapot gets lost in a Tokyo night market
and finds its way home by following the aroma of tea. Gentle, tender mood, rainy night, warm lanterns.
```

If you don't invoke it by its explicit name, natural language works too: *“Make me an animated watercolor intro for my channel…”*.

| Mode | How Claude works |
|---|---|
| `control` (default) | Asks a single round of 3–5 clarifying questions, fills in blanks, and shows you the decisions before building. |
| `auto` | Works autonomously from your initial concept and constraints. Proposes shots, scenes, and music entirely on its own. |
| `assisted` | Collaborates with you first on style, character design, and the beat-by-beat storyboard. Builds only when you say "go". |

Upon completion, it outputs the standalone `.html` file and, if you are in claude.ai, renders it as an interactive artifact ready to play and share.

## Capabilities

| | |
|---|---|
| 🖌️ **Watercolor & Sumi-e** | Ink bleeding, multi-layered washes, wet edges, breathable paper texture, calligraphic brushstrokes. |
| ✂️ **Cut-out paper art** | Layered shadows, laser-cut windows with backlighting, paper cityscapes shifting from day to night. |
| 🏠 **Detailed 3D scenes** (*Escenarios* engine) | Brickwork, herringbone wood flooring, brushed steel, and marble painted surface by surface. Real sunlight through window blinds, suspended dust motes, cloth simulation, reflective puddles, steam, day and night atmospheres. |
| 👾 **Pixel-art characters** | Geometric pixel shadows, reflections, dynamic lighting across sprites, procedurally generated background townsfolk. |
| 💬 **RPG-style dialogue** | Text boxes with portraits and **8-bit audio bleeps** whose cadence shifts with emotion (hurry, sleepy, exhausted), plus time-of-day badges. |
| 🎵 **Procedural sound** | Character themes, atmospheric beds, foley (wooden clogs, bells, flares) and LUFS-metered mixing. Zero audio samples or third-party AI voice vendors required. |
| 🎬 **Cinematic language** | Three-act scripts, push-ins, low angles, insert close-ups, slow motion, ink bleeding wipes, and pixel-dissolve transitions. |
| 🔍 **Automated QA** | Frame captures, contact sheets, automated audio event audits, and frame-time (ms) benchmarks before delivery. |

## Made with the skill

<p align="center">
  <img src="assets/entre-el-vapor-y-el-bit.jpg" alt="Nine frames from Entre el Vapor y el Bit: Teo's studio, Almagre street, Molienda cafe, greenhouse, frying pan, plating, kitchen flare, greenhouse by night, and Teo asleep" width="820">
</p>

| Film | Runtime | Highlights |
|---|---|---|
| **[Entre el Vapor y el Bit · Crónica de dos Estrellas](https://claude.ai/artifact/X2gP4MZQSCj5p5PDUGTahL)** ([html](entre-el-vapor-y-el-bit.html)) | 7:58 | A full day with Teo Cazorla, a copper saucepan who works as chef at a two-star restaurant: from rushing awake at dawn to midnight calm. Six 3D environments, seven characters, 8-bit dialogues. |
| **[Claude Hollywood 101](https://htmlpreview.github.io/?https://github.com/Anoth3rHellsing/Almagre-Studio/blob/main/claude-hollywood-101.html)** ([html](claude-hollywood-101.html)) | 3:26 | The introductory lesson: Aguada explains the skill from inside a sunlit Victorian greenhouse in autumn. |
| **[Lo-Fi Codes](https://htmlpreview.github.io/?https://github.com/Anoth3rHellsing/Almagre-Studio/blob/main/lo-fi-codes.html)** ([html](lo-fi-codes.html)) | 3:36 | Animated backgrounds set to synthesized lo-fi music: greenhouse, city, cafe, drive, open sea. |
| “Kurenai”, “El Juramento Roto” (3 episodes & trailer), “El Invernadero de Cristal y Ceniza”, “Atlas de ciudades” | 3–10 min | Watercolor, cut-out paper, silhouettes, and ink magic. Found in [`Claude-Hollywood/peliculas/`](Claude-Hollywood/peliculas/). |

## Under the hood

```mermaid
flowchart LR
  A[Concept or Ticket] --> B[Script by Acts<br/>Timing Table]
  B --> C[Environments: Textures painted once<br/>onto 3D rectangles]
  C --> D[Choreography, Camera<br/>& Dialogues]
  D --> E[Score & Foley<br/>WebAudio]
  E --> F[Build: Single HTML file]
  F --> G{Screenshots, Contact Sheets,<br/>Audio Test, Frame Time ms}
  G -- Fix --o C
  G -- Ready --> H[Delivery: .html + artifact]
```

- **Everything is a function of time:** Every frame is computed deterministically from `t`, allowing instant scrubbing to any second (`?t=SEC`) for instant verification without linear playback.
- **Static assets render once, dynamic elements live:**
  - Procedural textures and sprites are generated on load;
  - Each animation frame simply projects them, sorted by depth (Z-buffer), and applies lighting.
- **The skill learns:** Every completed film logs bugs, optimizations, and director notes into [`LECCIONES.md`](Claude-Hollywood/LECCIONES.md), making future films higher quality.

## Repository contents

| Path | Description |
|---|---|
| [`plugins/sumi-e-canvas-film/`](plugins/sumi-e-canvas-film/) | **The publishable skill**: instructions, guides, QA testing scripts, and a ready-to-run template (Escenarios engine + a 20-second demo scene). |
| [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) | The `almagre-studio` marketplace registry for Claude Code. |
| [`dist/sumi-e-canvas-film.zip`](dist/sumi-e-canvas-film.zip) | Pre-packaged zip archive ready to upload to claude.ai. |
| [`Claude-Hollywood/lienzo/`](Claude-Hollywood/lienzo/) | **The Lienzo engine**: painted 2D in watercolour, ink, cut paper or gouache, with jointed characters. Template and sample tale in `plugins/sumi-e-canvas-film/skills/sumi-e-canvas-film/assets/plantilla-2d/`. |
| [`plugins/almagre-3d/`](plugins/almagre-3d/) | **The 3D variant** (`/plugin install almagre-3d@almagre-studio`): its own WebGL2 engine with a free camera, shadows, bounced light and water; short docs and one-command verification. Zip: [`dist/almagre-3d.zip`](dist/almagre-3d.zip). |
| [`plugins/almagre-2d/`](plugins/almagre-2d/) | **Almagre 2D** (`/plugin install almagre-2d@almagre-studio`): 2D pixel art with real depth, in the style of the SKI and Ramiro Lagos series. Zip: [`dist/almagre-2d.zip`](dist/almagre-2d.zip). |
| [`plugins/almagre-2-5d/`](plugins/almagre-2-5d/) | **Almagre 2.5D** (`/plugin install almagre-2-5d@almagre-studio`): the same characters as cardboard cutouts in a real 3D world (Paper Mario style). Zip: [`dist/almagre-2-5d.zip`](dist/almagre-2-5d.zip). |
| [`plugins/almagre-musica/`](plugins/almagre-musica/) | **Almagre Música** (`/plugin install almagre-musica@almagre-studio`): original music for games and films, made only with code: combat layers, seamless loops and measured loudness. Written in Spanish. Zip: [`dist/almagre-musica.zip`](dist/almagre-musica.zip). |
| [`Claude-Hollywood/`](Claude-Hollywood/) | The complete animation studio:<br>• Rendering engines (watercolor, 2.5D rig, backgrounds, Escenarios);<br>• Source code for each film;<br>• Fictional universe brands and pixel cast;<br>• Technical manuals (`ESCENARIOS.md`, `FONDOS.md`, `RIG.md`) and lessons. |
| `*.html` | Three sample films, ready to double-click and watch in your browser. **All the others** (the Almagre season, specials and earlier films) are archived in [AlmagreStudios-peliculas](https://github.com/Anoth3rHellsing/AlmagreStudios-peliculas); the games live in [AlmagreStudios-ArchivosdeAgua](https://github.com/Anoth3rHellsing/AlmagreStudios-ArchivosdeAgua). |

To create a new film directly from the template without AI generation:

```bash
cp -r plugins/sumi-e-canvas-film/skills/sumi-e-canvas-film/assets/plantilla my-film
cd my-film && python build.py      # → dist/film.html (open with ?t=5 for testing mode)
```

## Contribute lessons (optional)

Every film records what it learned in [`LECCIONES.md`](Claude-Hollywood/LECCIONES.md), helping the next film avoid past mistakes.

- **If you build something with the skill**, your experience can help: a bug and its fix, or a visual technique that looked great.
- **Claude will ask you once at the end.** If you agree, it will show you the lesson draft before submitting, never including personal data. If you decline, it won't ask again.
- **You can also contribute manually** using the [«Submit a lesson» issue template](https://github.com/Anoth3rHellsing/Almagre-Studio/issues/new?template=leccion.yml).

Completely optional, and hugely appreciated! 🍿

## License

[CC BY-NC-SA 4.0](LICENSE) — Copyright (c) 2026 Nicolas Mejia Vargas.

- **You may** use, study, modify and fork this project, as long as you give credit and link to the repository.
- **You may not** sell the skill, the engines or the code, or charge for access to them.
- **Forks and derivatives** must be released under this same license.
- **What you make with the skill is yours:** you may use and sell your films, videos and intros, including commercially. This project's own characters and worlds (Aguada, Teo…) are not covered by that permission. See [`LICENSE`](LICENSE) for the details.

The characters, fictional brands, and film worlds are original creations of this project, except *El Juramento Roto*: an unofficial, non-profit fan film set in the Harry Potter universe, not affiliated with J.K. Rowling, Warner Bros., or their licensees. Almagre Studio is not official Anthropic content.
