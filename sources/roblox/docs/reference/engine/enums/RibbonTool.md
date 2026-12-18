---
title: "RibbonTool"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RibbonTool.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RibbonTool.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RibbonTool
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 87b656ffdb3c4cf81d3afee48a88c160a602074e0bdbbc1e6040d1fa143f9e82
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RibbonTool

Identifies a Studio ribbon toolbar tool, used with
[`Class.Plugin:GetSelectedRibbonTool()`](../classes/Plugin.md) and [`Class.Plugin:SelectRibbonTool()`](../classes/Plugin.md).

- **Kind:** enum

## Description

[`Enum.RibbonTool`](RibbonTool.md) represents the set of built-in tools available on the Roblox
Studio ribbon toolbar. Values from this enum are returned by
[`Class.Plugin:GetSelectedRibbonTool()`](../classes/Plugin.md) to identify which tool is currently
active, and passed to [`Class.Plugin:SelectRibbonTool()`](../classes/Plugin.md) to programmatically
activate a tool from a plugin script.

## Items

### Select

The **Select** tool, which selects objects in the viewport.

- **Value:** 0

### Scale

The **Scale** tool, which resizes selected parts along their axes.

- **Value:** 1

### Rotate

The **Rotate** tool, which rotates selected parts around the three primary
axes.

- **Value:** 2

### Move

The **Move** tool, which translates selected parts along the three primary
axes.

- **Value:** 3

### Transform

The **Transform** tool, which provides combined move, scale, and rotate
handles in a single gizmo.

- **Value:** 4

### ColorPicker

The **Color** tool, which opens the color picker to paint the color of
selected parts.

- **Value:** 5

### MaterialPicker

Deprecated ribbon **Color**/**Material** picker tool; use **Material
Manager** instead.

- **Value:** 6
- **Deprecated:** Deprecated in favor of Material Manager. Don't use.

### Group

The **Group** tool, which groups the selected objects into a
[`Class.Model`](../classes/Model.md).

- **Value:** 7

### Ungroup

The **Ungroup** tool, which dissolves a selected Model and promotes its
children to the parent container.

- **Value:** 8

### None

Represents no ribbon tool being active.

- **Value:** 9

### PivotEditor

The **Edit Pivot** tool, which repositions the pivot point of selected
parts or models.

- **Value:** 10
