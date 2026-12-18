---
title: "HandleAdornment"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/HandleAdornment.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/HandleAdornment.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/HandleAdornment
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 01e670cfb8bccd916427517dffc1c35bf23a43e15b62157d5a3a2d78ac1dc6a7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HandleAdornment

An abstract class inherited by 3D handle adornments.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** PVAdornment
- **Tags:** NotCreatable
- **Descendants:** BoxHandleAdornment, ConeHandleAdornment, CylinderHandleAdornment, ImageHandleAdornment, LineHandleAdornment, PyramidHandleAdornment, SphereHandleAdornment, WireframeHandleAdornment

## Description

`HandleAdornment` is an abstract class inherited by 3D handle adornments. If
parented to a player's [`Class.PlayerGui`](PlayerGui.md) or the [`Class.CoreGui`](CoreGui.md), handles can
listen to input events for purposes such as making dragger tools.

## Properties

### HandleAdornment.AdornCullingMode

Determines whether to automatically cull the adornment.

This property determines whether to automatically cull the adornment based
on distance from the camera.

- **Type:** `AdornCullingMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### HandleAdornment.AlwaysOnTop

Forces this adornment to render on top of all 3D objects in the workspace.

If `true`, forces this adornment to render on top of all 3D objects in the
workspace. As an exception, setting [`ZIndex`](HandleAdornment.md)
to `-1` will override an [`AlwaysOnTop`](HandleAdornment.md)
value of `true` and cause the adornment to appear either in front of or
behind other adornments and objects based on their relative position in
the 3D space.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### HandleAdornment.CFrame

The position and rotation of the object relative to its
[`Class.PVAdornment.Adornee`](PVAdornment.md).

[`Datatype.CFrame`](../datatypes/CFrame.md) position and rotation relative to its
[`Class.PVAdornment.Adornee`](PVAdornment.md), applied after any translations due to
[`SizeRelativeOffset`](HandleAdornment.md).

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### HandleAdornment.SizeRelativeOffset

The positional offset of the adornment based on the adornee's
[`Class.BasePart.Size`](BasePart.md).

By default, an adornment draws in the center of its
[`Adornee`](HandleAdornment.md), but this property shifts the
adornment's relative position based on the adornee's
[`Class.BasePart.Size`](BasePart.md).

Note that the units of
[`SizeRelativeOffset`](HandleAdornment.md) are a
**scale** based on the size of the adornee itself, such that a value of
`1` will move the adornment to the corresponding edge of the adornee. For
example, a value of `Datatype.Vector3.new(0, 1, 0)` will shift the
adornment to the exact top of its adornee.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### HandleAdornment.ZIndex

Determines the draw order of this [`Class.HandleAdornment`](HandleAdornment.md) when
[`AlwaysOnTop`](HandleAdornment.md) is `true`.

Only applies if [`AlwaysOnTop`](HandleAdornment.md) is `true`
and determines the draw order of this [`Class.HandleAdornment`](HandleAdornment.md) relative to
other adornments. It does not relate to the
[`ZIndex`](GuiObject.md) property for [`GuiObjects`](GuiObject.md).

Valid values are from `-1` to `10` with higher values drawing on top (in
front) of lesser values. This drawing order will be respected even if an
adornment is in front of or behind another adornment in the 3D space.

As an exception, setting [`ZIndex`](HandleAdornment.md) to `-1` or
[`AlwaysOnTop`](HandleAdornment.md) to `false` will cause the
adornment to appear either in front of or behind other adornments and
objects based on their relative position in the 3D space.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

## Events

### HandleAdornment.MouseButton1Down

Fires when a player presses down on their left mouse button while hovering
over the adornment.

This event fires when a player presses down their left mouse button while
hovering over the adornment. Only fires if the adornment is parented to a
player's [`Class.PlayerGui`](PlayerGui.md) or the [`Class.CoreGui`](CoreGui.md).

- **security:** None
- **capabilities:** Basic, UI

### HandleAdornment.MouseButton1Up

Fires when a player releases their left mouse button while hovering over
the adornment.

This event fires when a player releases their left mouse button while
hovering over the adornment. Only fires if the adornment is parented to a
player's [`Class.PlayerGui`](PlayerGui.md) or the [`Class.CoreGui`](CoreGui.md).

- **security:** None
- **capabilities:** Basic, UI

### HandleAdornment.MouseEnter

Fires when a player moves their mouse over the adornment.

This event fires when a player moves their mouse over the adornment. Only
fires if the adornment is parented to a player's [`Class.PlayerGui`](PlayerGui.md) or the
[`Class.CoreGui`](CoreGui.md).

- **security:** None
- **capabilities:** Basic, UI

### HandleAdornment.MouseLeave

Fires when a player moves their mouse out of the adornment.

This event fires when a player moves their mouse out of the adornment.
Only fires if the adornment is parented to a player's [`Class.PlayerGui`](PlayerGui.md) or
the [`Class.CoreGui`](CoreGui.md).

- **security:** None
- **capabilities:** Basic, UI
