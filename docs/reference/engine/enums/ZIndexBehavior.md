---
title: "ZIndexBehavior"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ZIndexBehavior.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ZIndexBehavior.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ZIndexBehavior
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6725d02cd777ab87b4cdb589ecaf17690dc9836643996156cc81bae646830a9f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ZIndexBehavior

Used by [`Class.LayerCollector.ZIndexBehavior`](../classes/LayerCollector.md) to control how the
[`Class.GuiObject.ZIndex`](../classes/GuiObject.md) property behaves for descendants.

- **Kind:** enum

## Description

Used by [`Class.LayerCollector.ZIndexBehavior`](../classes/LayerCollector.md) to control how the
[`Class.GuiObject.ZIndex`](../classes/GuiObject.md) property behaves for descendants.

## Items

- **Global** (value 0) — The ZIndex property overrides the default value computed from the depth in the hierarchy.
- **Sibling** (value 1) — The ZIndex property controls the order in which the GuiObject renders relative to its siblings.
