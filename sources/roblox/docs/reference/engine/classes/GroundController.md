---
title: "GroundController"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GroundController.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GroundController.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GroundController
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 826414fd66c305d6d0b98466d514f9ae14f5cfb887cb52780207ac643f82a27c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GroundController

The [`Class.ControllerBase`](ControllerBase.md) that moves a [`Class.ControllerManager`](ControllerManager.md) character
while it is walking or standing on the ground.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ControllerBase

## Description

[`Class.GroundController`](GroundController.md) is the [`Class.ControllerBase`](ControllerBase.md) that a
[`Class.ControllerManager`](ControllerManager.md) activates when its character is moving along or
standing on the ground. It keeps the [`Class.ControllerManager.RootPart`](ControllerManager.md)
hovering at [`Class.GroundController.GroundOffset`](GroundController.md) above the detected floor,
drives locomotion toward the manager's target velocity (ramped by
[`Class.GroundController.AccelerationTime`](GroundController.md) and
[`Class.GroundController.DecelerationTime`](GroundController.md)), keeps the root part upright, and
turns it toward the [`Class.ControllerManager.FacingDirection`](ControllerManager.md). Ground friction
comes from the floor material and this controller's
[`Class.GroundController.Friction`](GroundController.md) and [`Class.GroundController.FrictionWeight`](GroundController.md).
Parent one to a [`Class.ControllerManager`](ControllerManager.md) to supply on-ground movement; the
manager selects it through [`Class.ControllerManager.ActiveController`](ControllerManager.md) and
activates one controller at a time.

## Properties

### GroundController.AccelerationTime

Estimated time taken to reach the desired speed.

Estimated time (in seconds) taken to reach the desired speed after walking
input begins. The character will accelerate linearly at the computed rate,
impacted by friction, so a given time may be less accurate with lower
friction.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Movement
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### GroundController.BalanceMaxTorque

The maximum torque used to keep the [`Class.ControllerManager.RootPart`](ControllerManager.md)
aligned upright.

The maximum torque used to keep the [`Class.ControllerManager.RootPart`](ControllerManager.md)
aligned upright. When misaligned, this amount of torque is applied to
reach the [`BalanceSpeed`](GroundController.md) and realign
the root part. A higher torque means more force is required to cause the
root part to tilt. A lower torque means it's easer for the root part to
get knocked over when running into things. This property is hidden and has
no effect when [`Class.ControllerBase.BalanceRigidityEnabled`](ControllerBase.md) is true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Balance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### GroundController.BalanceSpeed

The maximum angular speed used to align the
[`Class.ControllerManager.RootPart`](ControllerManager.md) upright.

The maximum angular speed used to align the
[`Class.ControllerManager.RootPart`](ControllerManager.md) upright. A lower value means it takes
longer for the root part to recover to the upright position when
misaligned. A higher value results in a quicker recovery.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Balance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### GroundController.DecelerationTime

Estimated time taken to reach a complete stop from full speed.

Estimated time (in seconds) taken to reach a complete stop from full speed
after walking input ends. The character will decelerate linearly at the
computed rate, impacted by friction, so a given time may be less accurate
with lower friction.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Movement
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### GroundController.Friction

The coefficient of friction of the character on the ground.

The coefficient of friction for the character at the point between it and
the ground. Determines how much force is available for locomotion or to
keep the character stationary on slopes.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Movement
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### GroundController.FrictionWeight

Amount the character's friction is weighed against the ground friction.

Amount the character's friction is weighed against the ground friction,
equal in behavior to the
[`FrictionWeight`](../datatypes/PhysicalProperties.md) data type of
[`Class.BasePart.CustomPhysicalProperties`](BasePart.md). Higher values mean more of a
part's [`Friction`](../datatypes/PhysicalProperties.md) will be used.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Movement
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### GroundController.GroundOffset

The target distance above the ground to keep the
[`Class.ControllerManager.RootPart`](ControllerManager.md) at.

The target distance above the
[`Class.ControllerManager.GroundSensor.HitPosition`](ControllerManager.md) to keep the
[`Class.ControllerManager.RootPart`](ControllerManager.md) at. If the root part is below this
offset from the ground, a force is applied to raise up to this height. If
it's above, nothing happens.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Movement
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### GroundController.TurnSpeedFactor

The value multiplied by the [`Class.ControllerManager.BaseTurnSpeed`](ControllerManager.md).

The value multiplied by the [`Class.ControllerManager.BaseTurnSpeed`](ControllerManager.md) to
determine the final target angular velocity while this controller is
active. The angular velocity is applied when turning towards the
[`Class.ControllerManager.FacingDirection.`](ControllerManager.md)

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Movement
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true
