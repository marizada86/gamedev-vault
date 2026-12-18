---
title: "SwimController"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SwimController.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SwimController.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SwimController
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2b5556628990abb5e71b82f45b825d97dd6c7ce9d0c75329cbcae53598c17199
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SwimController

The [`Class.ControllerBase`](ControllerBase.md) that moves a [`Class.ControllerManager`](ControllerManager.md) character
while it is swimming.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ControllerBase

## Description

[`Class.SwimController`](SwimController.md) is the [`Class.ControllerBase`](ControllerBase.md) that a
[`Class.ControllerManager`](ControllerManager.md) activates to move a physics-based character while it
is swimming. When it is the manager's
[`Class.ControllerManager.ActiveController`](ControllerManager.md), it drives the
[`Class.ControllerManager.RootPart`](ControllerManager.md) toward the manager's target velocity
(scaled by [`Class.ControllerBase.MoveSpeedFactor`](ControllerBase.md)), pitches the character to
face the [`Class.ControllerManager.FacingDirection`](ControllerManager.md), and rolls it to keep it
oriented in the water. Pitch rotation is tuned with
[`Class.SwimController.PitchMaxTorque`](SwimController.md) and
[`Class.SwimController.PitchSpeedFactor`](SwimController.md), and roll with
[`Class.SwimController.RollMaxTorque`](SwimController.md) and
[`Class.SwimController.RollSpeedFactor`](SwimController.md), with the speed factors scaled by
[`Class.ControllerManager.BaseTurnSpeed`](ControllerManager.md). A [`Class.SwimController`](SwimController.md) only
functions when parented to a [`Class.ControllerManager`](ControllerManager.md).

## Properties

### SwimController.PitchMaxTorque

The maximum torque used to rotate to the desired pitch.

The maximum torque used to rotate on the local **X** axis to the desired
pitch orientation. Has no effect if [`Class.ControllerBase.RigidityEnabled`](ControllerBase.md)
is true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Balance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### SwimController.PitchSpeedFactor

Multiplied by [`Class.ControllerManager.BaseTurnSpeed`](ControllerManager.md) to determine the
maximum angular velocity for pitch.

Multiplied by [`Class.ControllerManager.BaseTurnSpeed`](ControllerManager.md) to determine the
maximum angular velocity rotating on the local **X** axis. Has no effect
if [`Class.ControllerBase.RigidityEnabled`](ControllerBase.md) is true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Balance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### SwimController.RollMaxTorque

The maximum torque applied to rotate to the desired roll.

The maximum torque applied to rotate on the local **Z** axis to the
desired roll orientation. Has no effect if
[`Class.ControllerBase.RigidityEnabled`](ControllerBase.md) is true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Balance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### SwimController.RollSpeedFactor

Multiplied by [`Class.ControllerManager.BaseTurnSpeed`](ControllerManager.md) to determine the
maximum angular velocity for roll.

Multiplied by [`Class.ControllerManager.BaseTurnSpeed`](ControllerManager.md) to determine the
maximum angular velocity rotating on the local **Z** axis. Has no effect
if [`Class.ControllerBase.RigidityEnabled`](ControllerBase.md) is true.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Balance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true
