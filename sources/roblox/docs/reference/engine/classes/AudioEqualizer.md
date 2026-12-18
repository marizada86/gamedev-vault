---
title: "AudioEqualizer"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioEqualizer.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioEqualizer.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioEqualizer
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 56423c4c061726ef9dcc9e11a8c6d244db000ab72b02dc64b1c0d0d709b8d584
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioEqualizer

Adjusts the frequency content of audio streams.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** audio-wiring---listener-equalization

## Description

[`Class.AudioEqualizer`](AudioEqualizer.md) adjusts the frequency content of audio streams. It
provides one **Input** pin and one **Output** pin which can be connected
to/from by [`Wires`](Wire.md). [`Class.AudioEqualizer`](AudioEqualizer.md) has 3 frequency bands
whose gain values can be controlled, and the crossover points between bands
can be moved.

## Properties

### AudioEqualizer.Bypass

Whether audio streams are passed-through unaffected by this effect.

If `true`, audio streams are passed-through unaffected by this effect.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEqualizer.HighGain

Gain value to be applied to the frequency content of the highest band in
the equalizer.

Gain value, in decibels, to be applied to the frequency content of the
highest band in the equalizer. Ranges from -80 to 10.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEqualizer.LowGain

Gain value to be applied to the frequency content of the lowest band in
the equalizer.

Gain value, in decibels, to be applied to the frequency content of the
lowest band in the equalizer. Ranges from -80 to 10.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEqualizer.MidGain

Gain value to be applied to the frequency content of the middle band in
the equalizer.

Gain value, in decibels, to be applied to the frequency content of the
middle band in the equalizer. Ranges from -80 to 10.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEqualizer.MidRange

The frequency range of the band influenced by
[`MidGain`](AudioEqualizer.md).

The frequency range in hertz of the band influenced by
[`MidGain`](AudioEqualizer.md). The lower value of the range
determines the crossover frequency between the low and mid bands. The
higher value of the range determines the crossover frequency between the
mid and high bands. Both crossover frequencies range from 200 to 20,000.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioEqualizer:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioEqualizer`](AudioEqualizer.md) has one "Input" pin and one "Output" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioEqualizer:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioEqualizer`](AudioEqualizer.md), this is `Input` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioEqualizer:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioEqualizer`](AudioEqualizer.md), this is `Output` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

## Events

### AudioEqualizer.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioEqualizer`](AudioEqualizer.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioEqualizer`](AudioEqualizer.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioEqualizer`](AudioEqualizer.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioEqualizer`](AudioEqualizer.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
