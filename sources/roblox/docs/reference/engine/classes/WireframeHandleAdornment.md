---
title: "WireframeHandleAdornment"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/WireframeHandleAdornment.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/WireframeHandleAdornment.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/WireframeHandleAdornment
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e2310908bf1bb1b0eae9a3c2961890b73e4baee2cc28d12c21d8748847546e44
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WireframeHandleAdornment

Renders a wireframe adornment consisting of one or more lines onto a
[`Class.BasePart`](BasePart.md) (including [`Class.Terrain`](Terrain.md)) or into the [`Class.Workspace`](Workspace.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** HandleAdornment
- **Code samples:** WireframeHandleAdornment-Basic-Path, WireframeHandleAdornment-Multicolor

## Description

`WireframeHandleAdornment` renders a wireframe adornment consisting of one or
more lines onto a [`Class.BasePart`](BasePart.md) (including [`Class.Terrain`](Terrain.md)) or into the
[`Class.Workspace`](Workspace.md). If parented to a player's [`Class.PlayerGui`](PlayerGui.md) or the
[`Class.CoreGui`](CoreGui.md), this adornment can listen to input events for purposes such
as making dragger tools.

Note that a `WireframeHandleAdornment` instance **begins empty** and you must
add lines or paths to it through methods like
[`AddLines()`](WireframeHandleAdornment.md) or
[`AddPath()`](WireframeHandleAdornment.md).

The rendered wireframe can be customized visually through its
[`Thickness`](WireframeHandleAdornment.md),
[`Color3`](WireframeHandleAdornment.md), and
[`Transparency`](WireframeHandleAdornment.md) properties,
although these properties only affect subsequent draws and do not update lines
already drawn into the adornment.

## Properties

### WireframeHandleAdornment.Scale

The **XYZ** scale of the wireframe adornment.

This property specifies the **XYZ** scale of the wireframe adornment as a
[`Datatype.Vector3`](../datatypes/Vector3.md). For example, a scale of
`Datatype.Vector3.new(1, 2, 1)` will scale the adornment twice its normal
size on the **Y** axis while keeping the **X** and **Z** axes unchanged.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### WireframeHandleAdornment.Thickness

Thickness of the wireframe adornment's lines in pixels.

This property determines the thickness of the wireframe adornment's lines
in pixels. Note that this visual thickness does not change relative to the
adornment's distance from the viewer's camera.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

## Methods

### WireframeHandleAdornment:AddLine

Adds a line to the wireframe adornment from a starting point to an ending
point relative to the center of the
[`Adornee`](WireframeHandleAdornment.md).

This method adds a line to the wireframe adornment from a starting point
to an ending point, both defined as a [`Datatype.Vector3`](../datatypes/Vector3.md) relative to the
center of the [`Adornee`](WireframeHandleAdornment.md).

Note that you can make a multicolor wireframe by changing the adornment's
[`Color3`](WireframeHandleAdornment.md) property before new lines
are drawn via [`AddLine()`](WireframeHandleAdornment.md), as
demonstrated in the following code sample.

- **Code samples:** WireframeHandleAdornment-Multicolor
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic, UI

**Parameters**

- `from` (`Vector3`) — Starting point of the line.
- `to` (`Vector3`) — Ending point of the line.

**Returns**

- `()`

### WireframeHandleAdornment:AddLines

Adds one or more lines to the wireframe adornment using an array.

This method adds one or more lines of the current
[`Color3`](WireframeHandleAdornment.md) color to the wireframe
adornment using an array. Each pair of [`Datatype.Vector3`](../datatypes/Vector3.md) points in the
array acts as a starting point and ending point for a line, relative to
the center of the [`Adornee`](WireframeHandleAdornment.md).

Note that lines are rendered independently and their ending points are not
connected to the starting point of any other line. To connect multiple
line segments in a sequence from point to point, see
[`AddPath()`](WireframeHandleAdornment.md).

- **Code samples:** WireframeHandleAdornment-Lines-Array
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic, UI

**Parameters**

- `points` (`Array`) — Array of [`Datatype.Vector3`](../datatypes/Vector3.md) points in which each pair acts as a starting point and ending point for a line.

**Returns**

- `()`

### WireframeHandleAdornment:AddPath

Adds multiple line segments to the wireframe adornment in a sequence from
point to point.

This method adds multiple line segments of the current
[`Color3`](WireframeHandleAdornment.md) color to the wireframe
adornment in a sequence from point to point. The path can be closed
(ending point connected to starting point) by setting the `loop` parameter
to `true`.

- **Code samples:** WireframeHandleAdornment-Basic-Path
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic, UI

**Parameters**

- `points` (`Array`) — Array of [`Datatype.Vector3`](../datatypes/Vector3.md) points to connect in sequence with line segments.
- `loop` (`boolean`) — Whether the path is closed by connecting its ending point to its starting point with an additional line.

**Returns**

- `()`

### WireframeHandleAdornment:AddText

Adds a text label to the wireframe adornment.

Adds a text label to the wireframe adornment at a [`Datatype.Vector3`](../datatypes/Vector3.md) point
relative to the center of the
[`Adornee`](WireframeHandleAdornment.md). You can adjust the size
of the text through the `size` parameter, and the label renders in the
current [`Color3`](WireframeHandleAdornment.md) color.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic, UI

**Parameters**

- `point` (`Vector3`) — Position of the text in the adornment.
- `text` (`string`) — String to display.
- `size` (`int`, default `12`) — Size of the text.

**Returns**

- `()`

### WireframeHandleAdornment:Clear

Instantly clears all lines and text in the wireframe adornment.

Instantly clears all lines and text in the wireframe adornment.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic, UI

**Returns**

- `()`
