---
title: "Attachment"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Attachment.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Attachment.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Attachment
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3b9c7bc4a32bf5344663373c75ac2393c0464c86f4e9acae1b1945ab246eb49b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Attachment

Defines a point and orientation relative to an ancestor [`Class.PVInstance`](PVInstance.md),
[`Class.Bone`](Bone.md), or another [`Class.Attachment`](Attachment.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Descendants:** Bone

## Description

An `Attachment` defines a point and orientation relative to an ancestor
[`Class.PVInstance`](PVInstance.md), [`Class.Bone`](Bone.md), or another `Attachment`. The offset is
stored in the [`CFrame`](Attachment.md) property. The offset can also
be set through other properties, such as
[`WorldCFrame`](Attachment.md).

If no ancestral [`Class.PVInstance`](PVInstance.md) or [`Class.Attachment`](Attachment.md) exists, then
[`CFrame`](Attachment.md) and
[`WorldCFrame`](Attachment.md) are the same.

Attachments are used by several kinds of [`Constraints`](Constraint.md) and
are also valid alternatives to [`Class.BasePart`](BasePart.md) as a parent for objects such
as:

- [`ParticleEmitters`](ParticleEmitter.md) which will emit particles from the
  attachment's specific position/orientation instead of the [`Class.BasePart`](BasePart.md)
  bounds.

- Light-emitting objects like [`Class.PointLight`](PointLight.md) and [`Class.SpotLight`](SpotLight.md) which
  will shine from the attachment's position/orientation instead of the
  [`Class.BasePart`](BasePart.md) center.

- [`Class.AudioEmitter`](AudioEmitter.md) which will use the attachment's position as the audio's
  point of emission.

## Properties

### Attachment.Axis

Direction of the **X** axis of the attachment, represented as a unit
[`Datatype.Vector3`](../datatypes/Vector3.md).

Direction of the **X** axis of the attachment, represented as a unit
[`Datatype.Vector3`](../datatypes/Vector3.md). Together with
[`SecondaryAxis`](Attachment.md), this property defines the
orientation of the attachment. Setting `Axis` automatically re-projects
`SecondaryAxis` onto the plane perpendicular to the new axis so the two
always remain orthogonal.

The default value is `(1, 0, 0)`.

- **Type:** `Vector3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic
- **simulationAccess:** true

### Attachment.CFrame

[`Datatype.CFrame`](../datatypes/CFrame.md) offset of the attachment.

The [`Datatype.CFrame`](../datatypes/CFrame.md) offset of the attachment. Changes to this property
will reflect onto the [`Position`](Attachment.md) and
[`Rotation`](Attachment.md) properties of this object. Similarly,
a change to either of those properties will reflect onto this property.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### Attachment.Orientation

Orientation of the attachment relative to the orientation of its parent.

Orientation of the attachment relative to the orientation of its parent.
Rotations are in **Z**,&nbsp;**X**,&nbsp;**Y** order.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic
- **simulationAccess:** true

### Attachment.Position

Positional offset of the attachment, relative to the position and
orientation of its parent.

Positional offset of the attachment, relative to the position and
orientation of its parent. This value corresponds to the translational
component of [`CFrame`](Attachment.md); changing either property
updates the other. The offset is expressed in the local coordinate space
of the parent [`Class.BasePart`](BasePart.md), [`Class.Bone`](Bone.md), or [`Class.Attachment`](Attachment.md).

The default value is `(0, 0, 0)`.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic
- **simulationAccess:** true

### Attachment.Rotation

Rotation of the attachment relative to the rotation of its parent.

Rotation of the attachment relative to the rotation of its parent.
Rotations are in **Z**,&nbsp;**Y**,&nbsp;**X** order.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This property is deprecated and should not be used in new work. See
[`Orientation`](Attachment.md) instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic
- **simulationAccess:** true

### Attachment.SecondaryAxis

Direction of the **Y** axis of the attachment, represented as a unit
[`Datatype.Vector3`](../datatypes/Vector3.md).

Direction of the **Y** axis of the attachment, represented as a unit
[`Datatype.Vector3`](../datatypes/Vector3.md). Together with [`Axis`](Attachment.md), this
property defines the orientation of the attachment. When set, the value is
projected onto the plane perpendicular to `Axis` so the two axes always
remain orthogonal; the resulting stored value may therefore differ from
the value you assign.

The default value is `(0, 1, 0)`.

- **Type:** `Vector3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic
- **simulationAccess:** true

### Attachment.Visible

Toggles the in-experience visibility of the attachment.

Toggles the in-experience visibility of the attachment. When set to
`true`, the attachment renders as a small green sphere at its world
position during gameplay. This is useful for debugging constraint setups
or verifying attachment placement without needing Studio's constraint
detail overlays.

The default value is `false`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Attachment.WorldAxis

Direction of the **X** axis of the attachment relative to the world,
represented as a unit [`Datatype.Vector3`](../datatypes/Vector3.md) with a length of 1.

Direction of the **X** axis of the attachment relative to the world,
represented as a unit [`Datatype.Vector3`](../datatypes/Vector3.md) with a length of 1. This is the
world-space equivalent of [`Axis`](Attachment.md), computed by
transforming the local axis through the parent's [`Datatype.CFrame`](../datatypes/CFrame.md).
Setting this property converts the supplied direction into the parent's
local space and updates `Axis` accordingly.

- **Type:** `Vector3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived World Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic
- **simulationAccess:** true

### Attachment.WorldCFrame

The exact [`Datatype.CFrame`](../datatypes/CFrame.md) of the attachment in world space coordinates.

The exact [`Datatype.CFrame`](../datatypes/CFrame.md) of the attachment in world space coordinates,
independent of its parent. The value of this property is equivalent to
multiplying the [`Datatype.CFrame`](../datatypes/CFrame.md) of the attachment's parent by its own
[`Datatype.CFrame`](../datatypes/CFrame.md).

- **Type:** `CFrame`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived World Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic
- **simulationAccess:** true

### Attachment.WorldOrientation

Orientation of the attachment relative to the world rather than its own
parent.

Orientation of the attachment relative to the world rather than its own
parent. Rotations are in **Z**,&nbsp;**X**,&nbsp;**Y** order.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived World Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic
- **simulationAccess:** true

### Attachment.WorldPosition

Position of the attachment relative to the world rather than its own
parent.

Position of the attachment relative to the world rather than its own
parent. This is the world-space equivalent of
[`Position`](Attachment.md), computed by transforming the local
offset through the parent's [`Datatype.CFrame`](../datatypes/CFrame.md). Setting this property
converts the supplied position into the parent's local space and updates
`Position` accordingly.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived World Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic
- **simulationAccess:** true

### Attachment.WorldRotation

Rotation of the attachment relative to the world rather than its own
parent.

Rotation of the attachment relative to the world rather than its own
parent.

- **Type:** `Vector3`
- **Tags:** Hidden, ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This item has been superseded by
[`WorldOrientation`](Attachment.md) which should be used
in new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived World Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic
- **simulationAccess:** true

### Attachment.WorldSecondaryAxis

Direction of the **Y** axis of the attachment relative to the world,
represented as a unit [`Datatype.Vector3`](../datatypes/Vector3.md) with a length of 1.

Direction of the **Y** axis of the attachment relative to the world,
represented as a unit [`Datatype.Vector3`](../datatypes/Vector3.md) with a length of 1. This is the
world-space equivalent of [`SecondaryAxis`](Attachment.md),
computed by transforming the local secondary axis through the parent's
[`Datatype.CFrame`](../datatypes/CFrame.md). Setting this property converts the supplied direction
into the parent's local space and updates `SecondaryAxis` accordingly.

- **Type:** `Vector3`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Derived World Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic
- **simulationAccess:** true

## Methods

### Attachment:GetAxis

Returns the value of the attachment's [`Axis`](Attachment.md).

Returns the value of the attachment's [`Axis`](Attachment.md).

- **Tags:** Deprecated
- **Deprecated:** This method is deprecated and should not be used in new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `Vector3` — The direction of the X axis as a unit [`Datatype.Vector3`](../datatypes/Vector3.md) in the attachment's local space.

### Attachment:GetConstraints

Returns a list of [`Constraints`](Constraint.md) connected to the
attachment.

Returns a list of [`Constraints`](Constraint.md) that use this attachment
as either [`Attachment0`](Constraint.md) or
[`Attachment1`](Constraint.md). The returned array is a
snapshot at the time of the call; subsequent changes to constraint
connections are not reflected in a previously returned array.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `List<Constraint>` — An array of [`Class.Constraint`](Constraint.md) objects that are connected to this attachment.

### Attachment:GetSecondaryAxis

Returns the value of the attachment's
[`SecondaryAxis`](Attachment.md).

Returns the value of the attachment's
[`SecondaryAxis`](Attachment.md).

- **Tags:** Deprecated
- **Deprecated:** This method is deprecated and should not be used in new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `Vector3` — The direction of the Y axis as a unit [`Datatype.Vector3`](../datatypes/Vector3.md) in the attachment's local space.

### Attachment:SetAxis

Sets the value of the attachment's [`Axis`](Attachment.md).

Sets the value of the attachment's [`Axis`](Attachment.md).

- **Tags:** Deprecated
- **Deprecated:** This method is deprecated and should not be used in new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `axis` (`Vector3`) — The [`Datatype.Vector3`](../datatypes/Vector3.md) to set as the X-axis direction of the attachment.

**Returns**

- `()`

### Attachment:SetSecondaryAxis

Sets the value of the attachment's
[`SecondaryAxis`](Attachment.md).

Sets the value of the attachment's
[`SecondaryAxis`](Attachment.md).

- **Tags:** Deprecated
- **Deprecated:** This method is deprecated and should not be used in new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `axis` (`Vector3`) — The [`Datatype.Vector3`](../datatypes/Vector3.md) to set as the Y-axis direction of the attachment.

**Returns**

- `()`
