---
title: "BodyAngularVelocity"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BodyAngularVelocity.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BodyAngularVelocity.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BodyAngularVelocity
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dec5c9d75d2cdd88b9f2c21e911f6591de6d91ecbc759b6a9b51e25eab93f44a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BodyAngularVelocity

Applies a torque to maintain a constant angular velocity.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BodyMover
- **Tags:** Deprecated
- **Deprecated:** This object is deprecated and should not be used for new work. Use
[`Class.AngularVelocity`](AngularVelocity.md) instead, and see the
[legacy conversion notes](../../../physics/mover-constraints.md#legacy-mover-conversion).

## Description

The `BodyAngularVelocity` object applies a torque (rotational force) on an
assembly such that it maintains a constant angular velocity as determined by
its [`AngularVelocity`](BodyAngularVelocity.md) property. This
allows for the creation of assemblies that continually rotate. It is the
rotational counterpart to a [`Class.BodyVelocity`](BodyVelocity.md). If you would like to
maintain a constant angular displacement, use a [`Class.BodyGyro`](BodyGyro.md) instead.

## Properties

### BodyAngularVelocity.AngularVelocity

Determines the axis of rotation (direction) and the rotational velocity
(magnitude) in radians/s.

This property is a [`Datatype.Vector3`](../datatypes/Vector3.md) which determines the goal angular
velocity a [`Class.BodyAngularVelocity`](BodyAngularVelocity.md) should maintain through the
exertion of torque. For this property, the direction of the vector is the
axis of rotation. The magnitude is the angular velocity in **radians per
second**.

You can multiply a [`Datatype.Vector3`](../datatypes/Vector3.md) by [`Library.math.rad(360)`](../libraries/math.md), or `2π`,
in order to convert angular frequency (rotations per second) into the
desired angular velocity (radians per second).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyAngularVelocity.angularvelocity

- **Type:** `Vector3`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This deprecated property is a variant of
[`Class.BodyAngularVelocity.AngularVelocity`](BodyAngularVelocity.md) which should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics

### BodyAngularVelocity.MaxTorque

Determines the limit of torque that may be exerted on each world axis.

This property determines the limit of the torque that may be exerted on
each world axis. If an assembly isn't moving, consider raising this value
and also check that it is not [`Anchored`](BasePart.md) or
attached to another anchored assembly). See also
[`P`](BodyAngularVelocity.md) (power).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyAngularVelocity.maxTorque

Determines how much force can be applied to each axis.

The maxTorque property is a deprecated variant of
[`Class.BodyAngularVelocity.MaxTorque`](BodyAngularVelocity.md) that lets you set how much force
could be applied to each axis.

- **Type:** `Vector3`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This deprecated property is a variant of
[`Class.BodyAngularVelocity.MaxTorque`](BodyAngularVelocity.md) which should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics

### BodyAngularVelocity.P

Determines how aggressive of a torque is applied in reaching the goal
angular velocity.

This property determines how much power is used while applying torque in
order to reach the goal
[`AngularVelocity`](BodyAngularVelocity.md). The higher
this value, the more power will be used and the faster it will be used.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
