---
title: "SensorUpdateType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SensorUpdateType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SensorUpdateType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SensorUpdateType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 608ea62553c7c19a7c57e2834f788211be350c2fbd580c04cadc186a68bd101d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SensorUpdateType

Controls when a sensor recalculates its output properties.

- **Kind:** enum

## Description

Controls when a sensor recalculates its output properties. Assign this enum to
the `UpdateType` property on any [`Class.SensorBase`](../classes/SensorBase.md)‑derived instance
([`Class.ControllerSensor`](../classes/ControllerSensor.md), [`Class.FluidForceSensor`](../classes/FluidForceSensor.md), [`Class.AtmosphereSensor`](../classes/AtmosphereSensor.md))
to choose between automatic lazy evaluation and fully manual control.

## Items

- **OnRead** (value 0) — The sensor lazily recalculates its output the next time an output property is read and the output is marked dirty.
- **Manual** (value 1) — The sensor never automatically recalculates its output; scripts are responsible for driving output updates.
