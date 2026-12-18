---
title: "LinearVelocity"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/LinearVelocity.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/LinearVelocity.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/LinearVelocity
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 29886288cf5ba8f66027e5a783675e0c0e8e7b5a4f83cea57589fabbf3f647ab
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# LinearVelocity

Applies force on an assembly to maintain a constant linear velocity.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

The `LinearVelocity` constraint applies force on an assembly to maintain a
**constant** linear velocity. It can be set to apply force along a
[`Datatype.Vector3`](../datatypes/Vector3.md), line, or 2D&nbsp;plane. Alternatively:

- If you want to control the amount of force applied, use a
  [`Class.VectorForce`](VectorForce.md) constraint.
- If you only need **initial** linear velocity, set the
  [`AssemblyLinearVelocity`](BasePart.md) property
  directly on the assembly.

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.

###### Relativity

Application of velocity can be controlled through the constraint's
[`RelativeTo`](LinearVelocity.md) property. If set to
[`World`](../enums/ActuatorRelativeTo.md), force will be applied in world coordinates,
independent of the parent or attachment orientations. If set to
[`Attachment0`](../enums/ActuatorRelativeTo.md) or
[`Attachment1`](../enums/ActuatorRelativeTo.md), force will be applied relative to
[`Attachment0`](Constraint.md) or
[`Attachment1`](Constraint.md) respectively.

## Properties

### LinearVelocity.ForceLimitMode

Determines how the constraint force will be limited.

Determines how the constraint force will be limited. When set to
[`Magnitude`](../enums/ForceLimitMode.md), the constraint force will have a
magnitude less than [`MaxForce`](LinearVelocity.md). When set to
[`PerAxis`](../enums/ForceLimitMode.md), the force along each axis will be less than
the corresponding value in
[`MaxAxesForce`](LinearVelocity.md) when
[`VelocityConstraintMode`](LinearVelocity.md) is
[`Vector`](../enums/VelocityConstraintMode.md) or the corresponding value in
[`MaxPlanarAxesForce`](LinearVelocity.md) when
[`VelocityConstraintMode`](LinearVelocity.md) is
[`Plane`](../enums/VelocityConstraintMode.md). Only used when
[`ForceLimitsEnabled`](LinearVelocity.md) is `true`.

- **Type:** `ForceLimitMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LinearVelocity.ForceLimitsEnabled

Determines if the constraint force will be limited or if the physics
solver can apply an unlimited force to achieve the target velocity.

Determines if the constraint force will be limited or if the physics
solver can apply an unlimited force to achieve the target velocity. When
enabled, the constraint force is limited based on
[`ForceLimitMode`](LinearVelocity.md). When disabled, the
physics solver will always apply a force that is large enough to achieve
the target velocity.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mode
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LinearVelocity.LineDirection

The normalized [`Datatype.Vector3`](../datatypes/Vector3.md) direction for constraining the velocity
along a line.

The normalized [`Datatype.Vector3`](../datatypes/Vector3.md) direction for constraining the velocity
along a line, when
[`VelocityConstraintMode`](LinearVelocity.md) is
set to [`Line`](../enums/VelocityConstraintMode.md).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Line
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LinearVelocity.LineVelocity

Float value of the velocity when
[`VelocityConstraintMode`](LinearVelocity.md) is
set to [`Line`](../enums/VelocityConstraintMode.md).

Float value of the velocity when
[`VelocityConstraintMode`](LinearVelocity.md) is
set to [`Line`](../enums/VelocityConstraintMode.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Line
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LinearVelocity.MaxAxesForce

Maximum force along each axis that the constraint can apply to achieve the
vector velocity. Only used if
[`ForceLimitsEnabled`](LinearVelocity.md) is `true`,
[`ForceLimitMode`](LinearVelocity.md) is
[`PerAxis`](../enums/ForceLimitMode.md), and
[`VelocityConstraintMode`](LinearVelocity.md) is
[`Vector`](../enums/VelocityConstraintMode.md).

Maximum force along each axis that the constraint can apply to achieve the
target velocity. Only used if
[`ForceLimitsEnabled`](LinearVelocity.md) is `true`,
[`ForceLimitMode`](LinearVelocity.md) is
[`PerAxis`](../enums/ForceLimitMode.md), and
[`VelocityConstraintMode`](LinearVelocity.md) is
[`Vector`](../enums/VelocityConstraintMode.md). The axes used to apply the limit
correspond to the [`RelativeTo`](LinearVelocity.md) property.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LinearVelocity.MaxForce

Maximum magnitude of the force vector the constraint can apply.

Maximum magnitude of the force vector the constraint can apply. Only used
if [`ForceLimitsEnabled`](LinearVelocity.md) is `true`
and [`ForceLimitMode`](LinearVelocity.md) is
[`Magnitude`](../enums/ForceLimitMode.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LinearVelocity.MaxPlanarAxesForce

Maximum force along each axis that the constraint can apply to achieve the
plane velocity. Only used if
[`ForceLimitsEnabled`](LinearVelocity.md) is `true`,
[`ForceLimitMode`](LinearVelocity.md) is
[`PerAxis`](../enums/ForceLimitMode.md), and
[`VelocityConstraintMode`](LinearVelocity.md) is
[`Plane`](../enums/VelocityConstraintMode.md).

Maximum force along each axis that the constraint can apply to achieve the
plane velocity. Only used if
[`ForceLimitsEnabled`](LinearVelocity.md) is `true`,
[`ForceLimitMode`](LinearVelocity.md) is
[`PerAxis`](../enums/ForceLimitMode.md), and
[`VelocityConstraintMode`](LinearVelocity.md) is
[`Plane`](../enums/VelocityConstraintMode.md). The axes used to apply the limit
correspond to the [`RelativeTo`](LinearVelocity.md) property.

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Limits
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LinearVelocity.PlaneVelocity

[`Datatype.Vector2`](../datatypes/Vector2.md) value of the velocity in each tangent direction of the
plane.

[`Datatype.Vector2`](../datatypes/Vector2.md) value of the velocity in each tangent direction of the
plane, when
[`VelocityConstraintMode`](LinearVelocity.md) is
set to [`Plane`](../enums/VelocityConstraintMode.md).

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Plane
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LinearVelocity.PrimaryTangentAxis

The primary axis in the plane, when
[`VelocityConstraintMode`](LinearVelocity.md) is
set to [`Plane`](../enums/VelocityConstraintMode.md).

The primary axis in the plane, when
[`VelocityConstraintMode`](LinearVelocity.md) is
set to [`Plane`](../enums/VelocityConstraintMode.md). Value depends on the value of
[`RelativeTo`](LinearVelocity.md) as follows:

- If [`RelativeTo`](LinearVelocity.md) is set to
  [`Attachment0`](../enums/ActuatorRelativeTo.md), this axis is the
  [`Axis`](Attachment.md) of
  [`Attachment0`](Constraint.md).
- If [`RelativeTo`](LinearVelocity.md) is set to
  [`Attachment1`](../enums/ActuatorRelativeTo.md), this axis is the
  [`Axis`](Attachment.md) of
  [`Attachment1`](Constraint.md).
- If [`RelativeTo`](LinearVelocity.md) is set to
  [`World`](../enums/ActuatorRelativeTo.md), this value must be specified in the
  world space.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Plane
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LinearVelocity.ReactionForceEnabled

Determines whether an equal and opposite reaction force is also applied to
the assembly of [`Attachment1`](Constraint.md) when
[`RelativeTo`](LinearVelocity.md) is
[`Attachment1`](../enums/ActuatorRelativeTo.md).

Determines whether the constraint applies an equal and opposite reaction
force to the assembly of [`Attachment1`](Constraint.md).
Defaults to `true`. This reaction force is relevant when
[`RelativeTo`](LinearVelocity.md) is
[`Enum.ActuatorRelativeTo.Attachment1`](../enums/ActuatorRelativeTo.md) — the mode in which the constraint
drives the `Attachment0` assembly's velocity relative to the `Attachment1`
assembly. Because `RelativeTo` defaults to
[`Enum.ActuatorRelativeTo.World`](../enums/ActuatorRelativeTo.md), this property is typically only
meaningful once `RelativeTo` is set to `Attachment1`.

When enabled in that mode, the constraint applies the reaction force to
the `Attachment1` assembly, coupling the two assemblies. When disabled,
the constraint applies force only to the `Attachment0` assembly; the
`Attachment1` assembly receives no reaction force, though its pose and
velocity are still read as the reference frame for the target velocity.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mode
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LinearVelocity.RelativeTo

Sets the [`Enum.ActuatorRelativeTo`](../enums/ActuatorRelativeTo.md) property for the constraint.

Sets the [`Enum.ActuatorRelativeTo`](../enums/ActuatorRelativeTo.md) property for the constraint.

- **Type:** `ActuatorRelativeTo`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mode
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LinearVelocity.SecondaryTangentAxis

The secondary axis in the plane, when
[`VelocityConstraintMode`](LinearVelocity.md) is
set to [`Plane`](../enums/VelocityConstraintMode.md).

The secondary axis in the plane, when
[`VelocityConstraintMode`](LinearVelocity.md) is
set to [`Plane`](../enums/VelocityConstraintMode.md). Value depends on the value of
[`RelativeTo`](LinearVelocity.md) as follows:

- If [`RelativeTo`](LinearVelocity.md) is set to
  [`Attachment0`](../enums/ActuatorRelativeTo.md), this axis is the
  [`SecondaryAxis`](Attachment.md) of
  [`Attachment0`](Constraint.md).
- If [`RelativeTo`](LinearVelocity.md) is set to
  [`Attachment1`](../enums/ActuatorRelativeTo.md), this axis is the
  [`SecondaryAxis`](Attachment.md) of
  [`Attachment1`](Constraint.md).
- If [`RelativeTo`](LinearVelocity.md) is set to
  [`World`](../enums/ActuatorRelativeTo.md), this value must be specified in the
  world space.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Plane
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LinearVelocity.VectorVelocity

[`Datatype.Vector3`](../datatypes/Vector3.md) velocity value when
[`VelocityConstraintMode`](LinearVelocity.md) is
set to [`Vector`](../enums/VelocityConstraintMode.md).

[`Datatype.Vector3`](../datatypes/Vector3.md) velocity value when
[`VelocityConstraintMode`](LinearVelocity.md) is
set to [`Vector`](../enums/VelocityConstraintMode.md).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Vector
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LinearVelocity.VelocityConstraintMode

The mode of the constraint.

The mode of the constraint: [`Line`](../enums/VelocityConstraintMode.md),
[`Plane`](../enums/VelocityConstraintMode.md), or
[`Vector`](../enums/VelocityConstraintMode.md). Default is
[`Vector`](../enums/VelocityConstraintMode.md).

- **Type:** `VelocityConstraintMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mode
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
