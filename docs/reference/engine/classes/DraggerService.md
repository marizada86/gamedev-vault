---
title: "DraggerService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DraggerService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DraggerService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DraggerService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9d4b43aac51e424ce3c4fb2b495782f14b2839d0b896d8d1bb261b27248a7238
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DraggerService

A service that centralizes the global dragger settings that Studio's dragging
tools read so they move, snap, and highlight objects consistently.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

`DraggerService` is a central hub for dragger-related settings that Studio's
dragging tools (and other dragger-like editing UX) read when deciding how to
move, snap, and highlight objects. Because the Move, Scale, and Rotate tools
all consult the same service, changing a setting here keeps their snapping,
collision, joint, and hover behavior in sync. Each property reflects the
corresponding Studio editing preference or global editing state.

## Properties

### DraggerService.AlignDraggedObjects

Whether a dragged object is re-aligned to the surface it is dropped onto.

When `true`, a dragged object is rotated to align with the surface it is
dropped on instead of keeping its original orientation. This reflects
Studio's "Align Dragged Objects" editing preference and is read by the
dragging tools.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.AngleSnapEnabled

Whether rotation drags snap to multiples of
[`Class.DraggerService.AngleSnapIncrement`](DraggerService.md).

When `true`, rotating an object with a dragger snaps the rotation to
multiples of [`Class.DraggerService.AngleSnapIncrement`](DraggerService.md). When `false`,
rotation is continuous and the increment has no effect.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.AngleSnapIncrement

The angle, in degrees, that rotation drags snap to.

The rotation snapping step, in degrees, applied while
[`Class.DraggerService.AngleSnapEnabled`](DraggerService.md) is `true`; it has no effect when
angle snapping is disabled. The value is clamped to a small positive
minimum, so it can never be set to `0` or a negative number.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.AnimateHover

Whether the hover highlight pulses instead of staying static.

When `true`, the highlight drawn over the object under the cursor animates
(pulses) at [`Class.DraggerService.HoverAnimateFrequency`](DraggerService.md). It only has a
visible effect when [`Class.DraggerService.ShowHover`](DraggerService.md) is `true`.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.CollisionsEnabled

Whether draggers prevent a moved object from overlapping other geometry.

When `true`, dragging performs collision checking so that a moved object
stops against other parts instead of passing through them. When `false`,
objects can be dragged freely through existing geometry.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.DraggerCoordinateSpace

Whether drag transforms are applied in the object's local space or in
world space.

Controls the coordinate space draggers operate in:
[`Enum.DraggerCoordinateSpace.Object`](../enums/DraggerCoordinateSpace.md) moves and rotates relative to the
object's own orientation, while [`Enum.DraggerCoordinateSpace.World`](../enums/DraggerCoordinateSpace.md) uses
the global axes. Defaults to [`Enum.DraggerCoordinateSpace.Object`](../enums/DraggerCoordinateSpace.md).

- **Type:** `DraggerCoordinateSpace`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.DraggerMovementMode

Whether dragging moves objects geometrically or by respecting physical
constraints.

Selects how draggers compute movement:
[`Enum.DraggerMovementMode.Geometric`](../enums/DraggerMovementMode.md) applies transforms directly, while
[`Enum.DraggerMovementMode.Physical`](../enums/DraggerMovementMode.md) respects physical constraints while
dragging. Defaults to [`Enum.DraggerMovementMode.Geometric`](../enums/DraggerMovementMode.md).

- **Type:** `DraggerMovementMode`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.GeometrySnapColor

The color of the on-screen indicators drawn when a drag snaps to geometry.

The [`Datatype.Color3`](../datatypes/Color3.md) used to draw the snapping indicators (such as
pivot-to-geometry snap points) shown while dragging. It reflects the
corresponding Studio color preference.

- **Type:** `Color3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.HoverAnimateFrequency

The frequency, in hertz, at which the hover highlight animates.

How fast the hover highlight pulses, in cycles per second, when
[`Class.DraggerService.AnimateHover`](DraggerService.md) is `true`. The value corresponds to
Studio's hover-animation speed preference, which ranges from `0.5` (very
slow) to `10` (very fast).

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.HoverThickness

The thickness of the highlight outline drawn around the object under the
cursor.

The thickness of the outline drawn around the object beneath the cursor.
It is only visible when [`Class.DraggerService.ShowHover`](DraggerService.md) is `true`, and
reflects Studio's hover-outline thickness preference.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.JointsEnabled

Whether draggers create surface joints between touching parts when a drag
ends.

When `true`, parts that come to rest against other surfaces during a drag
are joined to them (for example, surface welds) when the drag finishes.
When `false`, dragging does not create joints.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.LinearSnapEnabled

Whether positional drags snap to a grid of
[`Class.DraggerService.LinearSnapIncrement`](DraggerService.md).

When `true`, moving an object with a dragger snaps its position to a grid
whose spacing is [`Class.DraggerService.LinearSnapIncrement`](DraggerService.md). When `false`,
movement is continuous and the increment has no effect.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.LinearSnapIncrement

The grid size, in studs, that positional drags snap to.

The spacing, in studs, of the movement grid applied while
[`Class.DraggerService.LinearSnapEnabled`](DraggerService.md) is `true`; it has no effect when
linear snapping is disabled. The value is clamped to a small positive
minimum, so it can never be set to `0` or a negative number.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.PartSnapEnabled

Whether draggers snap to alignment points on nearby parts.

When `true`, dragging snaps the moved object to salient points (such as
edges and corners) on nearby parts, in addition to any grid snapping. When
`false`, part-to-part snapping is off.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.PivotSnapToGeometry

Whether an object's pivot snaps to points on nearby geometry while it is
being edited.

When `true`, dragging an object's pivot snaps it to points on surrounding
geometry (for example vertices, edges, and face centers). When `false`,
the pivot moves freely.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.ShowHover

Whether a highlight is drawn over the object currently under the cursor.

When `true`, draggers draw a highlight over the object beneath the cursor
to indicate what a drag would affect. When `false`, no hover highlight is
shown and [`Class.DraggerService.AnimateHover`](DraggerService.md),
[`Class.DraggerService.HoverThickness`](DraggerService.md), and
[`Class.DraggerService.HoverAnimateFrequency`](DraggerService.md) have no visible effect.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.ShowPivotIndicator

Whether to show the pivot indicator for a selected object as it's being
dragged.

When `true`, the pivot indicator (the marker showing an object's pivot
point) is shown while dragging. Defaults to `false`.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### DraggerService.UseBoundingBoxes

Whether draggers use axis-aligned bounding boxes rather than precise
geometry for snapping calculations.

When `true`, the dragging tools use the axis-aligned bounding box of an
object for snapping instead of its precise geometric shape. This can
simplify placement when objects have complex geometry. The setting
corresponds to Studio's "Use Bounding Boxes" option in the
dragger-settings ribbon dropdown. Defaults to `false`.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
