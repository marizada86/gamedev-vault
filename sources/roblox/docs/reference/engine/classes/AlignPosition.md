---
title: "AlignPosition"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AlignPosition.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AlignPosition.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AlignPosition
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 383d1b2073cb2b6d13cdc3678c33077c0c0f4335aa86e8b8c4818b7dd3242770
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AlignPosition

Constraint which applies force to move two attachments together, or to move
one attachment to a goal position.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

The `AlignPosition` constraint applies force to move two attachments together,
or to move one attachment to a goal position. As indicated by the name, it
only affects the **position** of the attachments, not their orientation (to
align attachments by **orientation**, see [`Class.AlignOrientation`](AlignOrientation.md)).

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.

###### Force Location

By default, force is applied to the parent of
[`Attachment0`](Constraint.md) at that attachment's location,
meaning that if the parent's center of mass is not aligned with the direction
of the force, torque will be applied as well as force. Alternatively, force
can be applied to the parents' center of mass by toggling on
[`ApplyAtCenterOfMass`](AlignPosition.md).

###### Reactionary Force

By default, the constraint only applies force to
[`Attachment0`](Constraint.md) while
[`Attachment1`](Constraint.md) remains unaffected. If desired,
force can be applied to both attachments in **equal and opposite directions**
by enabling [`ReactionForceEnabled`](AlignPosition.md).

###### Force Limits

You can configure this constraint to apply the maximum force that constraints
allow through the [`RigidityEnabled`](AlignPosition.md)
property. When `true`, the physics solver reacts as quickly as possible to
complete the alignment. When `false`, the force applied by the constraint is
limited based on [`ForceLimitMode`](AlignPosition.md),
[`MaxVelocity`](AlignPosition.md), and
[`Responsiveness`](AlignPosition.md). See
[`ForceLimitMode`](AlignPosition.md) for further details.

###### Attachment Mode

This constraint can use either **one** or **two** attachments in calculating
its goal. See [`Mode`](AlignPosition.md) for details.

## Properties

### AlignPosition.ApplyAtCenterOfMass

Whether force is applied to the parent of
[`Attachment0`](Constraint.md) at that attachment's location,
or at the parents' center of mass.

When `false` (default), force is applied to the parent of
[`Attachment0`](Constraint.md) at that attachment's location,
meaning that if the parent's center of mass is not aligned with the
direction of the force, torque will be applied as well as force. When
`true`, force is applied at the parents' center of mass.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AlignPosition
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### AlignPosition.ForceLimitMode

Determines how the constraint force will be limited. Only used if
[`RigidityEnabled`](AlignPosition.md) is `false`.

Determines how the constraint force will be limited when
[`RigidityEnabled`](AlignPosition.md) is `false`. When set
to [`Magnitude`](../enums/ForceLimitMode.md), the constraint force will be limited
such that the magnitude is less than
[`MaxForce`](AlignPosition.md). When set to
[`PerAxis`](../enums/ForceLimitMode.md), the constraint force along each axis will
be limited by [`MaxAxesForce`](AlignPosition.md). The axes
along which the force will be limited are based on the
[`ForceRelativeTo`](AlignPosition.md) property.

- **Type:** `ForceLimitMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Compliance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### AlignPosition.ForceRelativeTo

Determines the axes that the constraint uses to limit the force. Only
applies when [`RigidityEnabled`](AlignPosition.md) is
`false` and [`Class.AlignPosition.ForceLimitMode`](AlignPosition.md) is
[`PerAxis`](../enums/ForceLimitMode.md). .

Determines the axes that the constraint uses to limit the force. Only
applies when [`RigidityEnabled`](AlignPosition.md) is
`false` and [`Class.AlignPosition.ForceLimitMode`](AlignPosition.md) is
[`PerAxis`](../enums/ForceLimitMode.md). When set to
[`World`](../enums/ActuatorRelativeTo.md), the constraint force is computed in the
world reference frame and the force limits specified in
[`MaxAxesForce`](AlignPosition.md) refer to the axes of the
world coordinate system. When set to [`Attachment0`](../enums/ActuatorRelativeTo.md)
or [`Attachment1`](../enums/ActuatorRelativeTo.md), the force limits specified in
[`MaxAxesForce`](AlignPosition.md) refer to the axes of the
specified attachment coordinate system.

- **Type:** `ActuatorRelativeTo`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Compliance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### AlignPosition.MaxAxesForce

Maximum force along each axis that the constraint can apply to achieve its
goal.

Maximum force along each axis that the constraint can apply to achieve its
goal. Only used if [`RigidityEnabled`](AlignPosition.md)
is `false` and [`ForceLimitMode`](AlignPosition.md) is
[`PerAxis`](../enums/ForceLimitMode.md). The axes used to apply to the limit are
specified using the [`ForceRelativeTo`](AlignPosition.md)
property.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Compliance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### AlignPosition.MaxForce

Maximum force magnitude the constraint can apply to achieve its goal.

Maximum force magnitude the constraint can apply to achieve its goal. Only
used if [`RigidityEnabled`](AlignPosition.md) is `false`
and [`ForceLimitMode`](AlignPosition.md) is
[`Magnitude`](../enums/ForceLimitMode.md).

Note that [`MaxForce`](AlignPosition.md), as well as
[`MaxVelocity`](AlignPosition.md), are **caps** to the force
and velocity respectively. The actual scale is determined by
[`Responsiveness`](AlignPosition.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Compliance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### AlignPosition.MaxVelocity

Maximum speed the attachments can move when converging.

Maximum speed the attachments can move when converging. Only used if
[`RigidityEnabled`](AlignPosition.md) is `false`.

Note that [`MaxVelocity`](AlignPosition.md), as well as
[`MaxForce`](AlignPosition.md), are **caps** to the velocity and
force respectively. The actual scale is determined by
[`Responsiveness`](AlignPosition.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Compliance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### AlignPosition.Mode

Whether the constraint uses one or two attachments in calculating its
goal.

Whether the constraint uses **one** or **two** attachments in calculating
its goal. By default, this is [`TwoAttachment`](../enums/PositionAlignmentMode.md),
meaning that the constraint disregards
[`Position`](AlignPosition.md) and attempts to move
[`Attachment0`](Constraint.md) to the position of
[`Attachment1`](Constraint.md).

If set to [`OneAttachment`](../enums/PositionAlignmentMode.md), the constraint
disregards [`Attachment1`](Constraint.md) and attempts to move
[`Attachment0`](Constraint.md) to
[`Position`](AlignPosition.md).

- **Type:** `PositionAlignmentMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AlignmentMode
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### AlignPosition.Position

The position to which the constraint should move its
[`Attachment0`](Constraint.md).

The position to which the constraint should move its
[`Attachment0`](Constraint.md). Only used if
[`Mode`](AlignPosition.md) is set to
[`OneAttachment`](../enums/PositionAlignmentMode.md), in which case
[`Attachment1`](Constraint.md) is disregarded.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AlignPosition
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### AlignPosition.ReactionForceEnabled

Whether the constraint applies force only to
[`Attachment0`](Constraint.md), or to both attachments in
equal and opposite directions.

If `false` (default), the constraint only applies force to
[`Attachment0`](Constraint.md) while
[`Attachment1`](Constraint.md) remains unaffected. If `true`,
the constraint applies force to both attachments in **equal and opposite
directions**.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AlignPosition
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### AlignPosition.Responsiveness

Controls how quickly the constraint reaches its goal. Higher values cause
the attachment(s) to align more rapidly.

Controls how quickly the constraint reaches its goal. Higher values cause
the attachment(s) to align more rapidly. Value can be between 5 and 200.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Compliance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### AlignPosition.RigidityEnabled

Whether force is dependent on other properties, or if the physics solver
reacts as quickly as possible to complete the alignment.

Whether force is dependent on other properties, or if the physics solver
reacts as quickly as possible to complete the alignment. If `false`
(default), the force is determined by
[`MaxForce`](AlignPosition.md),
[`MaxVelocity`](AlignPosition.md), and
[`Responsiveness`](AlignPosition.md). If `true`, the
physics solver reacts as quickly as possible to complete the alignment.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** AlignPosition
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
