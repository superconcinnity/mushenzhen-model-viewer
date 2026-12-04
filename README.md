# Mushenzhen 3D Model Viewer

A cleaned Mushenzhen architectural model packaged as an interactive Three.js and Edit3D project. The repository includes the viewer source, project configuration, a cleaned GLB asset, and a preview image.

## Download the Model

**[Download the cleaned GLB model — v1.0.0, 183.1 MB](https://github.com/superconcinnity/mushenzhen-model-viewer/releases/download/v1.0.0/mushenzhen-all-annotations-removed.glb)**

The download is a direct release asset; Git and Git LFS are not required. See the [v1.0.0 release page](https://github.com/superconcinnity/mushenzhen-model-viewer/releases/tag/v1.0.0) for version notes.

![Cleaned model overview](docs/images/cleaned-overview.png)

## Cleanup Applied

The following items were removed from the model:

- The suspended ceiling and mounting frame above the small activity area
- The silver-gray curtain cabin outside the building
- Eight overlapping colored scale figures
- The white signboard and its two slender support rods

The surrounding ground, building, roof structure, services, and other reference content were preserved. The original SketchUp file was not modified and is not included in this repository.

## Repository Contents

- `src/` — scene setup, cameras, lighting, materials, and camera tour
- `public/models/` — cleaned GLB model, tracked with Git LFS
- `data/` — Edit3D project state
- `.edit3d/` — Edit3D launcher and local package dependencies
- `docs/images/` — verified preview image

## Requirements

- Node.js 22.12 or later
- Git LFS for cloning the model asset
- The 3D Editor plugin for Kimi Work when running the editable project

## Run the Viewer

Open this folder in Kimi Work with the 3D Editor plugin enabled, then run:

```bash
npm install
npm run dev
```

If the plugin location recorded in `.edit3d/plugin.json` does not match your machine, run the plugin's `scripts/run.mjs prepare` command from the installed 3D Editor plugin before starting the development server.

## Checks and Build

```bash
npm run check
npm run build
```

The production output is written to `dist/`.

## Model File

The cleaned asset is `public/models/mushenzhen-all-annotations-removed.glb` (approximately 183.1 MB). It is a static GLB snapshot of the cleaned model; native SketchUp parameters, dynamic components, and layer editing are not included.
