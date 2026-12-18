---
title: "UIPadding"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UIPadding.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UIPadding.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UIPadding
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 675a502e18228cc727019b243706e8e0b7cd7d0073499d0eef94a39702171c1e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIPadding

Applies padding to the borders of the parent [`Class.GuiObject`](GuiObject.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIComponent

## Description

[`Class.UIPadding`](UIPadding.md) applies padding to the borders of the parent
[`Class.GuiObject`](GuiObject.md), either as a pixel amount ([`Offset`](../datatypes/UDim.md)) or
percentage of the parent's size ([`Scale`](../datatypes/UDim.md)).

## Properties

### UIPadding.PaddingBottom

Padding to apply on the bottom side, relative to the parent's normal size.

Padding to apply on the bottom side, relative to the parent's normal size.

- **Type:** `UDim`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIPadding.PaddingLeft

Padding to apply on the left side, relative to the parent's normal size.

Padding to apply on the left side, relative to the parent's normal size.

- **Type:** `UDim`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIPadding.PaddingRight

Padding to apply on the right side, relative to the parent's normal size.

Padding to apply on the right side, relative to the parent's normal size.

- **Type:** `UDim`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIPadding.PaddingTop

Padding to apply on the top side, relative to the parent's normal size.

Padding to apply on the top side, relative to the parent's normal size.

- **Type:** `UDim`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
