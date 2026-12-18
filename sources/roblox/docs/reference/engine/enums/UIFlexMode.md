---
title: "UIFlexMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UIFlexMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UIFlexMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UIFlexMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 76eb1df859ed8b07f93e2118a8a0f2e29216fbc8e04f3f972d1a8cfa3c48de60
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIFlexMode

Used with [`Class.UIFlexItem.FlexMode`](../classes/UIFlexItem.md) to define how the parent
[`Class.GuiObject`](../classes/GuiObject.md) grows or shrinks.

- **Kind:** enum

## Description

Used with [`Class.UIFlexItem.FlexMode`](../classes/UIFlexItem.md) to define how the parent
[`Class.GuiObject`](../classes/GuiObject.md) grows or shrinks with available space in the container.

## Items

- **None** (value 0) — The parent [`Class.GuiObject`](../classes/GuiObject.md) is unaffected and neither shrinks nor grows.
- **Grow** (value 1) — Sets an effective `1:0` grow‑shrink ratio on the parent [`Class.GuiObject`](../classes/GuiObject.md). Objects set to `Grow` never shrink below their basis size, so overflow may occur if the container becomes smaller than the flex line's combined basis size.
- **Shrink** (value 2) — Sets an effective `0:1` grow‑shrink ratio on the parent [`Class.GuiObject`](../classes/GuiObject.md). Objects set to `Shrink` never grow above their basis size, so underflow may occur if the container becomes larger than the flex line's combined basis size.
- **Fill** (value 3) — Sets an effective `1:1` grow‑shrink ratio on the parent [`Class.GuiObject`](../classes/GuiObject.md). This setting ensures the flex line always fills the container, even if the container size changes.
- **Custom** (value 4) — Enables the [`GrowRatio`](../classes/UIFlexItem.md) and [`ShrinkRatio`](../classes/UIFlexItem.md) properties for the [`Class.UIFlexItem`](../classes/UIFlexItem.md), allowing for relative growth or shrinking of the parent [`Class.GuiObject`](../classes/GuiObject.md) in a ratio compared to other flex objects also under control of a [`Class.UIFlexItem`](../classes/UIFlexItem.md).
