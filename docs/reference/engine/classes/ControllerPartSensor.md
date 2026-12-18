---
title: "ControllerPartSensor"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ControllerPartSensor.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ControllerPartSensor.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ControllerPartSensor
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1a5ed7589a4a60b3b0842dbbf49ebf3ef3ef69f389500dd50de7f5a203e02743
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ControllerPartSensor

A [`Class.SensorBase`](SensorBase.md) that outputs data about another [`Class.BasePart`](BasePart.md) based on
[`Class.Humanoid`](Humanoid.md) floor and ladder detection logic.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** ControllerSensor

## Description

A [`Class.SensorBase`](SensorBase.md) that outputs data about another [`Class.BasePart`](BasePart.md) based on
[`Class.Humanoid`](Humanoid.md) floor and ladder detection logic. It is primarily used for
sending data to a character controller. Using a [`Class.ControllerPartSensor`](ControllerPartSensor.md)
allows you to detect [`BaseParts`](BasePart.md) in the same manner as the
[`Class.Humanoid`](Humanoid.md) uses for detecting floors and ladders.

## Properties

### ControllerPartSensor.HitFrame

The position in world space where the sensor hit the
[`Class.ControllerPartSensor.SensedPart`](ControllerPartSensor.md).

The position in world space where the sensor hit the
[`Class.ControllerPartSensor.SensedPart`](ControllerPartSensor.md).

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### ControllerPartSensor.HitNormal

The surface normal at the position where the sensor hit the
[`Class.ControllerPartSensor.SensedPart`](ControllerPartSensor.md).

The surface normal at the position where the sensor hit the SensedPart.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### ControllerPartSensor.LadderSearchHeight

The upper bound, in studs, of the vertical region the sensor searches for
a ladder when [`Class.ControllerPartSensor.SensorMode`](ControllerPartSensor.md) is set to a ladder
mode.

Top of the vertical extent the sensor scans for a climbable ladder, in
studs relative to the sensor's parent [`Class.BasePart`](BasePart.md). Together with
[`Class.ControllerPartSensor.LadderSearchOffset`](ControllerPartSensor.md), it defines the height
range: the region extends upward to `LadderSearchHeight` minus
`LadderSearchOffset`.

Defaults to `6`; clamped to non-negative values.

Only affects sensing when [`Class.ControllerPartSensor.SensorMode`](ControllerPartSensor.md) is a
ladder mode such as [`Enum.SensorMode.Ladder`](../enums/SensorMode.md). Because `SensorMode`
defaults to [`Enum.SensorMode.Floor`](../enums/SensorMode.md), this has no effect until `SensorMode`
is changed.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Input
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### ControllerPartSensor.LadderSearchOffset

The downward offset, in studs, that positions the vertical region the
sensor searches for a ladder when [`Class.ControllerPartSensor.SensorMode`](ControllerPartSensor.md)
is set to a ladder mode.

Downward offset, in studs relative to the parent [`Class.BasePart`](BasePart.md), that
positions the vertical extent scanned for a climbable ladder. Behaves like
a hip-height offset: increasing it lowers both the bottom and top of the
searched region, and scales the rung-spacing tolerance used to decide
whether a surface is climbable.

Defaults to `5`; clamped to non-negative values.

Only affects sensing when [`Class.ControllerPartSensor.SensorMode`](ControllerPartSensor.md) is a
ladder mode such as [`Enum.SensorMode.Ladder`](../enums/SensorMode.md). Because `SensorMode`
defaults to [`Enum.SensorMode.Floor`](../enums/SensorMode.md), this has no effect until `SensorMode`
is changed.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Input
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### ControllerPartSensor.SearchDistance

The distance from the sensor's parent [`Class.BasePart`](BasePart.md) to use when sensing
other parts.

The distance from the sensor's parent [`Class.BasePart`](BasePart.md) to use when sensing
other parts.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Input
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### ControllerPartSensor.SensedMaterial

The surface [`Enum.Material`](../enums/Material.md) of the [`Class.ControllerPartSensor.SensedPart`](ControllerPartSensor.md)
that the sensor is currently detecting.

Surface [`Enum.Material`](../enums/Material.md) of the part the sensor currently detects, matching
the material [`Class.Humanoid`](Humanoid.md) floor and ladder detection report for the
same contact. Updated as an output alongside
[`Class.ControllerPartSensor.SensedPart`](ControllerPartSensor.md),
[`Class.ControllerPartSensor.HitFrame`](ControllerPartSensor.md), and
[`Class.ControllerPartSensor.HitNormal`](ControllerPartSensor.md) each time the sensor senses.

Defaults to [`Enum.Material.Air`](../enums/Material.md).

- **Type:** `Material`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### ControllerPartSensor.SensedPart

A reference to the [`Class.BasePart`](BasePart.md) hit by the sensor.

A reference to the [`Class.BasePart`](BasePart.md) hit by the sensor.

- **Type:** `BasePart`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### ControllerPartSensor.SensorMode

Determines what behavior this [`Class.SensorBase`](SensorBase.md) uses when sensing other
parts.

Determines what behavior this [`Class.SensorBase`](SensorBase.md) uses when sensing other
parts.

A setting of [`Enum.SensorMode.Ladder`](../enums/SensorMode.md) performs the same ladder detection
logic used by a [`Class.Humanoid`](Humanoid.md) to populate sensor output. It currently
always senses along the forward vector of its parent [`Class.BasePart`](BasePart.md).

A setting of [`Enum.SensorMode.Floor`](../enums/SensorMode.md) performs the same floor detection
logic used by a [`Class.Humanoid`](Humanoid.md) to populate sensor output. It currently
always senses along the negative up vector of the world.

- **Type:** `SensorMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Input
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true
