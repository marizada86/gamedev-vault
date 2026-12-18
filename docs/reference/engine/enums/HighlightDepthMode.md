---
title: "HighlightDepthMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/HighlightDepthMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/HighlightDepthMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/HighlightDepthMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 038d2b081ff142f2135761740edffa000fcc5871e1dcb2f3cd299642aa2076f0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HighlightDepthMode

Controls how the [`Class.Highlight`](../classes/Highlight.md) effect displays with respect to other
objects in the world.

- **Kind:** enum

## Description

Controls how the [`Class.Highlight`](../classes/Highlight.md) effect displays with respect to other
objects in the world.

## Items

- **AlwaysOnTop** (value 0) — Allows the [`Class.Highlight`](../classes/Highlight.md) to display regardless if there are objects between the camera and the highlighted object. This means the viewer is always able to see the highlight regardless of what is between the highlighted object and the camera. *[image not included]*
- **Occluded** (value 1) — Hides the [`Class.Highlight`](../classes/Highlight.md) if there are objects between the camera and the highlighted object. This means the viewer is only able to see the object if there are no obstructing objects between the highlighted object and the camera's view. *[image not included]*
