---
title: "AngularVelocity"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AngularVelocity.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AngularVelocity.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AngularVelocity
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 54c241169111680c0d87dd5df2c401061eb669b926ef58ec9ae3275a81ff6f60
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AngularVelocity

Applies torque on an assembly to maintain a constant angular velocity.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

The `AngularVelocity` constraint applies torque on an assembly to maintain a
**constant** angular velocity. Alternatively:

- If you want to control the amount of torque applied, use a [`Class.Torque`](Torque.md)
  constraint.
- If you only need **initial** angular velocity, set the
  [`AssemblyAngularVelocity`](BasePart.md) method
  directly on the assembly.

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.

###### Relativity

Application of velocity can be controlled through the constraint's
[`RelativeTo`](AngularVelocity.md) property. If set to
[`World`](../enums/ActuatorRelativeTo.md), the angular velocity vector is used as is. If
set to [`Attachment1`](../enums/ActuatorRelativeTo.md) and the constraint's
[`Attachment1`](Constraint.md) property is set to another
attachment, the angular velocity will be affected by that of the other
attachment. Setting [`RelativeTo`](AngularVelocity.md) to
[`Attachment1`](../enums/ActuatorRelativeTo.md) also exposes the
[`ReactionTorqueEnabled`](AngularVelocity.md) property.

## Properties

### AngularVelocity.AngularVelocity

A [`Datatype.Vector3`](../datatypes/Vector3.md) that gives the desired or target angular velocity.

A [`Datatype.Vector3`](../datatypes/Vector3.md) that gives the desired or target angular velocity.
This vector is set in the [`Datatype.CFrame`](../datatypes/CFrame.md) expressed by the
[`RelativeTo`](AngularVelocity.md) property.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Torque
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### AngularVelocity.MaxTorque

Magnitude of the maximum torque the constraint can apply.

Magnitude of the maximum torque the constraint can apply.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Torque
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### AngularVelocity.ReactionTorqueEnabled

Causes the constraint to apply equal and opposite reaction forces.

This property, when enabled, causes the constraint to apply equal and
opposite reaction forces. This is important if the two attached parts can
collide, since without reaction forces collisions can create energy that
would otherwise be disregarded.

When enabled, the reaction forces cause the constraint to act like an
angular motor between the two attachments.

Only meaningful when [`RelativeTo`](AngularVelocity.md) is set
to [`Attachment1`](../enums/ActuatorRelativeTo.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Torque
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### AngularVelocity.RelativeTo

The [`Enum.ActuatorRelativeTo`](../enums/ActuatorRelativeTo.md) value specifying the coordinate frame in
which the [`AngularVelocity`](AngularVelocity.md) vector
is expressed; defaults to [`World`](../enums/ActuatorRelativeTo.md).

The coordinate frame in which the
[`AngularVelocity`](AngularVelocity.md) vector is
expressed, selected by an [`Enum.ActuatorRelativeTo`](../enums/ActuatorRelativeTo.md) value. If set to
[`World`](../enums/ActuatorRelativeTo.md), the angular velocity vector is used as
is. If set to [`Attachment1`](../enums/ActuatorRelativeTo.md), the angular velocity
is transformed by the [`Datatype.CFrame`](../datatypes/CFrame.md) of the assigned attachment.

[`RelativeTo`](AngularVelocity.md) can also be set to
[`Attachment0`](../enums/ActuatorRelativeTo.md), but it makes no physical sense and
will lead to unpredictable behaviors.

- **Type:** `ActuatorRelativeTo`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Torque
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
