---
title: "ApplyShadowMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ApplyShadowMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ApplyShadowMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ApplyShadowMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d804d0595bde9949325c04431b257ee6e0fa72f561bb8f19a4d682fb44a9dff6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ApplyShadowMode

Controls which part of a parent UI element a [`Class.UIShadow`](../classes/UIShadow.md) applies its drop
shadow to.

- **Kind:** enum

## Description

Controls which part of a parent UI element a [`Class.UIShadow`](../classes/UIShadow.md) applies its drop
shadow to. The default value is [`Enum.ApplyShadowMode.Shape`](ApplyShadowMode.md), which casts a
shadow from the element's bounding frame. Set the value to
[`Enum.ApplyShadowMode.Text`](ApplyShadowMode.md) to cast the shadow from rendered glyphs instead;
this has no effect if the parent element is not a text-rendering object such
as [`Class.TextLabel`](../classes/TextLabel.md) or [`Class.TextButton`](../classes/TextButton.md).

## Items

- **Shape** (value 0) — The shadow is applied to the parent element's frame.
- **Text** (value 1) — The shadow is applied to the parent element's text; no-op if the parent is not a text element.
