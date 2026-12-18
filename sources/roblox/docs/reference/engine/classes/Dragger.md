---
title: "Dragger"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Dragger.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Dragger.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Dragger
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d70906968327e6f21c2d448d4b0bed4247d9516a623d74f83d22f9ea73c61839
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Dragger

A helper object used to create tools that can drag parts.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Deprecated:** This class has been deprecated, as it does not work well with
[`FilteringEnabled`](Workspace.md), and should not be used in
new work.

## Description

The **Dragger** object is a helper object used to create tools that can drag
parts. It is expected (but not required) to be used with [`Class.Mouse`](Mouse.md) events.

Primarily used with the RbxStamper library.

## Methods

### Dragger:AxisRotate

Rotates the currently dragged part(s) by 90 degrees on the given axis.

Rotates the currently dragged part(s) by 90 degrees around the specified
world axis. This method can only be called while a drag is actively in
progress (after [`Class.Dragger:MouseDown()`](Dragger.md) has been called and
[`Class.Dragger:MouseMove()`](Dragger.md) has initiated movement). The `axis` parameter
defaults to [`Enum.Axis.X`](../enums/Axis.md).

For single-part drags the rotation is performed about the snap face axis.
For multi-part drags the rotation is applied around the computed center of
the part group using a collision-aware routine that prevents overlap with
surrounding geometry.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `axis` (`Axis`, default `X`) — The [`Enum.Axis`](../enums/Axis.md) (`X`, `Y`, or `Z`) around which to rotate.

**Returns**

- `()`

### Dragger:MouseDown

Initializes a dragging action, specifying which parts to use when
dragging.

Initializes a dragging action by registering the parts to drag and the
point on the mouse part where the interaction began. This method does not
immediately begin moving parts; actual movement starts on a subsequent
[`Class.Dragger:MouseMove()`](Dragger.md) call once the mouse has moved beyond a
break-free threshold (half the current grid snap distance).

`mousePart` must be a [`Class.BasePart`](BasePart.md) that is both a member of `parts`
and a descendant of [`Class.Workspace`](Workspace.md). Calling this method while a drag is
already active (before [`Class.Dragger:MouseUp()`](Dragger.md)) throws an error. While a
drag is pending, camera mouse-pan is disabled so that mouse movement
applies to the drag instead of the viewport.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `mousePart` (`Instance`) — The [`Class.BasePart`](BasePart.md) under the mouse that serves as the drag handle. Must be a member of `parts` and must be in the [`Class.Workspace`](Workspace.md).
- `pointOnMousePart` (`Vector3`) — A [`Datatype.Vector3`](../datatypes/Vector3.md) in the local coordinate space of `mousePart` indicating where the mouse initially contacted the part.
- `parts` (`Instances`) — An array of [`BaseParts`](BasePart.md) to move together during the drag. Must include `mousePart` and contain at least one element.

**Returns**

- `()`

### Dragger:MouseMove

Tries to move the currently dragged part to the point where MouseRay hits
another part.

Attempts to move the currently dragged parts to the location indicated by
`mouseRay`. Must be called after [`Class.Dragger:MouseDown()`](Dragger.md).

On the first call that detects sufficient mouse movement (exceeding half
the grid snap distance), the method transitions into active dragging: it
un-joins the dragged parts from surrounding geometry, aligns them to the
grid, and begins tracking movement. On each subsequent call, the ray is
cast against other parts in the [`Class.Workspace`](Workspace.md) (or against the world
ground plane at Y = 0 if nothing is hit), and the dragged parts are moved
toward that snap point using a collision-aware algorithm that prevents
them from overlapping existing geometry. Single-part drags use surface
snapping; multi-part drags use grid-aligned displacement with Y-drop
collision avoidance.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `mouseRay` (`Ray`) — A [`Datatype.Ray`](../datatypes/Ray.md) representing the current mouse position in world space (origin at the camera, direction toward the pointer).

**Returns**

- `()`

### Dragger:MouseUp

Stops the current dragging action (made by [`Class.Dragger:MouseDown()`](Dragger.md)).

Stops the current dragging action initiated by
[`Class.Dragger:MouseDown()`](Dragger.md). If parts were actively being dragged, this
method re-joins them to adjacent geometry and finalizes their position. If
`MouseDown` was called but the mouse never moved far enough to begin
actual dragging, the state is simply reset. In both cases camera mouse-pan
is re-enabled.

Calling this method without a prior [`Class.Dragger:MouseDown()`](Dragger.md) throws an
error.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Returns**

- `()`
