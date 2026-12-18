---
title: "GuiBase3d"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GuiBase3d.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GuiBase3d.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GuiBase3d
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1b0d918a31bb3eab3eb9e1e8b20f0b331df258dbf58f8bbcd93f105ce5f0d68d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GuiBase3d

An abstract class for 3D GUI elements that are rendered in the world.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** GuiBase
- **Tags:** NotCreatable
- **Descendants:** FloorWire, InstanceAdornment, PVAdornment, PartAdornment, SelectionLasso

## Description

An abstract class for 3D GUI elements that are rendered in the world.

## Properties

### GuiBase3d.Color

Sets the color of a GUI object.

Sets the color of a GUI object.

- **Type:** `BrickColor`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This property has been deprecated in favor of [`Class.GuiBase3d.Color3`](GuiBase3d.md),
which allows for greater color customization and should be used in new
work instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### GuiBase3d.Color3

Sets the color of this [`Class.GuiBase3d`](GuiBase3d.md) object.

Sets the color of this [`Class.GuiBase3d`](GuiBase3d.md) object.

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiBase3d.Transparency

Sets the transparency of this [`Class.GuiBase3d`](GuiBase3d.md) object.

Sets the transparency of this [`Class.GuiBase3d`](GuiBase3d.md) object, where `1` is
invisible and `0` is fully visible.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiBase3d.Visible

Determines whether this [`Class.GuiBase3d`](GuiBase3d.md) object and its descendants will
be displayed.

Determines whether this [`Class.GuiBase3d`](GuiBase3d.md) object and its descendants will
be displayed.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
