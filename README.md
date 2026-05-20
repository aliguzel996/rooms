# Rooms

Rooms is a web and Windows room-builder prototype for creating box or sphere rooms, placing window/glass openings, previewing lighting, and exporting scene outputs.

## Features

- Box room mode with editable floor width/depth, floor shell, wall height, wall shell, ceiling, and floor-closed behavior.
- Box chamfer controls with enable/disable, amount, segment count, optional floor chamfer, hover selection, per-chamfer editing, and apply-all support.
- Sphere room mode with editable radius, shell, segment count, optional floor, floor shell, wall/glass material mode, and glass blur for clear-to-frosted reflection.
- Window and wall-patch workflow for walls, ceiling, sphere surfaces, and slice-generated surfaces.
- Window editing with width, height, center, left/right offset, up/down offset, update, and remove controls.
- Symmetry toggle for paired box-room window placement.
- Slice plane tools with include-floor control and slice-end options for none, wall, or glass.
- Hover highlight for selectable walls, slice caps, chamfers, windows, and patches.
- Asset Library with chair, table, block, and panel assets.
- Floating Asset Layers panel for selecting/removing scene assets and editing selected object size, position, and rotation.
- Wireframe and Preview modes with line visibility, cut-line visibility, floor grid toggle, and grid segment control.
- Background controls for white/black/color/gradient scene backgrounds.
- Light controls for dome/HDRI reflection setup, sunlight yaw/height/power, global fill, contrast, bloom, and wireframe contour color.
- Camera navigation with orbit/pan/zoom, WASD movement, orthographic mode, and quick view presets.
- Movable/minimizable viewport panels for frame, view, export, and asset layers.
- Export tools for PNG/JPG images, SVG line export in wireframe mode, and FBX scene export.
- Web build and Windows installer output with the Rooms logo applied to web favicon and app icons.

## Builds

Current web build:

```text
Rooms web/
```

Upload the contents of `Rooms web/` to cPanel, not the folder itself.

Current Windows setup installer:

```text
Rooms windows/Rooms Setup.exe
```

Itch upload copy:

```text
Rooms itch/Rooms Setup.exe
```

`Rooms windows/win-unpacked/Rooms.exe` is not a standalone portable executable. It depends on the rest of the `win-unpacked` folder.

## Development

Install dependencies:

```bash
npm install
```

Run the Electron app:

```bash
npm run start
```

Build the web output:

```bash
npm run build:web
```

Build Windows and itch outputs:

```bash
npm run pack:windows
```

## Logo

The application logo source is `build/icon.svg`, generated from `Rooms_logo.svg`. The same logo is used for web favicon files, Electron app icon, Windows installer icon, and packaged app icon.
