---
title: "DragDetectorDragStyle"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DragDetectorDragStyle.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DragDetectorDragStyle.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DragDetectorDragStyle
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9292353fd9bf0be6debf49a93aad05262aef5d79c2366ddcdf3ee64c7e790455
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DragDetectorDragStyle

Used with [`Class.DragDetector`](../classes/DragDetector.md) as the paradigm to generate proposed motion,
given a stream of cursor rays.

- **Kind:** enum

## Description

Used with [`Class.DragDetector`](../classes/DragDetector.md) as the paradigm to generate proposed motion,
given a stream of cursor rays.

## Items

- **TranslateLine** (value 0) — 1D motion along the detector's [`Axis`](../classes/DragDetector.md), by default the world **Y** axis.
- **TranslatePlane** (value 1) — 2D motion in the plane **perpendicular** to the detector's [`Axis`](../classes/DragDetector.md), by default the world **XZ** plane.
- **TranslatePlaneOrLine** (value 2) — 2D motion in the plane **perpendicular** to the detector's [`Axis`](../classes/DragDetector.md) and, when the modifier is active, 1D motion along the detector's [`Axis`](../classes/DragDetector.md).
- **TranslateLineOrPlane** (value 3) — 1D motion along the detector's [`Axis`](../classes/DragDetector.md) and, when the modifier is active, 2D motion in the plane **perpendicular** to the detector's [`Axis`](../classes/DragDetector.md).
- **TranslateViewPlane** (value 4) — 2D motion in the plane perpendicular to the camera's view. In this mode, the plane is constantly updated, even while dragging, and will always face the camera's current view.
- **RotateAxis** (value 5) — Rotation about the detector's [`Axis`](../classes/DragDetector.md), by default the world **Y** axis.
- **RotateTrackball** (value 6) — Trackball rotation, further customized through the [`TrackballRadialPullFactor`](../classes/DragDetector.md) and [`TrackballRollFactor`](../classes/DragDetector.md) properties.
- **Scriptable** (value 7) — Calculates desired motion via a custom function provided through [`SetDragStyleFunction()`](../classes/DragDetector.md).
- **BestForDevice** (value 8) — **TranslatePlaneOrLine** for mouse and gamepad; **TranslatePlane** for touch; **6DOF** for VR.
