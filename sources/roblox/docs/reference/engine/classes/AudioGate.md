---
title: "AudioGate"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioGate.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioGate.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioGate
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 68fd9794a9290874adf528072ce7ea302488586a921084b5242059d6855a5bc9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioGate

Mutes audio streams that fall below a certain volume threshold.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

[`Class.AudioGate`](AudioGate.md) behaves like a noise gate, muting audio streams when their
volume drops below a specified [`Threshold`](AudioGate.md). It is
useful for removing background noise from microphone input or cleaning up
audio tracks. It provides one **Input** pin and one **Output** pin which can
be connected to/from by [`Wires`](Wire.md).

## Properties

### AudioGate.Attack

Controls how long it takes for the gate to open when the signal level
rises above the [`Threshold`](AudioGate.md).

The duration, in seconds, over which the gate will unmute the audio stream
when the signal level rises above the
[`Threshold`](AudioGate.md). Ranges from 0.001 to 5.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioGate.Bypass

Whether audio streams are passed-through unaffected by this effect.

If `true`, audio streams are passed-through unaffected by this effect.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioGate.Release

Controls how long it takes for the gate to close when the signal level
drops below the [`Threshold`](AudioGate.md).

The duration, in seconds, over which the gate will mute the audio stream
when the signal level drops below the
[`Threshold`](AudioGate.md). Ranges from 0.001 to 5.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioGate.Threshold

The gain value(s) around which the gate opens and closes.

The gain value(s), in decibels, at which the gate will transition from
being closed (i.e. muted) to being open (i.e. unmuted).

[`Class.AudioGate.Threshold`](AudioGate.md) is a `Class.NumberRange` with a "low" and a
"high" threshold. The gate starts out muted - when the input stream's
volume rises above the "high" threshold, the gate will unmute the audio
stream over the course of [`Attack`](AudioGate.md) seconds. If the
input stream's volume then dips below the "low" threshold, the gate will
mute the audio stream over the course of [`Release`](AudioGate.md)
seconds. The two "low" and "high" thresholds create a hysteresis region to
prevent the gate from opening and closing very rapidly.

Ranges from -80 to 30, and defaults to -36 (low) and -24 (high).

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioGate:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioGate`](AudioGate.md) has one "Input" pin and one "Output" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioGate:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioGate`](AudioGate.md), this is `Input` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioGate:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioGate`](AudioGate.md), this is `Output` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

## Events

### AudioGate.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioGate`](AudioGate.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioGate`](AudioGate.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioGate`](AudioGate.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioGate`](AudioGate.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
