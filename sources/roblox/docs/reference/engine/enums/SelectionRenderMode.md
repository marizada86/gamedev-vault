---
title: "SelectionRenderMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SelectionRenderMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SelectionRenderMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SelectionRenderMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f302559670a14242092229f3ebaab798e23faab97e79f35f82fa1f73c92004fc
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SelectionRenderMode

Controls how selected objects are highlighted in Roblox Studio.

- **Kind:** enum

## Description

Specifies the visual style used to highlight selected objects in Roblox
Studio. This enum is used by the `RenderMode` property, which defaults to
[`Enum.SelectionRenderMode.Outlines`](SelectionRenderMode.md).

## Items

- **Outlines** (value 0) — Renders selected objects using an outline drawn along each object's edges.
- **BoundingBoxes** (value 1) — Renders selected objects using a bounding box drawn around each object's extents.
- **Both** (value 2) — Renders selected objects with both outlines and bounding boxes simultaneously.
