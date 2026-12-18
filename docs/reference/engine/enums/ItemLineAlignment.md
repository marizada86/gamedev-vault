---
title: "ItemLineAlignment"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ItemLineAlignment.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ItemLineAlignment.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ItemLineAlignment
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 60b7d20e21aa4d5339051a30075615efd4d1032b84117bfc8c627ff0b4d6e1d2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ItemLineAlignment

Used for [`Class.UIListLayout.ItemLineAlignment`](../classes/UIListLayout.md) and
[`Class.UIFlexItem.ItemLineAlignment`](../classes/UIFlexItem.md) in a flex layout to define the
cross-directional alignment of siblings or the parent within a line.

- **Kind:** enum

## Description

In a [flex layout](../../../ui/list-flex-layouts.md#flex-layouts), this enum
is used for the [`ItemLineAlignment`](../classes/UIListLayout.md)
property of the [`Class.UIListLayout`](../classes/UIListLayout.md) to define the **cross-directional**
alignment of siblings within a line. It is also used for the
[`ItemLineAlignment`](../classes/UIFlexItem.md) property of a specific
[`Class.UIFlexItem`](../classes/UIFlexItem.md) to define the cross-directional alignment of the parent
[`Class.GuiObject`](../classes/GuiObject.md) within the line.

<img
src="../../../assets/engine-api/classes/UIListLayout/ItemLineAlignment.png"
width="720" alt="Examples of options for ItemLineAlignment in a horizontal
fill direction." />

## Items

- **Automatic** (value 0) — Aligns the siblings of the [`Class.UIListLayout`](../classes/UIListLayout.md) or the specific [`Class.UIFlexItem`](../classes/UIFlexItem.md) parent to the layout's [`HorizontalAlignment`](../classes/UIListLayout.md) or [`VerticalAlignment`](../classes/UIListLayout.md), depending on its [`FillDirection`](../classes/UIListLayout.md). If [`HorizontalFlex`](../classes/UIListLayout.md) or [`VerticalFlex`](../classes/UIListLayout.md) is enabled for the [`Class.UIListLayout`](../classes/UIListLayout.md) cross‑direction, `Stretch` will be used for that direction.
- **Start** (value 1) — Aligns the siblings of the [`Class.UIListLayout`](../classes/UIListLayout.md) or the specific [`Class.UIFlexItem`](../classes/UIFlexItem.md) parent to the line's **top** in a horizontal fill or the line's **left** in a vertical fill.
- **Center** (value 2) — Aligns the siblings of the [`Class.UIListLayout`](../classes/UIListLayout.md) or the specific [`Class.UIFlexItem`](../classes/UIFlexItem.md) parent to the line's **center** in either a horizontal or vertical fill.
- **End** (value 3) — Aligns the siblings of the [`Class.UIListLayout`](../classes/UIListLayout.md) or the specific [`Class.UIFlexItem`](../classes/UIFlexItem.md) parent to the line's **bottom** in a horizontal fill or the line's **right** in a vertical fill.
- **Stretch** (value 4) — Stretches the siblings of the [`Class.UIListLayout`](../classes/UIListLayout.md) or the specific [`Class.UIFlexItem`](../classes/UIFlexItem.md) parent to fill the entire cross‑direction of the line in either a horizontal or vertical fill.
