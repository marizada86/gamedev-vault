---
title: "Motor"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Motor.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Motor.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Motor
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3a7b70400bfe4d6e8da61f82a368d1dd20b7b06a562584380748f3762838ca01
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Motor

Makes a movable [`Class.JointInstance`](JointInstance.md) between two parts.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** JointInstance
- **Descendants:** Motor6D

## Description

An object used to make movable [`Class.JointInstance`](JointInstance.md) between two Parts.

## Properties

### Motor.CurrentAngle

Displays the current rotation of the motor in radians.

Displays the current rotation of the motor in radians.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Physics

### Motor.DesiredAngle

The desired angle to turn the motor to in radians.

The desired angle to turn the motor to in radians. The motor will attempt
to reach this angle (provided [`Class.Motor.MaxVelocity`](Motor.md) is greater than 0.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### Motor.MaxVelocity

The maximum velocity the motor can use to reach [`Class.Motor.DesiredAngle`](Motor.md)
measured in radians per physics frame (1/60th of a second).

The maximum velocity the motor can use to reach [`Class.Motor.DesiredAngle`](Motor.md)
measured in radians per physics frame (1/60th of a second).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

## Methods

### Motor:SetDesiredAngle

Sets [`Class.Motor.DesiredAngle`](Motor.md) of the motor.

Sets [`Class.Motor.DesiredAngle`](Motor.md) of the motor.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `value` (`float`) — The target angle, in radians, to set as the motor's [`Class.Motor.DesiredAngle`](Motor.md).

**Returns**

- `()`
