---
title: "AudioDistortion"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioDistortion.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioDistortion.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioDistortion
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 13413ce2a5be54aad5889e1da21602c1ef71304cc8bbbf08ed2a30d84fdaf7df
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioDistortion

Distorts audio streams, making them sound fuzzier, grittier, and louder.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

[`Class.AudioDistortion`](AudioDistortion.md) distorts audio streams, making them sound fuzzier,
grittier, and louder. It provides one **Input** pin and one **Output** pin
which can be connected to/from by [`Wires`](Wire.md).

## Properties

### AudioDistortion.Bypass

Whether audio streams are passed-through unaffected by this effect.

If `true`, audio streams are passed-through unaffected by this effect.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioDistortion.Level

Controls how distorted the input stream will become.

Controls how distorted the input stream will become. Ranges from 0 to 1.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioDistortion:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioDistortion`](AudioDistortion.md) has one "Input" pin and one "Output" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioDistortion:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioDistortion`](AudioDistortion.md), this is `Input` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioDistortion:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioDistortion`](AudioDistortion.md), this is `Output` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

## Events

### AudioDistortion.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioDistortion`](AudioDistortion.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioDistortion`](AudioDistortion.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioDistortion`](AudioDistortion.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioDistortion`](AudioDistortion.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
