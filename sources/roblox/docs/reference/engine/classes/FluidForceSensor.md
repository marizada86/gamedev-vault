---
title: "FluidForceSensor"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/FluidForceSensor.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/FluidForceSensor.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/FluidForceSensor
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a96ddd45abd203722305995569254c928569737d3affc13a8e457a1433e4a8cd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FluidForceSensor

A [`Class.SensorBase`](SensorBase.md) that outputs [`Force`](FluidForceSensor.md),
[`Torque`](FluidForceSensor.md) and
[`CenterOfPressure`](FluidForceSensor.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** SensorBase

## Description

`FluidForceSensor` is a [`Class.SensorBase`](SensorBase.md) which outputs the results of fluid
force simulation from the last physics frame for the part it is attached to.
The sensor outputs the [`Force`](FluidForceSensor.md),
[`Torque`](FluidForceSensor.md) and
[`CenterOfPressure`](FluidForceSensor.md) which were computed
by the fluid force simulation on the last physics frame.

## Properties

### FluidForceSensor.CenterOfPressure

Assembly center of pressure offset from its center of mass in world
coordinates.

Assembly center of pressure offset from its center of mass in world
coordinates.

- **Type:** `Vector3`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### FluidForceSensor.Force

Assembly fluid force in world coordinates.

Assembly fluid force in world coordinates.

- **Type:** `Vector3`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

### FluidForceSensor.Torque

Assembly fluid torque in world coordinates.

Assembly fluid torque in world coordinates.

- **Type:** `Vector3`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Output
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic
- **simulationAccess:** true

## Methods

### FluidForceSensor:EvaluateAsync

Asynchronously computes force, torque, and center of pressure for the
parent part of a sensor given provided inputs.

Asynchronously computes force, torque, and center of pressure for the
parent part of a sensor given provided inputs.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic
- **simulationAccess:** true

**Parameters**

- `linearVelocity` (`Vector3`) — Linear velocity in world coordinates.
- `angularVelocity` (`Vector3`) — Angular velocity in world coordinates.
- `cframe` (`CFrame`) — [`Datatype.CFrame`](../datatypes/CFrame.md) to be used for evaluation.

**Returns**

- `Tuple` — Tuple of [`Force`](FluidForceSensor.md), [`Torque`](FluidForceSensor.md) and [`CenterOfPressure`](FluidForceSensor.md) calculated given the input parameters.
