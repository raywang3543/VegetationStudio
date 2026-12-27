# Vegetation Studio & Rock Studio (`foliage-mass-prototype`)

[简体中文](README.zh-CN.md)

> **Try it online (GitHub Pages)**
> - **[Classic Tree Studio (main entry)](https://koerye.github.io/foliage-mass-prototype/)** — Generate vegetation including bamboo, lotus, feathery trees, and low-branch bonsai. Sculpt trunks, edit branches, leaves, and normals with SpeedTree-style tools, use Texture Workshop v2, manage LODs, and export GLB/FBX.
> - **[Scene Studio](https://koerye.github.io/foliage-mass-prototype/scene.html)** — Place unlimited assets from the connected tree library. Paint grass and terrain materials with Unreal-style brushes linked through RVT, set distant LODs, and capture transparent cutouts.
> - **[AI mode and gallery](https://koerye.github.io/foliage-mass-prototype/ai.html)** — Drop an image to extract a multipart plant. Use agent tools, a cutout brush, the gallery, and whole-plant or individual part editing.
> - **[Rock Studio](https://koerye.github.io/foliage-mass-prototype/rock.html)** — Sculpt three layers of geological facets. Use the C2 explicit Boolean workflow with 512 PBR, choose painterly or cel shading, and export GLB.
> - **[Clay Studio](https://koerye.github.io/foliage-mass-prototype/clay.html)** — Explore 23 fully 3D matte polymer-clay presets, four no-code blueprint species, and 70 independent controls. Edit clusters, branches, and blocks in 3D. Use watertight, shape-preserving QEM simplification for real-time LODs and export `LOD0~LOD3.zip`.
> - **[Sketch Studio](https://koerye.github.io/foliage-mass-prototype/sketch.html)** — Draw branches with a three-layer snapping brush to build trees in 3D. Add stylized leaf cards and wind, then send the result to Blender with one click.
> - **[Changelog (CHANGELOG.md)](./CHANGELOG.md)** — Full list of changes and features in `v1.2.0`.
>
> 💡 **Local and desktop use.** The repository includes the author's **customized default tree presets**, **personal preset library and sample scenes** (`user-presets/`), and **procedural texture library** (`user-textures/library.json`). Use the web app (`pnpm run dev`), the dual-mode Electron client (`pnpm run electron` / `pnpm run dist:win`), the one-click Blender bridge, or the **31 built-in MCP tools** (`pnpm run mcp`).

A real-time studio for creating procedural 3D vegetation and rocks and assembling scenes for games and stylized 3D environments. Built with **TypeScript, Three.js, WebGL 2, Vite, and Electron**.

---

## Preview

| Tree species and stylized leaf shapes | AI example · Twisted ancient cherry |
| :---: | :---: |
| ![Tree species and stylized leaf shapes](docs/images/presets-and-styles.png) | ![Twisted ancient cherry](docs/images/sakura-twist.png) |

| Sculpted trunk folds and seamless primary branch joints | Texture Workshop v2 · Reference wipe and reconstruction |
| :---: | :---: |
| ![Sculpted trunk folds](docs/images/wood-sculpt-v3.png) | ![Texture Workshop v2](docs/images/texgraph-v2.png) |

| Rock Studio · Stylized rocks | Six GLB export options including high-poly normals, AO, and UV1 wind |
| :---: | :---: |
| ![Rock Studio](docs/images/rock-studio.png) | ![GLB export settings](docs/images/glb-export-options.png) |

| SpeedTree-style 3D branch editing | Gallery · Flowering green shrubs |
| :---: | :---: |
| ![SpeedTree-style branch editing](docs/images/speedtree-node-edit.png) | ![Flowering green shrubs](docs/images/flowering-bush.png) |

---

## Core features

### 1. Procedural vegetation and flower bed layouts
- **Broadleaf and ornamental trees.** Generate branching skeletons with multiple levels, open space beneath the canopy (`canopyLift`), flattened foliage pads (`padFlatten`), twisted ridges, and exposed roots. Presets include rounded and spreading crowns, tall feathery trees (`feathery` with fine leaf cards), low-branch cloud bonsai, cherry bonsai, autumn red maple, weeping willow, an ancient wishing tree, tangled deadwood, and twisted old trunks.
- **Bamboo, lotus, conifers, palms, shrubs, solid 3D grass, and ferns.** Options include realistic or cartoon bamboo with tapered double-rimmed joints and V-fold leaf fans, emergent and floating lotus leaves, folded pine cards, palms with growth rings and clusters of coconuts, and solid grass blades made entirely from geometry.
- **Standalone flower beds with or without stems.** Stem mode includes an alpha texture slot for botanical stems and leaves. Switch between **mounds, squares, strips, rings, and arrays** with a click.

### 2. Trunk sculpting v3 and real-time perceptual HSL adjustments
- **Trunk sculpting and seamless manifold joints.** Features include anchored ridges, continuous buttress roots, compression folds at bends, seamless primary branch welds across cylindrical UV seams, and antialiased flow-field UVs. Adjusting bark or sculpting parameters rebuilds only the affected wood geometry in place for roughly 8× faster updates.
- **Live perceptual recoloring.** Perceptual HSL hue mapping for hand-painted leaves and custom bark textures lets you adjust inner foliage, outer foliage, and bark colors while keeping them clear and saturated.
- **Upward-facing moss in world space.** Render painterly moss in real time based on world-space normals and root grooves, with a `0 ms` GPU slider response.

### 3. SpeedTree-style nodes, direct 3D leaf editing, and custom normals
- **Canopy profile and global branch offsets.** Shape a mirrored SVG curve with five draggable points and default, vase, pagoda, or wide umbrella presets. Adjust starting height, azimuth, and XYZ offsets for all branches.
- **SpeedTree-style branch nodes.** Select the trunk, primary branches, or side branches in 3D. Shape them with gold length handles, concentric elevation arcs, and four-point 3D splines. **Drag the green root along the trunk or use `Shift+drag` for free 3D offsets.** Remove leaves from one branch, prune a subtree (`Delete`), or undo up to 30 steps (`Ctrl+Z`).
- **🍃 Direct leaf editing.** Click a branch or canopy to add a draggable 3D leaf cluster. Adjust radius, flattening, density, leaf size, and local tint. Five 3D brushes **add density, thin, resize, tint, or erase**. Edits work with undo, JSON, LOD, and GLB/FBX export.
- **Custom leaf normals with Normal Transfer and 3D brushes.** Choose from six projection modes and drag the cyan projection center in 3D. Comb, brighten, bulge, or smooth the canopy surface and inspect RGB normals live. GLB exports preserve all custom `NORMAL` values.

### 4. Substance-style Texture Workshop v2 and live texture library
- **60 fps node graph in a dedicated Web Worker.** Combine bark, noise, leaf, flower, distortion, curvature AO, palette mapping, and outline nodes. Drag vector elements at 1:1 scale (`Vector Layout`). Build arbitrary `N×M` atlases or **asymmetric eight-region oak leaf atlases (`Atlas Compose`)**. All PBR channels (`BaseColor / Normal / Height / Roughness`) update the tree live and persist in `user-textures/library.json`.
- **Reference comparison and AI reconstruction.** Compare an imported image using a **wipe, translucent overlay, difference heatmap, or source-pixel eyedropper**. Choose ✨ Analyze Draft → ⚡ Auto Optimize to turn the reference into an editable graph and apply it to the tree.

### 5. AI mode for agents and image-based multipart plant generation
- **Built-in image analysis with no dependencies and a schema/JSON interface for agents.** Give a reference image and source code to an agent such as DeepSeek or Codex to generate a 3D plant from the underlying parameters. Alternatively, drop the image onto a blank canvas to extract parts automatically and refine them with the cutout brush.
- **Whole-plant synchronization, isolated editing, and gallery.** By default, color, lighting, and LOD changes apply to the whole tree. Enable node editing to adjust individual parameters, poses, and texture overrides. Browse the gallery with live 3D hover previews, favorites, and management tools.

### 6. Rock Studio for stylized rocks (`/rock.html`)
- **Three layers of geological cuts and face-weighted normals.** Closed convex polyhedra and continuous normals across bevels keep joints seamless. Choose **painterly shading** with sand, moss, or snow on top and dry-brushed edges, or **cel shading** with four tonal steps and broken highlight lines.
- **Six presets.** Start with a sand-topped faceted rock, a cel-shaded stone, a chiseled rock with chipped edges, a broad flat-edged boulder, a mossy forest boulder, or a natural rock pile. Switch between finished, clay, and wireframe views. Randomize the shape, import or export JSON, or export GLB.

### 7. Scene Studio, Electron, MCP, and multi-format export
- **Scene Studio (`/scene.html`).** Place unlimited trees, flowers, grass, rocks, and multipart AI scenes. **Two-way access to the tree library** via `★ My Library` and `🌳 Tree Asset Library` includes custom textures and live cross-page updates. Save a selected plant back to the presets in one click. Use Unreal-style vegetation brushes, hand-painted terrain materials with live RVT grass color and normal blending, automatic `THREE.LOD` for distant objects, and a reference wipe.
- **Dual-mode Electron app and built-in MCP server.** Use hot reload (`pnpm run electron:dev`), package a portable Windows `.exe` (`pnpm run dist:win`), or run 31 structured MCP tools (`pnpm run mcp`). AI agents can generate trees, tune settings, assemble scenes, and capture screenshots for review.
- **Save the full state as a default preset and export in multiple formats**
  - Export **merged or split GLB**, **separate `glTF + textures/*.png`**, **standard binary `FBX 7.4 + textures/*.png`**, **one-click `LOD0~LOD3.zip`**, or **transparent PNG** across the four studios.
  - Bake procedural bark automatically to BaseColor and Normal PNGs, optionally bake gradients for solid 3D grass, bake high-poly sculpted normals and cavity AO in a dedicated Worker (OpenGL/DirectX), and include wind weights in `UV1 / TEXCOORD_1`.

### Sculpt terrain in Scene Studio

Choose a meadow or path tile and press **H**. Drag to raise, lower, smooth or flatten toward a target elevation. Hold Shift to reverse raising and lowering. Use the bracket keys or Shift and the wheel to change radius. Undo restores the entire stroke. **T** paints surface materials and **B** paints grass. Grass follows the surface. Unlocked objects keep their vertical offset at the pivot and attached vines follow their host. Check wide assets on steep slopes.

- Save the scene or scene JSON to keep editing. Reset clears only the elevation field.
- Import an 8-bit or 16-bit grayscale PNG up to 4096 × 4096 and 32 MB. Set black and white elevations in metres before importing. The image resamples to the full tile. Export uses a 129 × 129, 16-bit grayscale PNG with black at −8 m and white at +8 m. Use those endpoints for reimport.
- GLB contains the mesh. Export terrain JSON from the same scene state for gameplay. Version 1 stores tile width in metres (`size`), samples per side (`resolution`) and signed millimetres (`heightsMm`). Samples start at (−X, −Z) and run right along +X, then down along +Z. Each cell splits from top right to bottom left.
- MCP `scene_grass_and_terrain` accepts `heightAction` (`raise`, `lower`, `smooth`, `flatten`, `sample`, `reset`), `x`, `z` and `heightOptions` (`radius`, `strength`, `target`). Set `includeTerrain: true` in `scene_export_glb` to also write the adjacent `.terrain.json` and return `terrainPath`.

### Load scenes and lighting in Three.js

Under **Scene Assembly → Export GLB**, leave **Also export Three.js lighting JSON** checked. Desktop saves the GLB and matching `.lighting.json` side by side. The browser downloads a ZIP containing both. For MCP, call `scene_export_glb` with `includeLighting: true`. The returned `lightingPath` points to the JSON beside the GLB.

Load the GLB with `GLTFLoader`. Read the lighting file with `fetch` and recreate Three.js lights from its fields. This example assumes you have already created `scene` and `renderer` and are using the Three.js version indicated by `threeRevision` in the file. Light positions and targets use world coordinates. Colors use hexadecimal sRGB.

```js
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const [gltf, lighting] = await Promise.all([
  new GLTFLoader().loadAsync('/models/forest.glb'),
  fetch('/models/forest.lighting.json').then(response => {
    if (!response.ok) throw new Error(`Failed to load lighting file (${response.status})`)
    return response.json()
  }),
])

const { shadowMap, ...rendererSettings } = lighting.renderer
Object.assign(renderer, rendererSettings)
Object.assign(renderer.shadowMap, shadowMap, { needsUpdate: true })
scene.background = lighting.background ? new THREE.Color(lighting.background) : null

for (const source of [lighting.lights.key, lighting.lights.fill]) {
  const light = new THREE.DirectionalLight(source.color, source.intensity)
  light.position.fromArray(source.position)
  light.target.position.fromArray(source.target)
  light.castShadow = source.castShadow
  if (source.shadow) {
    const { camera, mapSize, ...shadowSettings } = source.shadow
    Object.assign(light.shadow, shadowSettings)
    light.shadow.mapSize.fromArray(mapSize)
    Object.assign(light.shadow.camera, camera)
    light.shadow.camera.updateProjectionMatrix()
  }
  scene.add(light, light.target)
}

const sky = lighting.lights.hemisphere
const hemisphere = new THREE.HemisphereLight(sky.color, sky.groundColor, sky.intensity)
hemisphere.position.fromArray(sky.position)
scene.add(hemisphere, gltf.scene)
```

Set `castShadow` and `receiveShadow` on imported meshes as needed. When lights or shadow casters move, enable `renderer.shadowMap.autoUpdate` or set `needsUpdate = true` to refresh the shadows. If the scene already has lights, remove the ones previously illuminating the asset when applying this configuration.

---

## Quick start

Launch the desktop app with `pnpm run client`, `./start-client.sh`, or `start-client.bat`. For standalone clones, the first launch installs Electron in `.electron/<version>/<platform>-<arch>/` inside the repository. As SakuraGame submodules, the seven tools share `ThirdParty/.electron/`. After updating, run `pnpm install --frozen-lockfile` to apply the Electron patch specified in the lockfile.

### Requirements
- **Node.js** `24.x`
- **pnpm** `10.30.1`
- A modern browser with **WebGL 2** support (Chrome, Edge, or Firefox)

### Dependency profiles

On a fresh checkout, `pnpm install --frozen-lockfile` installs the runtime. Web, desktop and MCP-launched source clients reuse `dist/`. The headless texture CLI builds and caches its evaluator separately on first use. MCP requests reuse the running service. From the runtime profile, builds release temporary packages on success or failure.

Use `pnpm run setup:build` to keep build tools or `pnpm run setup:dev` for the full development environment. Test scripts can select the latter automatically. After development or a previous full install, run `pnpm run setup:runtime` to remove local tooling and keep builds, the pnpm store and Electron.

### Install and launch

```bash
pnpm install --frozen-lockfile
pnpm run preview
```

Open `http://127.0.0.1:7006/`. For hot reload, run `pnpm run dev` on port 7005.

| Entry path | Description |
| --- | --- |
| `/` (or `/broadleaf.html`) | **Classic Tree Studio (main entry)** for procedural vegetation, trunk sculpting, branch, leaf and normal editing, Texture Workshop v2, LODs, and the preset library |
| `/scene.html` | **Scene Studio** for placing multiple assets, browsing the tree library, painting grass and terrain with RVT brushes, distant LODs, and sample scenes |
| `/ai.html` | **AI mode (blank project)** with agent support, drag-and-drop multipart plant generation, gallery, and cutout brush |
| `/rock.html` | **Rock Studio** for faceted sculpting, painterly and cel shading, random shapes, and GLB export |
| `/legacy.html` | **Legacy studio** for comparing broadleaf and pine cards |

On Windows, double-click or run `start.cmd`.

```bat
start.cmd            :: Open Classic Tree Studio by default
start.cmd scene      :: Open Scene Studio (/scene.html)
start.cmd ai         :: Open AI mode (/ai.html)
start.cmd rock       :: Open Rock Studio (/rock.html)
```

### Build, package, and test

```bash
# TypeScript type check and Vite production build
pnpm run build

# Run the Vitest suite
pnpm test

# Launch Electron or package a portable Windows EXE
pnpm run electron
pnpm run dist:win
```

> Optional visual browser checks with Python Playwright (`tests/*_browser.py`) require Chrome and the `playwright` and `Pillow` Python packages.

---

## Directory structure

```text
Vegetation Studio/
├── index.html                 # Classic Tree Studio main entry
├── broadleaf.html             # Compatibility entry for Classic Tree Studio
├── scene.html                 # Scene Studio
├── ai.html                    # Image-based multipart AI studio
├── rock.html                  # Rock Studio
├── legacy.html                # Legacy studio
├── start.cmd                  # Windows launcher
├── electron/                  # Dual-mode desktop shell and local services (app-server / main / preload)
├── mcp/                       # MCP server and 31 structured tools for AI agents
├── user-presets/              # 14 customized tree defaults, personal library, and sample scenes
├── user-textures/             # Local live library of 12 procedural textures and PBR assets
├── src/
│   ├── tree/                  # Plant engine, skeletons, trunk sculpting, bamboo, lotus, leaf editing, normals, flowers, baking, LOD
│   ├── assembly/              # Scene assembly, grass and terrain RVT brushes, samples, and cross-studio sync
│   ├── rock/                  # Faceted rock sculpting and painterly and cel shaders
│   ├── texgraph/              # Texture Workshop v2, Web Worker evaluator, and reference reconstruction
│   ├── studio/                # Studio UI, branch, leaf, and normal editors, presets, export dialogs, and logs
│   ├── ai/                    # AI image analysis, cutout brush, multipart scenes, and gallery
│   ├── broadleaf/             # Leaf cards, stylized SSS and wind shaders, and legacy studio
│   ├── export-glb.ts          # glTF/GLB and separate textures, batching, slots, moss and bark baking, UV1 wind weights
│   ├── export-fbx.ts          # Standard binary FBX 7.4 + textures/*.png export
│   ├── export-zip.ts          # Lightweight PKZIP for separate textures and LOD0~LOD3.zip
│   └── viewport.ts            # Three.js viewport, four camera positions, cutouts, ambient light, and wind
├── scripts/                   # Local Vite persistence for presets and textures, headless texture CLI
├── presets/                   # Default JSON presets
├── public/showcases/          # 3D gallery thumbnails
├── textures/                  # Bundled placeholder and procedural textures
├── experiments/               # Early pine and fir branch card comparisons
├── tests/                     # Vitest suite
└── docs/                      # Algorithm notes, changelog, and screenshots
```

---

## Further reading

- [Plant asset generation algorithms](docs/algorithm-notes.md) traces the early pine branch card experiments (A/B/C) and the development of multilevel branching for broadleaf trees.

---

## License

The [LICENSE](LICENSE) restricts **the software and source code to noncommercial use and permits unrestricted commercial use of generated assets**.

- **Software and source code — noncommercial use only**
  - **Permitted.** You may download, run, study, research, modify, and redistribute the software and source code free of charge for noncommercial purposes. Retain the copyright notice and `LICENSE` file. Individuals, companies, and AI agents may run the software or invoke its source code internally free of charge as a creative tool to produce assets.
  - **Prohibited.** Without the author's written permission, you may not use **the software, source code, or derivative software** commercially. This includes selling or sublicensing the software or source, bundling it in commercial software, game runtimes, or plugins, and deploying it as commercial SaaS, a paid online generation service, or a paid agent service.
- **Generated assets — unrestricted use, including commercial use**
  - Assets **created and exported in the software** or **generated by AI agents, MCP, or scripts invoking this source code** include 3D models (GLB/glTF/FBX/LOD), baked or procedural textures (PNG/WebP), and rendered screenshots. **All such assets may be used for any purpose, including commercial use**, with no royalties, revenue sharing, or mandatory attribution. Examples include commercial games, film, animation, advertising, commercial environments, and asset pack sales.
- **Repository permissions.** Only the author has write access. Visitors may browse and download the repository.
