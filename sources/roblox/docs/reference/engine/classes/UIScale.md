---
title: "UIScale"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UIScale.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UIScale.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UIScale
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5a735dd29abf1a09d6d5d7f407c2263e170d263afb40735774a0a5670e26f505
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIScale

An object that acts as a multiplier for the size of the parent UI element's
scale.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIComponent
- **Code samples:** UI-Scale-Demo

## Description

A UIScale object simply contains a number that is used to multiply the
[`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md) of the parent UI element. This number is stored
in [`Class.UIScale.Scale`](UIScale.md).

## Properties

### UIScale.Scale

Determines the multiplier to apply to the parent UI element's size.

The Scale property determines the multiplier used on the parent UI
element's [`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md). When set to 0.5, an AbsoluteSize
of {0, 200}, {0, 50} becomes {0, 100}, {0, 25}. Similarly, when set to 2,
such an AbsoluteSize would become {0, 400}, {0, 100}.

- **Type:** `float`
- **Code samples:** UI-Scale-Demo
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
