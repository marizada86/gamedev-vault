---
title: "UIDragDetectorDragStyle"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UIDragDetectorDragStyle.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UIDragDetectorDragStyle.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UIDragDetectorDragStyle
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 20135b05374e0f6e964124b33e65280af79de50b4e0e0be12cd2ba61717aadc0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIDragDetectorDragStyle

Used with [`Class.UIDragDetector`](../classes/UIDragDetector.md) as the paradigm to generate proposed motion,
given a stream of input position vectors.

- **Kind:** enum

## Description

Used with [`Class.UIDragDetector`](../classes/UIDragDetector.md) as the paradigm to generate proposed motion,
given a stream of input position vectors.

## Items

- **TranslatePlane** (value 0) — 2D motion in the plane of the [`Class.LayerCollector`](../classes/LayerCollector.md).
- **TranslateLine** (value 1) — 1D motion along the detector's [`DragAxis`](../classes/UIDragDetector.md).
- **Rotate** (value 2) — By default, rotation about the absolute center position of the detector's parent [`Class.GuiObject`](../classes/GuiObject.md). If [`ReferenceUIInstance`](../classes/UIDragDetector.md) is set, rotation happens about that instance's absolute center position.
- **Scriptable** (value 3) — Calculates desired motion via a custom function provided through [`SetDragStyleFunction()`](../classes/UIDragDetector.md).
