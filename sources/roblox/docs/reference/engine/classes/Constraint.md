---
title: "Constraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Constraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Constraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Constraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ba0d6760f4077299b9c6d8fa78784caa99c46698af744a9d10e9d3609161dfda
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Constraint

The base class for constraint-based objects.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** AnimationConstraint, AlignOrientation, AlignPosition, AngularVelocity, BallSocketConstraint, HingeConstraint, LineForce, LinearVelocity, PlaneConstraint, RigidConstraint, RodConstraint, RopeConstraint, SlidingBallConstraint, SpringConstraint, Torque, TorsionSpringConstraint, UniversalConstraint, VectorForce

## Description

The base class for constraint-based objects. See
[mover constraints](../../../physics/mover-constraints.md) and
[mechanical constraints](../../../physics/mechanical-constraints.md) for more
details.

## Properties

### Constraint.Active

Indicates if the constraint is currently active in the world.

This property is `true` if the constraint and both of its parts are in the
[`Class.Workspace`](Workspace.md) and the constraint's [`Class.Constraint.Enabled`](Constraint.md) property
is `true`.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Physics
- **simulationAccess:** true

### Constraint.Attachment0

The [`Class.Attachment`](Attachment.md) that is connected to
[`Class.Constraint.Attachment1`](Constraint.md).

The [`Class.Attachment`](Attachment.md) that is connected to [`Class.Constraint.Attachment1`](Constraint.md)

- **Type:** `Attachment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Attachments
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### Constraint.Attachment1

The [`Class.Attachment`](Attachment.md) that is connected to
[`Class.Constraint.Attachment0`](Constraint.md).

The [`Class.Attachment`](Attachment.md) that is connected to [`Class.Constraint.Attachment0`](Constraint.md)

- **Type:** `Attachment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Attachments
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### Constraint.Color

The color of the constraint.

The color of the constraint.

- **Type:** `BrickColor`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### Constraint.Enabled

Toggles whether or not the constraint is enabled.

Toggles whether or not the constraint is enabled.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### Constraint.Visible

Toggles the constraint's visibility.

Toggles the constraint's visibility.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

## Methods

### Constraint:GetDebugAppliedForce

- **Tags:** Deprecated
- **Deprecated:** This method should not be used in new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `bodyId` (`int`)

**Returns**

- `Vector3`

### Constraint:GetDebugAppliedTorque

- **Tags:** Deprecated
- **Deprecated:** This method should not be used in new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `bodyId` (`int`)

**Returns**

- `Vector3`
