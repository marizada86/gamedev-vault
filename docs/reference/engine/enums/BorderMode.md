---
title: "BorderMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/BorderMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/BorderMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/BorderMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 06562708e8cb867bfb75599fde28d0b53e449541e1f5118fd5e978caa25fbb56
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BorderMode

Used by [`Class.GuiObject.BorderMode`](../classes/GuiObject.md) to determine where borders are placed.

- **Kind:** enum

## Description

Determines in what matter the border of a [`Class.GuiObject`](../classes/GuiObject.md) is laid out
relative to its actual dimensions. It is used by the property of the same
name, [`Class.GuiObject.BorderMode`](../classes/GuiObject.md).

## Items

- **Outline** (value 0) — As [`Class.GuiObject.BorderSizePixel`](../classes/GuiObject.md) increases, the border grows outward. The dimensions of the GuiObject's contents do not change.
- **Middle** (value 1) — As [`Class.GuiObject.BorderSizePixel`](../classes/GuiObject.md) increases, the border grows evenly inward and outward. The dimensions of the GuiObject's contents are reduced at a 1:1 ratio.
- **Inset** (value 2) — As [`Class.GuiObject.BorderSizePixel`](../classes/GuiObject.md) increases, the border grows evenly inward only. The dimensions of the GuiObject's contents are reduced at a 1:2 ratio.
