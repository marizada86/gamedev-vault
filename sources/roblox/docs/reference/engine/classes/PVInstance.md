---
title: "PVInstance"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PVInstance.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PVInstance.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PVInstance
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b185af51e4554fd56cd25968c160248123330fed488d4a602901d78d9de30687
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PVInstance

Abstract class for all objects that have a physical location in the world.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotBrowsable
- **Descendants:** Camera, BasePart, Model

## Description

A [`Class.PVInstance`](PVInstance.md) is an abstract class that cannot be created. It is the
base for all objects that have a physical location in the world.

## Properties

### PVInstance.Origin

Editor-only property that reads and sets the world [`Datatype.CFrame`](../datatypes/CFrame.md) of
the [`Class.PVInstance`](PVInstance.md)'s pivot, moving the entire instance when changed
from the Studio Properties window.

Editor-only property, shown in the Studio Properties window as **Origin
Position** and **Origin Orientation** under **Transform**. Its value is
the world-space [`Datatype.CFrame`](../datatypes/CFrame.md) of the instance's pivot; reading it
returns the same [`Datatype.CFrame`](../datatypes/CFrame.md) as [`Class.PVInstance:GetPivot()`](PVInstance.md). It
has no stored value of its own and always reflects the current pivot.

Setting it from the Properties window moves the whole instance so its
pivot lands at the new [`Datatype.CFrame`](../datatypes/CFrame.md), much like
[`Class.PVInstance:PivotTo()`](PVInstance.md). Editing through the Properties window
temporarily disables [`WeldConstraints`](WeldConstraint.md) to other
objects for the move; `PivotTo` does not modify joints.

Not available to scripts; use [`Class.PVInstance:GetPivot()`](PVInstance.md) and
[`Class.PVInstance:PivotTo()`](PVInstance.md) at runtime instead.

- **Type:** `CFrame`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`

### PVInstance.Pivot Offset

Editor-only property that displays and edits the pivot's [`Datatype.CFrame`](../datatypes/CFrame.md)
relative to the instance, moving only the pivot and leaving the instance
in place.

Editor-only property, shown in the Studio Properties window as **Pivot
Position** and **Pivot Orientation** under **Pivot**. It is the
[`Datatype.CFrame`](../datatypes/CFrame.md) of the pivot relative to the instance's own frame.

Changing it from the Properties window moves the pivot relative to the
instance while leaving the instance in place, unlike `Origin`, which moves
the whole instance. For a [`Class.BasePart`](BasePart.md), the offset defaults to the
identity [`Datatype.CFrame`](../datatypes/CFrame.md), so the pivot coincides with the part's center.
For a [`Class.Model`](Model.md), this property appears only when the model has a
[`PrimaryPart`](Model.md); it then reflects and edits that
part's [`PivotOffset`](BasePart.md), and
[`Class.Model:GetPivot()`](Model.md) aliases the primary part's pivot.

Not available to scripts; scripts read and write the equivalent through
the concrete class, such as [`Class.BasePart.PivotOffset`](BasePart.md).

- **Type:** `CFrame`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Pivot
- **serialization:** `{"can_load":false,"can_save":false}`

## Methods

### PVInstance:GetPivot

Gets the pivot of a [`Class.PVInstance`](PVInstance.md).

This function gets the pivot of a [`Class.PVInstance`](PVInstance.md). This is often used
with [`Class.PVInstance:PivotTo()`](PVInstance.md) to move a model.

[`Models`](Model.md) and [`BaseParts`](BasePart.md) are both
[`PVInstances`](PVInstance.md) ("Position Velocity Instances") and so both
have this function.

- **Code samples:** simple-character-teleportation
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Returns**

- `CFrame` — The world-space [`Datatype.CFrame`](../datatypes/CFrame.md) of the instance's pivot.

### PVInstance:PivotTo

Transforms the [`Class.PVInstance`](PVInstance.md) along with all of its descendant
[`PVInstances`](PVInstance.md) such that the pivot is now located at the
specified [`Datatype.CFrame`](../datatypes/CFrame.md).

Transforms the [`Class.PVInstance`](PVInstance.md) along with all of its descendant
[`PVInstances`](PVInstance.md) such that the pivot is now located at the
specified [`Datatype.CFrame`](../datatypes/CFrame.md). This is the primary function that should be
used to move [`Models`](Model.md) via scripting.

[`BaseParts`](BasePart.md) are moved in this way by having their
[`Datatype.CFrame`](../datatypes/CFrame.md) transformed by the necessary offset.
[`Models`](Model.md) are moved in this way by having their
[`Class.Model.WorldPivot`](Model.md) transformed by the necessary offset.

Note that for efficiency purposes, [`Class.Object.Changed`](Object.md) events are not
fired for [`Position`](BasePart.md) and
[`Orientation`](BasePart.md) of [`BaseParts`](BasePart.md)
moved in this way; they are only fired for [`Datatype.CFrame`](../datatypes/CFrame.md).

When calling [`PivotTo`](PVInstance.md) on [`Models`](Model.md),
the offsets of the descendant parts and models are cached, such that
subsequent calls to [`PivotTo`](PVInstance.md) on the same model
do not accumulate floating point drift between the parts making up the
model.

[`Models`](Model.md) and [`BaseParts`](BasePart.md) are both
[`PVInstances`](PVInstance.md) ("Position Velocity Instances") and so both
have this function.

- **Code samples:** simple-character-teleportation
- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `targetCFrame` (`CFrame`) — The [`Datatype.CFrame`](../datatypes/CFrame.md) that the [`Class.PVInstance`](PVInstance.md) pivot should equal after moving it.

**Returns**

- `()`
