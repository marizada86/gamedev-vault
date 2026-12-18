---
title: "CanvasGroup"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CanvasGroup.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CanvasGroup.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CanvasGroup
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 177b6a3c0633f0be6091e0904c6e9cb5c9ba7873e388cac34002b36b7bb453e3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CanvasGroup

Blends descendants as a flattened group with an optional color/transparency
modification.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** GuiObject

## Description

`CanvasGroup` renders its descendants as a flattened group with
[`GroupColor3`](CanvasGroup.md) and
[`GroupTransparency`](CanvasGroup.md) optionally applied to
the rendered result. [`Class.UIComponent`](UIComponent.md) visual modifiers such as
[`Class.UICorner`](UICorner.md) and [`Class.UIGradient`](UIGradient.md) under a `CanvasGroup` will also apply
to the whole group. Note that `CanvasGroup` always has
[`ClipsDescendants`](GuiObject.md) set to `true` and all
descendants will be clipped outside the group's bounds.

###### Important Notes

- Descendants of `CanvasGroup` will be rendered as a flattened texture only
  when the ancestor [`Class.LayerCollector`](LayerCollector.md) has its
  [`ZIndexBehavior`](LayerCollector.md) set to
  [`Enum.ZIndexBehavior.Sibling`](../enums/ZIndexBehavior.md).
- `CanvasGroup` consumes extra texture memory. The quality of the texture and
  total memory usage is limited by the [`Enum.QualityLevel`](../enums/QualityLevel.md) of the client. When
  exceeding the memory cap, `CanvasGroup` will render as a blank texture.
- It's recommended to use `CanvasGroup` with static sizes, otherwise a new
  texture would need to be created to accommodate new sizes.

## Properties

### CanvasGroup.GroupColor3

Color tint that applies to the rendered group.

Color tint that applies to the rendered group.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### CanvasGroup.GroupTransparency

Transparency that applies to the rendered group.

Transparency that applies to the rendered group.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
