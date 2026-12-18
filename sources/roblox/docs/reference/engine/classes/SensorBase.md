---
title: "SensorBase"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SensorBase.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SensorBase.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SensorBase
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9d48bd8aaed40013f0e8343ad67ef2945efddafe23fd16df089e5a87da83460d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SensorBase

An abstract class for various sensor instance types.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** AtmosphereSensor, BuoyancySensor, ControllerSensor, FluidForceSensor

## Description

A [`Class.SensorBase`](SensorBase.md) is an instance that, when parented to a [`Class.BasePart`](BasePart.md),
outputs additional data about the world around that part. Often, other systems
will consume the sensor's output data.

## Properties

### SensorBase.UpdateType

Determines how the sensor will update its output data.

Determines how the sensor will update its output data.

With [`Enum.SensorUpdateType.OnRead`](../enums/SensorUpdateType.md), internal sensor logic is run so that
the output properties are always up to date. In this mode, the sensor will
only run if you read the properties and they are currently outdated.

With [`Enum.SensorUpdateType.Manual`](../enums/SensorUpdateType.md), the output properties will never
change. Instead, you can write your own scripts to set the output
properties as you like.

- **Type:** `SensorUpdateType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Settings
- **serialization:** `{"can_load":true,"can_save":true}`
- **simulationAccess:** true

## Methods

### SensorBase:Sense

Recomputes the sensor's output properties immediately.

Recomputes the sensor's output properties immediately.

This method is deprecated and should not be used in new work. When
[`UpdateType`](SensorBase.md) is [`Enum.SensorUpdateType.OnRead`](../enums/SensorUpdateType.md)
(the default), the sensor recalculates its output properties automatically
the next time you read them, so calling this method is unnecessary. When
[`UpdateType`](SensorBase.md) is
[`Enum.SensorUpdateType.Manual`](../enums/SensorUpdateType.md), the outputs are never recomputed
automatically; set the output properties yourself rather than calling this
method.

- **Tags:** Deprecated
- **Deprecated:** This method should not be used in new work.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

## Events

### SensorBase.OnSensorOutputChanged

Fires when one of the sensor's output properties changes value.

Fires when one of the sensor's output properties changes value. The event
carries no arguments; read the relevant output property to get its new
value.

A sensor only recomputes its outputs while
[`UpdateType`](SensorBase.md) is [`Enum.SensorUpdateType.OnRead`](../enums/SensorUpdateType.md)
(the default), so with the default update type this event fires as the
outputs are recalculated on read. When
[`UpdateType`](SensorBase.md) is
[`Enum.SensorUpdateType.Manual`](../enums/SensorUpdateType.md), the outputs — and therefore this event —
change only when you set the output properties yourself.

- **security:** None
