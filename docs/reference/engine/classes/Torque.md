---
title: "Torque"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Torque.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Torque.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Torque
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 83c6b01331e2b8a7465212ef3fdc6f134a47517a33d7af0c7b5c23152852f5b5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Torque

Applies constant torque to an assembly from its center of mass.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

A `Torque` constraint applies constant torque to an assembly from its center
of mass. Alternatively:

- Because the `Torque` constraint applies **constant** torque and angular
  acceleration, very high speeds may result if no other forces are involved.
  If you want to maintain a more steady velocity over time, use an
  [`Class.AngularVelocity`](AngularVelocity.md) constraint.
- If you only need **initial** velocity, set the
  [`AssemblyAngularVelocity`](BasePart.md) property
  directly on the assembly.

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.

###### Relativity

By default, torque is applied relative to
[`Attachment0`](Constraint.md). If the parent assembly rotates,
the torque will change direction to match the adjusted orientation of the
attachment.

If [`RelativeTo`](Torque.md) is set to
[`World`](../enums/ActuatorRelativeTo.md), torque will be applied in world coordinates,
independent of the parent or attachment orientations.

If [`RelativeTo`](Torque.md) is set to
[`Attachment1`](../enums/ActuatorRelativeTo.md), torque will be applied relative to
[`Attachment1`](Constraint.md) and, if the attachment rotates,
change to match its orientation.

## Properties

### Torque.RelativeTo

The [`Datatype.CFrame`](../datatypes/CFrame.md) in which the torque is expressed.

The [`Datatype.CFrame`](../datatypes/CFrame.md) in which the torque is expressed.

- **Type:** `ActuatorRelativeTo`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Torque
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### Torque.Torque

The strength and direction of the torque.

The strength and direction of the torque.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Torque
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
