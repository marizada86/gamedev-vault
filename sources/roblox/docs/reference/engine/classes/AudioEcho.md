---
title: "AudioEcho"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioEcho.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioEcho.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioEcho
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f08c0b98fbf37f471a9dd2034287d592c46429efab95d22bfd72d81273e2a98b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioEcho

Overlays delayed copies of audio streams.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

[`Class.AudioEcho`](AudioEcho.md) overlays delayed copies of audio streams. It provides one
**Input** pin and one **Output** pin which can be connected to/from by
[`Wires`](Wire.md).

## Properties

### AudioEcho.Bypass

Whether audio streams are passed-through unaffected by this effect.

If `true`, audio streams are passed-through unaffected by this effect.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEcho.DelayTime

The amount of time between echoes.

The amount of time between echoes, in seconds. Ranges from 0.001 to 5.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEcho.DryLevel

Gain level determining how loud the original, unaltered audio stream will
be.

Gain level, in decibels, determining how loud the original, unaltered
audio stream will be. Ranges from -80 to 10.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEcho.Feedback

How slowly echoes fade away.

Determines how slowly echoes fade away, with a range of 0 to 1. A value of
0 means that only a single echo is heard, whereas a value of 1 means that
old echoes never fully disappear.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEcho.RampTime

The time taken to interpolate between
[`DelayTime`](AudioEcho.md) values.

The time, in seconds, the [`Class.AudioEcho`](AudioEcho.md) takes to interpolate between
different [`DelayTime`](AudioEcho.md) values, when changed. This
can be used to smooth out changes in the
[`DelayTime`](AudioEcho.md), or create a pitch bend effect when
the [`DelayTime`](AudioEcho.md) is modified at a constant rate.
Ranges from 0 to 60000.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEcho.WetLevel

Gain level determining how loud the echoed stream will be.

Gain level, in decibels, determining how loud the echoed stream will be.
Ranges from -80 to 10.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioEcho:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioEcho`](AudioEcho.md) has one "Input" pin and one "Output" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioEcho:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioEcho`](AudioEcho.md), this is `Input` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioEcho:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioEcho`](AudioEcho.md), this is `Output` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

## Events

### AudioEcho.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioEcho`](AudioEcho.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioEcho`](AudioEcho.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioEcho`](AudioEcho.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioEcho`](AudioEcho.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
