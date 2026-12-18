---
title: "AspectType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AspectType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AspectType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AspectType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 65ed4f2cc7f87ce8a27755078acac2bf264df72899e0b578723ca28f77b51cb7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AspectType

Used by [`Class.UIAspectRatioConstraint.AspectType`](../classes/UIAspectRatioConstraint.md) to control sizing behavior.

- **Kind:** enum

## Description

Used by [`Class.UIAspectRatioConstraint.AspectType`](../classes/UIAspectRatioConstraint.md) to control sizing behavior.

## Items

- **FitWithinMaxSize** (value 0) — The object will be the maximum size possible within its own [`AbsoluteSize`](../classes/GuiBase2d.md).
- **ScaleWithParentSize** (value 1) — The object's maximum size will be the size of the parent while still maintaining the aspect ratio.
