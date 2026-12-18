---
title: "AudioTremolo"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioTremolo.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioTremolo.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioTremolo
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c28a4b2dc966ae2e4cc2c8df86f9be0c848fedf7dad4e8441938f307f64f2adf
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioTremolo

Creates a trembling effect on a sound by varying the volume of the sound up
and down.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

[`Class.AudioTremolo`](AudioTremolo.md) creates a trembling effect on a sound by varying the
volume of the sound up and down. It provides one **Input** pin and one
**Output** pin which can be connected to/from by [`Wires`](Wire.md).

## Properties

### AudioTremolo.Bypass

Whether audio streams are passed-through unaffected by this effect.

If `true`, audio streams are passed-through unaffected by this effect.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioTremolo.Depth

Controls how much the volume will raise and lower.

Controls how much the volume will raise and lower, ranging between `0` and
`1` with a default of `1`. If set to `0`, the volume will not oscillate at
all.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioTremolo.Duty

Controls how long the effect will be active during one volume oscillation.

Controls how long the effect will be active during one volume oscillation
in the range of `0` (0%) to `1` (100%). Default is `0.5`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioTremolo.Frequency

Sets how often the effect will oscillate the volume.

Sets how often the effect will oscillate the volume, measured in Hz, in
the range of `0.1` to `20`. Default is `5`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioTremolo.Shape

Controls the shape of the low frequency oscillations.

Morphs the LFO (low frequency oscillation) shape in a range of `0` to `1`
where `0` is triangle and `1` is sine. Default is `0`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioTremolo.Skew

Time-skews the low frequency oscillations cycle.

Controls the time-skewing of the LFO (low frequency oscillation) cycle in
the range of `-1` to `1`. No skewing occurs at `0`, with more extremal
forwards and backwards skewing towards `+1`/`-1`. Default is `0`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioTremolo.Square

Flatness of the low frequency oscillations shape.

Determines the squareness of the oscillations in the range of `0` to `1`.
The original shape is retained when `0` and the shape flattens more as the
value increases. Default is `0`.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioTremolo:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioTremolo`](AudioTremolo.md) has one "Input" pin and one "Output" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioTremolo:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioTremolo`](AudioTremolo.md), this is `Input` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioTremolo:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioTremolo`](AudioTremolo.md), this is `Output` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

## Events

### AudioTremolo.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioTremolo`](AudioTremolo.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioTremolo`](AudioTremolo.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioTremolo`](AudioTremolo.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioTremolo`](AudioTremolo.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
