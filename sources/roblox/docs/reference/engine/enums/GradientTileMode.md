---
title: "GradientTileMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/GradientTileMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/GradientTileMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/GradientTileMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 36b4ccef55e3071116bc94368e099f12dd90542d05b705198ca595dedff3c64a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GradientTileMode

Used alongside [`Class.UIGradient.TileMode`](../classes/UIGradient.md) to set how the gradient repeats.

- **Kind:** enum

## Description

Used alongside [`Class.UIGradient.TileMode`](../classes/UIGradient.md) to set how the gradient repeats
when the full sequence does not fully cover the parent [`Class.GuiObject`](../classes/GuiObject.md).

## Items

- **Clamp** (value 0) — Default mode where the color/transparency values at the start and end of the sequence extend infinitely, so the start values fill any area before the gradient and the end values fill any area after it.
- **Repeat** (value 1) — The gradient repeats by wrapping the color/transparency sequence tiles seamlessly from end back to start. This can produce a visible seam if the first and last color/transparency values in the sequence differ.
- **Mirror** (value 2) — The gradient reflects at each boundary so the color/transparency sequence ping-pongs. This produces a smooth repetition with no seam, since the direction reverses at each tile edge.
