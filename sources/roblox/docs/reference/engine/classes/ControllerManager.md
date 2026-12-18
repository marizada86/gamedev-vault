---
title: "ControllerManager"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ControllerManager.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ControllerManager.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ControllerManager
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a06745f9a5852442463bbeaefa44e84694c332b7c2b7b3d108553b62e184d199
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ControllerManager

Manages simulated motion control for its assigned
[`Class.ControllerManager.RootPart`](ControllerManager.md) .

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

The [`Class.ControllerManager`](ControllerManager.md) instance manages simulated motion control for
its assigned [`Class.ControllerManager.RootPart`](ControllerManager.md). It can be used to build a
physics-based character controller.

## Properties

### ControllerManager.ActiveController

The [`Class.ControllerBase`](ControllerBase.md) that is set to be activated on the character.

The [`Class.ControllerBase`](ControllerBase.md) that is set to be activated on the character.
It does not guarantee that the specified [`Class.ControllerBase`](ControllerBase.md) is, in
fact, active. If the [`Class.ControllerBase`](ControllerBase.md) cannot be activated for
whatever reason, such as being outside of the character's
[`Class.WorldRoot`](WorldRoot.md) or no [`Class.Part`](Part.md) being found to use as the floor for a
[`Class.GroundController`](GroundController.md), it will remain set and the
[`Class.ControllerManager`](ControllerManager.md) will attempt to activate it in the next frame.
This property can be set to `nil` to disable the physics controller.

- **Type:** `ControllerBase`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### ControllerManager.BaseMoveSpeed

The base linear movement speed used by all controllers.

The base linear movement speed used by all controllers. Controllers
individually customize speed by setting the
[`Class.ControllerBase.MoveSpeedFactor`](ControllerBase.md) property.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### ControllerManager.BaseTurnSpeed

The base angular turning speed used by all controllers.

The base angular turning speed used by all controllers to align the
character to face the desired direction.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### ControllerManager.ClimbSensor

A reference to the sensor data used while a [`Class.ClimbController`](ClimbController.md) is
active.

A reference to the sensor data used while a [`Class.ClimbController`](ClimbController.md) is
active. A [`Class.ClimbController`](ClimbController.md) will use the
[`Class.ControllerPartSensor.HitPart`](ControllerPartSensor.md),
[`Class.ControllerPartSensor.HitFrame`](ControllerPartSensor.md), and
[`Class.ControllerPartSensor.HitNormal`](ControllerPartSensor.md) for climb movement computations.
Typically a [`Class.ControllerPartSensor`](ControllerPartSensor.md) set to [`Enum.SensorMode.Ladder`](../enums/SensorMode.md)
is used here. Otherwise, you can override the sensor's outputs to direct
what sensor data you want the [`Class.ClimbController`](ClimbController.md) to use.

- **Type:** `ControllerSensor`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### ControllerManager.FacingDirection

The unit vector describing the desired direction to face.

The unit vector describing the desired direction to face. Aligns the
[`LookVector`](../datatypes/CFrame.md) of the
[`Class.ControllerManager.RootPart`](ControllerManager.md) to this. Any [`Datatype.Vector3`](../datatypes/Vector3.md)
assigned will be automatically unitized.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Input
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### ControllerManager.GroundSensor

A reference to the sensor data used while a [`Class.GroundController`](GroundController.md) is
active.

A reference to the sensor data used while a [`Class.GroundController`](GroundController.md) is
active. A [`Class.GroundController`](GroundController.md) will use the
[`Class.ControllerPartSensor.HitPart`](ControllerPartSensor.md),
[`Class.ControllerPartSensor.HitFrame`](ControllerPartSensor.md), and
[`Class.ControllerPartSensor.HitNormal`](ControllerPartSensor.md) for ground movement computations.
Typically a [`Class.ControllerPartSensor`](ControllerPartSensor.md) set to [`Enum.SensorMode.Floor`](../enums/SensorMode.md) is
used here. Otherwise, you can override the sensor's outputs to direct what
sensor data you want the [`Class.GroundController`](GroundController.md) to use.

- **Type:** `ControllerSensor`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### ControllerManager.MovingDirection

The vector describing the desired direction to move in.

The vector describing the desired direction to move in, with a magnitude
between 0 and 1. This is multiplied by
[`BaseMoveSpeed`](ControllerManager.md) to determine a final
target move velocity. The [`RootPart`](ControllerManager.md) will
attempt to move in this direction based on the rules defined by the
[`ActiveController`](ControllerManager.md).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Input
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### ControllerManager.RootPart

The [`Class.BasePart`](BasePart.md) where the controller's forces and torques are
applied.

The [`Class.BasePart`](BasePart.md) where the controller's forces and torques are
applied. With a typical [`Class.Humanoid`](Humanoid.md)-based character, the
[`Class.Humanoid.RootPart`](Humanoid.md) is assigned as the
[`Class.ControllerManager.RootPart`](ControllerManager.md).

- **Type:** `BasePart`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true

### ControllerManager.UpDirection

The unit vector describing the up direction for the character.

The unit vector describing the up direction for the character, which
defaults to `(0, 1, 0)` (world up). Controllers under this
[`Class.ControllerManager`](ControllerManager.md) use it to keep the
[`RootPart`](ControllerManager.md) upright and to orient
direction-dependent forces. For example, a [`Class.GroundController`](GroundController.md)
applies levitation and balancing forces along this direction, while an
[`Class.AirController`](AirController.md) and [`Class.SwimController`](SwimController.md) align the character to
it. Any [`Datatype.Vector3`](../datatypes/Vector3.md) assigned is automatically unitized; a zero,
`NaN`, or infinite value is ignored.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Input
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** AvatarBehavior
- **simulationAccess:** true
