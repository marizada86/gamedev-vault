---
title: "SurfaceGuiBase"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SurfaceGuiBase.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SurfaceGuiBase.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SurfaceGuiBase
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7c76b8ca6e4daf85d67a976643f27f56d887fd5e841fe99ed3eb947397438b90
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SurfaceGuiBase

Base class for containers that render [`GuiObjects`](GuiObject.md) onto a face
of a [`Class.BasePart`](BasePart.md) in the 3D world.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** LayerCollector
- **Tags:** NotCreatable
- **Descendants:** AdGui, SurfaceGui

## Description

[`Class.SurfaceGuiBase`](SurfaceGuiBase.md) is the [`Class.LayerCollector`](LayerCollector.md) base class for containers
that render their [`Class.GuiObject`](GuiObject.md) descendants onto a face of a
[`Class.BasePart`](BasePart.md) in the 3D world. [`Class.SurfaceGui`](SurfaceGui.md) and [`Class.AdGui`](AdGui.md) inherit
from it.

The target part is set through the [`Adornee`](SurfaceGuiBase.md)
property; if no adornee is specified, the container renders on its parent when
that parent is a [`Class.BasePart`](BasePart.md). The [`Face`](SurfaceGuiBase.md)
property selects which surface of the part the UI is projected onto.

## Properties

### SurfaceGuiBase.Active

Determines whether the [`Class.SurfaceGui`](SurfaceGui.md) sinks user input; `true` by
default.

This property determines whether the [`Class.SurfaceGui`](SurfaceGui.md) will sink input,
for example if the parent or [`Adornee`](SurfaceGuiBase.md) part
contains a [`Class.ClickDetector`](ClickDetector.md) class like [`Class.DragDetector`](DragDetector.md).

Note that interactive UI elements like [`ImageButtons`](ImageButton.md)
and [`TextButtons`](TextButton.md) inside a [`Class.SurfaceGui`](SurfaceGui.md) will only
receive user input if they are parented to the [`Class.PlayerGui`](PlayerGui.md) (the
[`Class.SurfaceGui.Adorneee`](SurfaceGui.md) property can be used to target a part in the
3D world while the [`Class.SurfaceGui`](SurfaceGui.md) itself remains in the
[`Class.PlayerGui`](PlayerGui.md)). Additionally, the part's
[`CanQuery`](BasePart.md) property must be `true` for the
interactive UI element to receive input.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### SurfaceGuiBase.Adornee

[`Class.BasePart`](BasePart.md) on which to apply the [`Class.SurfaceGui`](SurfaceGui.md), overriding the
default parent association.

[`Class.BasePart`](BasePart.md) on which to apply the [`Class.SurfaceGui`](SurfaceGui.md), overriding the
default parent association.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### SurfaceGuiBase.Face

[`Enum.NormalId`](../enums/NormalId.md) face upon which to apply the [`Class.SurfaceGui`](SurfaceGui.md).

[`Enum.NormalId`](../enums/NormalId.md) face of the [`Class.SurfaceGui`](SurfaceGui.md) parent (or its
[`Adornee`](SurfaceGuiBase.md)) upon which to apply the
[`Class.SurfaceGui`](SurfaceGui.md).

- **Type:** `NormalId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
