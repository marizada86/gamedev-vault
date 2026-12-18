---
title: "BodyGyro"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/BodyGyro.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/BodyGyro.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/BodyGyro
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0cdc577067c8393c0cc37a663099f9b36ffe902a9e35183147e58c2e9e6acae0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# BodyGyro

Applies a torque to maintain a constant orientation.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** BodyMover
- **Tags:** Deprecated
- **Deprecated:** This object is deprecated and should not be used for new work. Use
[`Class.AlignOrientation`](AlignOrientation.md) instead, and see the
[legacy conversion notes](../../../physics/mover-constraints.md#legacy-mover-conversion).

## Description

The `BodyGyro` object applies a torque (rotational force) on an assembly such
that it maintains a constant angular displacement, or orientation. This allows
for the creation of assemblies that point in a certain direction, as if a real
gyroscope were acting upon it. Essentially, it's the rotational counterpart to
a [`Class.BodyPosition`](BodyPosition.md).

If you would like to maintain a constant angular velocity, use a
[`Class.BodyAngularVelocity`](BodyAngularVelocity.md) instead.

The [`CFrame`](BodyGyro.md) property controls the goal orientation.
Only the angular components of the [`Datatype.CFrame`](../datatypes/CFrame.md) are used; position will
make no difference. [`MaxTorque`](BodyGyro.md) limits the amount of
angular force that may be applied, [`P`](BodyGyro.md) controls the power
used in achieving the goal orientation, and [`D`](BodyGyro.md) controls
dampening behavior.

## Properties

### BodyGyro.CFrame

Determines the target orientation (translational component ignored).

This property (not to be confused with [`Class.BasePart.CFrame`](BasePart.md)) determines
the target orientation towards which torque will be exerted. Since
[`Class.BodyGyro`](BodyGyro.md) does not apply translational force, the
translational/positional component of the [`Datatype.CFrame`](../datatypes/CFrame.md) is ignored.
Consider using one of the following CFrame constructors in setting this
property: [`Datatype.CFrame.fromAxisAngle()`](../datatypes/CFrame.md),
[`Datatype.CFrame.fromEulerAnglesXYZ()`](../datatypes/CFrame.md), or
[`Datatype.CFrame.fromEulerAnglesYXZ()`](../datatypes/CFrame.md).

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyGyro.cframe

- **Type:** `CFrame`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is a deprecated variant of [`Class.BodyGyro.CFrame`](BodyGyro.md) which
should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics

### BodyGyro.D

Determines the amount of dampening to use in reaching the goal
[`CFrame`](BodyGyro.md).

This property defines how much dampening will be applied to the torque
used to reach the goal [`CFrame`](BodyGyro.md). When the assembly
approaches the goal orientation, it needs to decelerate, otherwise it will
rotate past the goal and have to stop and re-accelerate back toward the
goal. This often creates an undesirable "rubber‑banding" effect, avoided
by applying dampening. The higher this value is set, the greater the
dampening curve becomes, or the slower the assembly will approach the goal
orientation.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyGyro.MaxTorque

Determines the limit on how much torque that may be applied to each axis.

This property determines the limit on the amount of torque that may be
applied on each axis in reaching the goal orientation
([`CFrame`](BodyGyro.md)). If an assembly isn't moving, consider
increasing this value and also check that it is not
[`Anchored`](BasePart.md) or attached to any anchored assemblies.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### BodyGyro.maxTorque

- **Type:** `Vector3`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is a deprecated variant of [`Class.BodyGyro.MaxTorque`](BodyGyro.md) which
should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics

### BodyGyro.P

Determines how aggressive of a torque is applied in reaching the goal
orientation.

This property determines how much power is used while applying torque in
order to reach the goal [`CFrame`](BodyGyro.md). The higher this
value, the more power will be used and the faster it will be used.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Goals
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
