---
title: "BodyVelocity"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BodyVelocity.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BodyVelocity.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BodyVelocity
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6e85ae0bff626a8f17fd33bb1339ce301c3f14c50a68cbb6a299e99c38708b42
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BodyVelocity

Applies a force to maintain a constant velocity.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BodyMover
- **Tags:** Deprecated
- **Deprecated:** This object is deprecated and should not be used for new work. Use
[`Class.LinearVelocity`](LinearVelocity.md) instead, and see the
[legacy conversion notes](../../../physics/mover-constraints.md#legacy-mover-conversion).

## Description

The `BodyVelocity` object applies a force on an assembly such that it will
maintain a constant velocity. The [`Velocity`](BodyVelocity.md)
property, not to be confused with [`Class.BasePart.AssemblyLinearVelocity`](BasePart.md),
controls the goal velocity.

[`Class.BodyVelocity`](BodyVelocity.md) is the linear counterpart to [`Class.BodyAngularVelocity`](BodyAngularVelocity.md).
If you need the assembly to move toward a goal position, use
[`Class.BodyPosition`](BodyPosition.md) instead. If you need further control on a force applied
to an object, consider using a [`Class.BodyForce`](BodyForce.md) or [`Class.BodyThrust`](BodyThrust.md)
instead.

The strength of the force applied by this object is controlled by several
factors, namely the difference between the assembly's current velocity and the
goal velocity. This is multiplied by [`P`](BodyVelocity.md) (power) to
either amplify or diminish it. The resulting force is then capped by
[`MaxForce`](BodyVelocity.md).

## Properties

### BodyVelocity.MaxForce

Determines the limit on how much force that may be applied to each axis.

This property determines the limit on the amount of force that may be
applied on each axis in reaching the goal
[`Velocity`](BodyVelocity.md). If an assembly isn't moving,
consider increasing this value and also check that it is not
[`Anchored`](BasePart.md) or attached to any anchored assemblies.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyVelocity.maxForce

- **Type:** `Vector3`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is a deprecated variant of [`Class.BodyVelocity.MaxForce`](BodyVelocity.md)
which should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics

### BodyVelocity.P

Determines how aggressive of a force is applied in reaching the goal
velocity.

This property determines how much power is used while applying force in
order to reach the goal [`Velocity`](BodyVelocity.md). The higher
this value, the more power will be used and the faster it will be used.
The force the [`Class.BodyVelocity`](BodyVelocity.md) exerts increases as the difference
between the assembly's current velocity and the goal velocity increases.
This property is multiplied to this force to either amplify or diminish
it.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyVelocity.Velocity

Determines the goal velocity.

This property (not to be confused with [`Class.BasePart.Velocity`](BasePart.md))
determines the target velocity towards which force will be exerted. It is
specified relative to the world, not the assembly.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyVelocity.velocity

- **Type:** `Vector3`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is a deprecated variant of [`Class.BodyVelocity.Velocity`](BodyVelocity.md)
which should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics

## Methods

### BodyVelocity:GetLastForce

Not implemented and will always return the `0` vector.

This method is not implemented and it will always return the `0` vector.
You are advised to use [`Class.AlignPosition`](AlignPosition.md) instead.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Returns**

- `Vector3`

### BodyVelocity:lastForce

Returns the last force in the object.

Returns the last force in the object.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Returns**

- `Vector3`
