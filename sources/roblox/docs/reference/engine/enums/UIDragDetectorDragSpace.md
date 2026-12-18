---
title: "UIDragDetectorDragSpace"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UIDragDetectorDragSpace.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UIDragDetectorDragSpace.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UIDragDetectorDragSpace
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 991a529c6ab81fca82463d232016f1bd498198b94555173ae1426b948a8828c6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIDragDetectorDragSpace

Used with [`Class.DragDetector`](../classes/DragDetector.md) to set the paradigm which defines the space of
inputs/outputs from a custom drag function.

- **Kind:** enum

## Description

Used with [`Class.DragDetector`](../classes/DragDetector.md) to set the paradigm which defines the space of
inputs/outputs from a custom drag function registered through
[`SetDragStyleFunction()`](../classes/UIDragDetector.md) or
[`AddConstraintFunction()`](../classes/UIDragDetector.md).

## Items

- **Parent** (value 0) — Designates the input and return values' space as the local space of the detector's parent [`Class.GuiObject`](../classes/GuiObject.md).
- **LayerCollector** (value 1) — Designates the input and return values' space as that of the [`Class.LayerCollector`](../classes/LayerCollector.md).
- **Reference** (value 2) — Designates the input and return values' space as that of the [`ReferenceUIInstance`](../classes/UIDragDetector.md). For [`DragRelativity`](../classes/UIDragDetector.md) and [`DragUDim2`](../classes/UIDragDetector.md) purposes, the `(0, 0)` origin is the absolute center position of the [`ReferenceUIInstance`](../classes/UIDragDetector.md). If [`ReferenceUIInstance`](../classes/UIDragDetector.md) is not `nil`, this will behave the same as **Parent**.
