---
title: "BodyPosition"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BodyPosition.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BodyPosition.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BodyPosition
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 84747b30a65a8b77746d3b590006eb81b3643651ed84dc9576eb05c095462a87
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BodyPosition

Applies a force to maintain a constant position.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BodyMover
- **Tags:** Deprecated
- **Deprecated:** This object is deprecated and should not be used for new work. Use
[`Class.AlignPosition`](AlignPosition.md) instead, and see the
[legacy conversion notes](../../../physics/mover-constraints.md#legacy-mover-conversion).

## Description

The `BodyPosition` object applies a force on an assembly such that it will
maintain a constant position in the world. The
[`Position`](BodyPosition.md) property, not to be confused with
[`Class.BasePart.Position`](BasePart.md), controls the target world position. This is the
translational counterpart to a [`Class.BodyGyro`](BodyGyro.md).

If you need further control on a force applied to an object, consider using a
[`Class.BodyForce`](BodyForce.md) or [`Class.BodyThrust`](BodyThrust.md) instead.

The strength of the force applied by this object is controlled by several
factors, namely the distance to the goal position: the force is stronger when
farther away from the goal. This is amplified by [`P`](BodyPosition.md)
(power). The present velocity will also dampen the force applied by this
object, and this is amplified by [`D`](BodyPosition.md) (dampening). The
resulting force is then capped by [`MaxForce`](BodyPosition.md). Note
the force applied on the assembly to achieve the goal position may vary on a
per-axis basis.

## Properties

### BodyPosition.D

Determines the amount of dampening to use in reaching the goal
[`Position`](BodyPosition.md).

This property determines how much dampening will be applied to the force
used toward reaching the goal [`Position`](BodyPosition.md). When
the assembly approaches the goal position it needs to decelerate,
otherwise it will move past the goal and have to stop and re-accelerate
back toward the goal. This is often creates an undesirable
"rubber‑banding" effect, avoided by applying dampening. The higher this
value is set, the greater the dampening curve becomes, or the slower the
assembly will approach the goal position.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyPosition.MaxForce

Determines the limit on how much force that may be applied to each axis.

This property determines the limit on the amount of force that may be
applied on each axis in reaching the goal
[`Position`](BodyPosition.md). If an assembly isn't moving,
consider increasing this value and also check that it is not
[`Anchored`](BasePart.md) or attached to any anchored assemblies.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyPosition.maxForce

- **Type:** `Vector3`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is a deprecated variant of [`Class.BodyPosition.MaxForce`](BodyPosition.md)
which should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics

### BodyPosition.P

Determines how aggressive of a force is applied in reaching the goal
position.

This property determines how much power is used while applying force in
order to reach the goal [`Position`](BodyPosition.md). The higher
this value, the more power will be used and the faster it will be used.
The force the [`Class.BodyPosition`](BodyPosition.md) exerts increases as the difference
between the assembly's current position and the goal position increases.
This property is multiplied to this force to either amplify or diminish
it.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyPosition.Position

Determines the goal position towards which force will be applied.

This property determines the goal position towards which the
[`Class.BodyPosition`](BodyPosition.md) will apply force.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyPosition.position

- **Type:** `Vector3`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This is a deprecated variant of [`Class.BodyPosition.Position`](BodyPosition.md) which should
be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics

## Methods

### BodyPosition:GetLastForce

Returns the last force in the object.

This function returns the last force in the object.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Returns**

- `Vector3`

### BodyPosition:lastForce

Returns the last force in the object.

The lastForce function returns the last force in the object.

- **Tags:** Deprecated
- **Deprecated:** This property has been superseded by [`Class.BodyPosition:GetLastForce()`](BodyPosition.md)
which should be used in new work instead,
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Returns**

- `Vector3`

## Events

### BodyPosition.ReachedTarget

Fired when the Parent of the BodyPosition reaches the desired
[`Class.BodyPosition.Position`](BodyPosition.md) (within .1 studs). Once this event fires it
will not fire again until [`Class.BodyPosition.Position`](BodyPosition.md) is updated.

Fired when the Parent of the BodyPosition reaches the desired
[`Class.BodyPosition.Position`](BodyPosition.md) (within .1 studs). Once this event fires it
will not fire again until [`Class.BodyPosition.Position`](BodyPosition.md) is updated.

- **security:** None
- **capabilities:** Physics
