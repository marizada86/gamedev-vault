---
title: "VelocityMotor"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VelocityMotor.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VelocityMotor.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VelocityMotor
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d72c3f992c57f775ae352a304664a25b937389aaf59ea2ad35e79e48e71b0782
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VelocityMotor

A [`Class.Motor`](Motor.md)-like [`Class.JointInstance`](JointInstance.md) that forms its connection using a
[`Class.MotorFeature`](MotorFeature.md) and a [`Class.Hole`](Hole.md).

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** JointInstance

## Description

The VelocityMotor is a special type of joint that works similarly to a
[`Class.Motor`](Motor.md), but it uses a [`Class.MotorFeature`](MotorFeature.md) and a [`Class.Hole`](Hole.md) to create
the connection. In order for this object to work correctly:

- The VelocityMotor must be parented inside of a [`Class.MotorFeature`](MotorFeature.md)
- The [`Class.MotorFeature`](MotorFeature.md) needs to be parented inside of a [`Class.BasePart`](BasePart.md)
- A [`Class.Hole`](Hole.md) needs to be parented inside of another [`Class.BasePart`](BasePart.md)
- The VelocityMotor's [`Class.VelocityMotor.Hole`](VelocityMotor.md) property should be assigned
  to the hole you parented inside of the other part.

## Properties

### VelocityMotor.CurrentAngle

Displays the angle that the motor is at in radians.

Displays the angle that the motor is at in radians.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### VelocityMotor.DesiredAngle

The desired angle to be reached. The motor will attempt to reach this
angle.

The desired angle to be reached. The motor will attempt to reach this
angle.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### VelocityMotor.Hole

The [`Class.Hole`](Hole.md) linked to this VelocityMotor.

The [`Class.Hole`](Hole.md) linked to this VelocityMotor.

- **Type:** `Hole`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics

### VelocityMotor.MaxVelocity

The maximum amount of velocity able to be reached.

The maximum amount of velocity able to be reached.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
