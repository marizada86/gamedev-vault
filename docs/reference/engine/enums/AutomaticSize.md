---
title: "AutomaticSize"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AutomaticSize.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AutomaticSize.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AutomaticSize
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 304e1525bdf15dedee84d34446c6ab7797a124ab6738f0973bede94d34651305
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AutomaticSize

UI objects with [`AutomaticSize`](../classes/GuiObject.md) enabled will
increase in size up to maximum size allowed by the parent (if there is one)
and no smaller than the [`Size`](../classes/GuiObject.md) property bounds.

- **Kind:** enum

## Description

UI objects with [`AutomaticSize`](../classes/GuiObject.md) enabled will
increase in size up to maximum size allowed by the parent (if there is one)
and no smaller than the [`Size`](../classes/GuiObject.md) property bounds. To enable
[`Enum.AutomaticSize`](AutomaticSize.md), set the value to an enum value other than `None`.

This enum is used by [`Class.GuiObject.AutomaticSize`](../classes/GuiObject.md) and
[`Class.ScrollingFrame.AutomaticCanvasSize`](../classes/ScrollingFrame.md) to determine whether and how
resizing occurs based on child content.

For more information, see
[Automatic Sizing](../../../ui/size-modifiers.md#automatic-sizing).

## Items

- **None** (value 0) — Default sizing behavior.
- **X** (value 1) — Automatically resize element along the **X** axis to fit child contents.
- **Y** (value 2) — Automatically resize element along the **Y** axis to fit child contents. Text objects will only resize along the **Y** axis if their `TextWrapped` property is enabled.
- **XY** (value 3) — Automatically resize element along the **X** and **Y** axes to fit child contents.
