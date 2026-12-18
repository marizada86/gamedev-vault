---
title: "VectorForce"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VectorForce.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VectorForce.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VectorForce
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c003b8cab38dfeb777bba8663c840ba9788299b1d34f553e1c8888f0fb4fb347
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VectorForce

Applies constant force to an assembly.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

The `VectorForce` constraint applies constant force to an assembly. The
direction and strength of the force is determined by a [`Datatype.Vector3`](../datatypes/Vector3.md) and
can be relative to an attachment on the part, another attachment, or the world
coordinate system. Alternatively:

- Because the `VectorForce` constraint applies **constant** force and
  acceleration, very high speeds may result if no other forces are involved.
  If you want to maintain a more steady velocity over time, use a
  [`Class.LinearVelocity`](LinearVelocity.md) constraint.
- If you only need **initial** velocity, set the
  [`AssemblyLinearVelocity`](BasePart.md) property
  directly on the assembly.

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.

###### Force Location

By default, force is applied to the assembly at the location of
[`Attachment0`](Constraint.md). Thus, if its center of mass is not
aligned with the direction/point of force, torque will be applied as well. If
desired, force can be focused at the center of mass by toggling on
[`ApplyAtCenterOfMass`](VectorForce.md).

###### Relativity

By default, force is applied relative to
[`Attachment0`](Constraint.md). If the parent assembly rotates,
the force will change direction to match the adjusted orientation of the
attachment; visualize this behavior in how the thruster of a rocket pushes it
forward, regardless of the rocket's rotation.

If [`RelativeTo`](VectorForce.md) is set to
[`World`](../enums/ActuatorRelativeTo.md), force will be applied in world coordinates,
independent of the parent or attachment orientations; visualize this behavior
as a directional force like the wind blowing against an object.

If [`RelativeTo`](VectorForce.md) is set to
[`Attachment1`](../enums/ActuatorRelativeTo.md), force will be applied relative to
[`Attachment1`](Constraint.md) and, if the attachment rotates, the
force will change to match its orientation.

## Properties

### VectorForce.ApplyAtCenterOfMass

Whether force is applied at the center of mass of the parent assembly.

When `true`, force is applied at the center of mass of the parent assembly
of [`Attachment0`](VectorForce.md). When `false`, force is
applied at [`Attachment0`](VectorForce.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** VectorForce
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### VectorForce.Force

The strength and direction of the force.

The strength and direction of the force.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** VectorForce
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### VectorForce.RelativeTo

The [`Datatype.CFrame`](../datatypes/CFrame.md) in which the force is expressed.

This property determines the [`Datatype.CFrame`](../datatypes/CFrame.md) in which the force is
expressed.

- **Type:** `ActuatorRelativeTo`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** VectorForce
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
