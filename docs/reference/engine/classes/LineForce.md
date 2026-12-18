---
title: "LineForce"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/LineForce.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/LineForce.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/LineForce
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3621b2529d3621bfa5615a33b80a305b76a3a2a823124d8f7ffa02905e14c38d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# LineForce

Applies a force along the theoretical line connecting its two
[`Attachments`](Attachment.md).

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

The `LineForce` constraint applies a force along the theoretical line
connecting its two [`Attachments`](Attachment.md). As the end points
(attachments) move, the direction of force will change accordingly.

When configuring this constraint, it may be helpful to study
[Roblox Units](../../../physics/units.md) to understand how Roblox units
compare to metric units.

###### Force Location

By default, force is applied to either parent at its attachment location. If
desired, force can be focused at each parent's center of mass by enabling
[`ApplyAtCenterOfMass`](LineForce.md).

###### Inverse Square Law

When [`InverseSquareLaw`](LineForce.md) is `true`, the force
magnitude is multiplied by the inverse square of the distance, meaning the
force will increase exponentially as the two attachments get closer together,
like magnets. When using this setting, it's recommended that you set a
[`MaxForce`](LineForce.md) threshold to prevent infinite force if the
attachments align precisely.

###### Reactionary Force

By default, the constraint only applies force to
[`Attachment0`](Constraint.md), while
[`Attachment1`](Constraint.md) remains unaffected. However, force
can be applied to both attachments in **equal and opposite directions** by
enabling [`ReactionForceEnabled`](LineForce.md).

## Properties

### LineForce.ApplyAtCenterOfMass

Whether force is applied at the center of mass of the parent assembly.

When `true`, force is applied at the center of mass of the parent assembly
of [`Attachment0`](LineForce.md), and the line determining the
direction of the force will start at the said center of mass. When
`false`, force is applied at [`Attachment0`](LineForce.md) and
the line determining the direction will also start at
[`Attachment0`](LineForce.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** LineForce
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LineForce.InverseSquareLaw

When `true`, the force magnitude is multiplied by the inverse square of
the distance.

When `true`, the force magnitude is multiplied by the inverse square of
the distance.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** LineForce
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LineForce.Magnitude

The magnitude of the force.

The magnitude of the force.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** LineForce
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LineForce.MaxForce

Maximum absolute force that can be applied.

The maximum absolute force that can be applied. This property is enabled
only when [`InverseSquareLaw`](LineForce.md) is also
enabled. This property is mainly used to address the issue that the force
of the body mover becomes infinite the closer the two attachments are,
causing explosions that can't be prevented by scripts. This property
bounds the force's absolute value.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** LineForce
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### LineForce.ReactionForceEnabled

Enables an equal and opposite reaction force on the parent of
[`Attachment1`](Constraint.md).

Enables a reaction force (equal an opposite) to be applied to the parent
of [`Attachment1`](Constraint.md). By default line force only
applies a force on the parent of
[`Attachment0`](Constraint.md) and uses
[`Attachment1`](Constraint.md) as the target direction without
any dynamic relationship.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** LineForce
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
