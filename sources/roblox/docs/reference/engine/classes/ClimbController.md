---
title: "ClimbController"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ClimbController.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ClimbController.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ClimbController
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 967e6920ab25ddab6debd8b13f67dd831f00bfb88749ce706b8012317e432176
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ClimbController

A physics character controller that moves its
[`Class.ControllerManager.RootPart`](ControllerManager.md) along a climbable surface, such as a
ladder.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ControllerBase

## Description

[`Class.ClimbController`](ClimbController.md) is a [`Class.ControllerBase`](ControllerBase.md) that produces climbing
movement for a physics-based character. When it is assigned as the
[`Class.ControllerManager.ActiveController`](ControllerManager.md) of a [`Class.ControllerManager`](ControllerManager.md), the
manager applies constraints each simulation step that move the
[`Class.ControllerManager.RootPart`](ControllerManager.md) across the climbed surface while keeping it
upright and aligned to that surface. Movement follows the surface reported by
the manager's climb sensor ([`Class.ControllerManager.ClimbSensor`](ControllerManager.md)); if the
manager has no climb sensor detecting a surface, the controller has no effect.
The direction and target speed come from the requested move velocity scaled by
[`Class.ControllerBase.MoveSpeedFactor`](ControllerBase.md), while the
[`Class.ClimbController.MoveMaxForce`](ClimbController.md), [`Class.ClimbController.BalanceSpeed`](ClimbController.md),
and [`Class.ClimbController.BalanceMaxTorque`](ClimbController.md) properties tune how forcefully
and how quickly the root part moves and re-aligns.

## Properties

### ClimbController.AccelerationTime

Currently unused; reserved for future climb acceleration ramp timing.

This property currently has **no runtime effect**. `ClimbController`
derives target speed from the requested move velocity and
[`Class.ControllerBase.MoveSpeedFactor`](ControllerBase.md) and does not read
`AccelerationTime`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Movement
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### ClimbController.BalanceMaxTorque

The maximum torque used to keep the [`Class.ControllerManager.RootPart`](ControllerManager.md)
aligned upright and aligned to the climbed surface.

The maximum torque used to keep the [`Class.ControllerManager.RootPart`](ControllerManager.md)
aligned upright and aligned to the
[`Class.ControllerManager.ClimbSensor.HitNormal`](ControllerManager.md). When misaligned, this
amount of torque is applied to reach the
[`BalanceSpeed`](ClimbController.md) and realign the root
part. A higher torque means more force is required to cause the root part
to tilt. This property is hidden and has no effect when
[`Class.ControllerBase.BalanceRigidityEnabled`](ControllerBase.md) is true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Balance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### ClimbController.BalanceSpeed

The maximum angular speed used to align the
[`Class.ControllerManager.RootPart`](ControllerManager.md) upright and with the climbed surface.

The maximum angular speed used to align the
[`Class.ControllerManager.RootPart`](ControllerManager.md) upright and aligned to the
[`Class.ControllerManager.ClimbSensor.HitNormal`](ControllerManager.md). A lower value means it
takes longer for the root part to recover to the align position when
misaligned. A higher value results in a quicker recovery.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Balance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### ClimbController.MoveMaxForce

The maximum force used by the climbing "motor" to move the
[`Class.ControllerManager.RootPart`](ControllerManager.md) or keep it stationary.

The maximum force used by the climbing "motor" to move the
[`Class.ControllerManager.RootPart`](ControllerManager.md) or keep it stationary.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Movement
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true
