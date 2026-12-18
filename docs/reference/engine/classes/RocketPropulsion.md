---
title: "RocketPropulsion"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/RocketPropulsion.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/RocketPropulsion.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/RocketPropulsion
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b7fd741d8c22cda5ac712b8b2a2c8cd87bc26a7935f7a34b3e29142319e7aa36
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RocketPropulsion

Applies a force so that an assembly follows and faces a target part.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BodyMover
- **Tags:** Deprecated
- **Deprecated:** This object is deprecated and should not be used for new work. Use
[`Class.LineForce`](LineForce.md) instead, and see the
[legacy conversion notes](../../../physics/mover-constraints.md#legacy-mover-conversion).

## Description

The `RocketPropulsion` object applies force on an assembly so that it both
**follows** and **faces** a target. It acts like a hybrid of
[`Class.BodyPosition`](BodyPosition.md) and [`Class.BodyGyro`](BodyGyro.md). Unlike other
[`BodyMovers`](BodyMover.md), `RocketPropulsion` must be instructed to begin
applying or stopping force via [`Fire()`](RocketPropulsion.md) or
[`Abort()`](RocketPropulsion.md) respectively.

You can detect when the assembly reaches its target using the
[`ReachedTarget`](RocketPropulsion.md) event which fires once
the assembly is within the [`TargetRadius`](RocketPropulsion.md)
of the [`Target`](RocketPropulsion.md) part.

## Properties

### RocketPropulsion.CartoonFactor

Determines the tendency of the assembly to face the
[`Target`](RocketPropulsion.md).

This property determines the tendency of the assembly to face the
[`Target`](RocketPropulsion.md). By default, this property is set
to `0.7`. If set to `0`, the assembly will make no effort to face the
target.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### RocketPropulsion.MaxSpeed

Determines the maximum speed at which the assembly will move toward the
[`Target`](RocketPropulsion.md).

This property determines the upper limit of the velocity at which the
assembly will move toward the [`Target`](RocketPropulsion.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Thrust
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### RocketPropulsion.MaxThrust

Determines the maximum amount of thrust that will be exerted to move the
assembly.

This property determines the upper limit of the thrust that may be exerted
to move the assembly. Assemblies that have high mass will require more
thrust in order to remain airborne and thus track the
[`Target`](RocketPropulsion.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Thrust
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### RocketPropulsion.MaxTorque

Determines the maximum amount of torque that may be exerted to rotate the
assembly towards the [`Target`](RocketPropulsion.md).

This property determines the upper limit on the amount of torque that may
be exerted in order to rotate the assembly towards the
[`Target`](RocketPropulsion.md). It functions similarly to
[`Class.BodyGyro.MaxTorque`](BodyGyro.md).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Turn
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### RocketPropulsion.Target

Determines the object towards which the assembly should follow/face.

This property determines the object towards which the `RocketPropulsion`
will exert force/torque. If set to `nil`, the
[`TargetOffset`](RocketPropulsion.md) will be used instead.

- **Type:** `BasePart`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### RocketPropulsion.TargetOffset

Determines the world offset from the
[`Target`](RocketPropulsion.md) toward which the force/torque is
exerted.

This property determines the world offset from the
[`Target`](RocketPropulsion.md). It is especially useful when
[`Target`](RocketPropulsion.md) is set to `nil`, since this
property then acts as the target position.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### RocketPropulsion.TargetRadius

Determines the maximum distance from the
[`Target`](RocketPropulsion.md) at which the assembly must be in
order for [`ReachedTarget`](RocketPropulsion.md) to be
fired.

This property determines the maximum distance from the
[`Target`](RocketPropulsion.md) at which the assembly must be in
order for [`ReachedTarget`](RocketPropulsion.md) to be
fired. It does not affect the exerted forces in any way.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### RocketPropulsion.ThrustD

Determines the dampening applied to the assembly in order to prevent it
from overshooting the [`Target`](RocketPropulsion.md).

This property is used to dampen the velocity of the assembly in order to
prevent it from overshooting the [`Target`](RocketPropulsion.md)
and causing a "rubber‑banding" effect. It behaves similarly to
[`Class.BodyPosition.D`](BodyPosition.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Thrust
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### RocketPropulsion.ThrustP

Determines how aggressive of a force is applied in reaching the
[`Target`](RocketPropulsion.md).

This property determines how much power is used while applying force in
order to reach the [`Target`](RocketPropulsion.md) position. The
higher this value, the more power will be used and the faster it will be
used. This property works similarly to [`Class.BodyPosition.P`](BodyPosition.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Thrust
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### RocketPropulsion.TurnD

Determines the amount of dampening that to use in reaching the
[`Target`](RocketPropulsion.md).

This property specifies how much dampening will be applied to the torque
used to face the [`Target`](RocketPropulsion.md). When the assembly
approaches the goal orientation, it needs to decelerate, otherwise it will
rotate past the goal and have to stop and re-accelerate back toward the
goal. This often creates an undesirable "rubber‑banding" effect, avoided
by applying dampening. The higher this value is set, the greater the
dampening curve becomes, or the slower the part will approach the goal
orientation.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Turn
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### RocketPropulsion.TurnP

Determines how aggressive of a torque is applied in facing the
[`Target`](RocketPropulsion.md).

This property determines how much power is used while applying torque in
order to face the [`Target`](RocketPropulsion.md). The higher this
value, the more power will be used and the faster it will be used.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Turn
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

## Methods

### RocketPropulsion:Abort

Causes the assembly to stop moving toward its
[`Target`](RocketPropulsion.md).

Causes the assembly to stop moving toward its
[`Target`](RocketPropulsion.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Returns**

- `()`

### RocketPropulsion:Fire

Causes the assembly to start moving toward its
[`Target`](RocketPropulsion.md).

Causes the assembly to start moving toward its
[`Target`](RocketPropulsion.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Returns**

- `()`

### RocketPropulsion:fire

- **Tags:** Deprecated
- **Deprecated:** This function is a deprecated variant of [`Class.RocketPropulsion:Fire()`](RocketPropulsion.md)
which should be used instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Returns**

- `()`

## Events

### RocketPropulsion.ReachedTarget

Fires when the assembly comes within
[`TargetRadius`](RocketPropulsion.md) of the
[`Target`](RocketPropulsion.md).

Fires when the assembly comes within
[`TargetRadius`](RocketPropulsion.md) of the
[`Target`](RocketPropulsion.md).

- **security:** None
- **capabilities:** Physics
