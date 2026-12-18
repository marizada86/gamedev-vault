---
title: "AirController"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AirController.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AirController.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AirController
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 05f6807e6928df29255c0e1bf52ddde9872f4e13a172e5cb6378eda61c3d116a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AirController

A physics character controller that governs movement while a character is
airborne.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ControllerBase

## Description

An [`Class.AirController`](AirController.md) is a [`Class.ControllerBase`](ControllerBase.md) that a
[`Class.ControllerManager`](ControllerManager.md) uses to drive a character's physics-based movement
while it is airborne, such as while jumping or falling. While it is the
manager's [`ActiveController`](ControllerManager.md), it
keeps the character balanced upright, turns it toward the
[`Class.ControllerManager.FacingDirection`](ControllerManager.md), and moves it horizontally toward
the [`Class.ControllerManager.MovingDirection`](ControllerManager.md). Uprighting is tuned with
[`BalanceMaxTorque`](AirController.md) and
[`BalanceSpeed`](AirController.md), turning with
[`TurnMaxTorque`](AirController.md) and
[`TurnSpeedFactor`](AirController.md), and horizontal movement
with [`MoveMaxForce`](AirController.md). An [`Class.AirController`](AirController.md)
only functions when parented to a [`Class.ControllerManager`](ControllerManager.md).

## Properties

### AirController.BalanceMaxTorque

The maximum torque the character can use to remain balanced upright.

The maximum torque the character can use to remain balanced upright. When
misaligned, this amount of torque is applied to reach the
[`BalanceSpeed`](AirController.md) and realign the character.
A higher torque means more force is required to cause the character to
tilt. A lower torque means it's easer for the character to flip in the
air. This property is hidden and has no effect when
[`Class.ControllerBase.BalanceRigidityEnabled`](ControllerBase.md) is true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Balance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### AirController.BalanceSpeed

The maximum angular speed used to align the character upright.

The maximum angular speed used to align the character upright. A lower
value means it takes longer for the character to recover to the upright
position when misaligned. A higher value results in a quicker recovery.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Balance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### AirController.MaintainAngularMomentum

Determines whether angular momentum is preserved when input has stopped.

Determines whether angular momentum is preserved when input has stopped.
If false, the character will apply
[`TurningMaxTorque`](AirController.md) to bring the
angular velocity toward 0 when there is no input.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Turn
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### AirController.MaintainLinearMomentum

Determines whether linear momentum is preserved when input has stopped.

Determines whether linear momentum is preserved when input has stopped. If
false, the character will apply
[`MoveMaxForce`](AirController.md) to bring the linear
velocity towards 0 when there is no input.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Movement
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### AirController.MoveMaxForce

The maximum force that can be applied on the
[`Class.ControllerManager.RootPart`](ControllerManager.md) for moving in the
[`Class.ControllerManager.MovingDirection`](ControllerManager.md).

The maximum force that can be applied on the
[`Class.ControllerManager.RootPart`](ControllerManager.md) for moving in the
[`Class.ControllerManager.MovingDirection`](ControllerManager.md). This affects how quickly
different target linear velocities are reached and how quick the linear
acceleration is if
[`MaintainLinearMomentum`](AirController.md) is
off.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Movement
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### AirController.TurnMaxTorque

The maximum torque that can be applied on the
[`Class.ControllerManager.RootPart`](ControllerManager.md) for turning towards the
[`Class.ControllerManager.FacingDirection`](ControllerManager.md).

The maximum torque that can be applied on the
[`Class.ControllerManager.RootPart`](ControllerManager.md) for turning towards the
[`Class.ControllerManager.FacingDirection`](ControllerManager.md). This effects how quickly
different target angular velocities are reached and how quick angular
deceleration is if
[`MaintainAngularMomentum`](AirController.md) is
off.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Turn
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### AirController.TurnSpeedFactor

The value multiplied by the [`Class.ControllerManager.BaseTurnSpeed`](ControllerManager.md).

The value multiplied by the [`Class.ControllerManager.BaseTurnSpeed`](ControllerManager.md) to
determine the final target angular velocity while this controller is
active. The angular velocity is applied when turning towards the
[`Class.ControllerManager.FacingDirection`](ControllerManager.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Turn
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true
