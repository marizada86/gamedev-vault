---
title: "AtmosphereSensor"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AtmosphereSensor.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AtmosphereSensor.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AtmosphereSensor
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 39bcfc017fd0df0c937f2c264bf74ba96ec9953731d700af93e9861bd258ab36
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AtmosphereSensor

A [`Class.SensorBase`](SensorBase.md) that outputs data about the
[`AirDensity`](AtmosphereSensor.md) and
[`RelativeWindVelocity`](AtmosphereSensor.md) at the
sensor's position.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SensorBase

## Description

A [`Class.SensorBase`](SensorBase.md) that outputs data about the
[`AirDensity`](AtmosphereSensor.md) and
[`RelativeWindVelocity`](AtmosphereSensor.md) at the
sensor's position.

## Properties

### AtmosphereSensor.AirDensity

Measures the density of the air where the sensor is positioned.

Measures the density of the air where the sensor is positioned.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### AtmosphereSensor.RelativeWindVelocity

Reports the wind velocity relative to the sensor.

Reports the wind velocity relative to the sensor.

- **Type:** `Vector3`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true
