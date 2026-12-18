---
title: "SlimTintMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SlimTintMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SlimTintMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SlimTintMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6ff43aff133dd9acab2c46ec67bd60e12027d98ec32b2a43c01154e3810c2e0b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SlimTintMode

Determines the color-coding mode used by the SLIM debug tint overlay in the
Developer Console.

- **Kind:** enum

## Description

Determines the color-coding mode used by the SLIM debug tint overlay. Select a
mode via the **DebugVisualizations** panel in the Developer Console to
color-code meshes by different criteria.

## Items

- **None** (value 0) — No tint is applied. Meshes render with their normal appearance.
- **LevelOfDetail** (value 1) — Colors each mesh by its current level of detail. Blue is the coarsest, red the finest, and every rank in between maps to a fixed color. A given color always means the same LOD rank across every mesh, with the exception that each mesh's own highest available LOD is always shown red.
- **DataModelState** (value 5) — Colors SLIM models by whether their DataModel instances are streamed in or out. Green indicates streamed in (full DataModel present); yellow indicates streamed out (a placeholder). Both are still rendered via SLIM.
- **TranscoderStatus** (value 6) — Colors each SLIM model by its [`Enum.SlimTranscoderStatus`](SlimTranscoderStatus.md). Follow the link to see which color maps to each status.
