---
title: "AudioCompressor"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioCompressor.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioCompressor.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioCompressor
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 490799e2692314acfc0221241f90bf26e0956ce9969e7df18a6e2fa80e7b7413
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioCompressor

Adjusts the dynamic range of input streams.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** audio-wiring---sidechain-compression

## Description

[`Class.AudioCompressor`](AudioCompressor.md) adjusts the dynamic range of audio streams. Any
momentary bursts of loudness will be clamped down according to the
compressor's properties.

[`Class.AudioCompressor`](AudioCompressor.md) provides **Input** and **Sidechain** pins that can be
targeted by [`Class.Wire.TargetName`](Wire.md), and an **Output** pin that can be used by
[`Class.Wire.SourceName`](Wire.md).

## Properties

### AudioCompressor.Attack

Controls how quickly the compressor will clamp down on volume after it
surpasses [`Threshold`](AudioCompressor.md).

Time, in seconds, denoting how quickly the compressor will clamp down on
volume after it surpasses [`Threshold`](AudioCompressor.md).
Ranges from 0.0001 to 0.5.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioCompressor.Bypass

Whether audio streams are passed-through unaffected by this effect.

If `true`, audio streams are passed-through unaffected by this effect.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioCompressor.MakeupGain

A gain value to be applied after compression.

Gain value to be applied after compression, in decibels. After limiting
the dynamic range, the resulting stream may be very quiet and this
property can be used to compensate. Ranges from -30 to 30.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioCompressor.Ratio

Ratio of input volume to output volume, to be applied when surpassing
[`Threshold`](AudioCompressor.md).

Ratio of input volume to output volume, to be applied when surpassing
[`Threshold`](AudioCompressor.md). For example, a value of 2
will cut the amount by which the input stream exceeds the threshold in
half whenever the input stream does so. Ranges from 1 to 50.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioCompressor.Release

Controls how quickly the compressor will unclamp after the stream volume
dips back below [`Threshold`](AudioCompressor.md).

Time, in seconds, denoting how quickly the compressor will unclamp after
its stream volume dips back below
[`Threshold`](AudioCompressor.md). Ranges from 0.01 to 5.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioCompressor.Threshold

Gain value at which the compressor will start to modify the input stream.

Gain value at which the compressor will start to modify the input stream,
in decibels, with a range of -60 to 0. When the input stream's volume
surpasses [`Threshold`](AudioCompressor.md), the compressor will
take [`Attack`](AudioCompressor.md) seconds to kick in. When the
input stream's volume recedes below
[`Threshold`](AudioCompressor.md), the compressor will take
[`Release`](AudioCompressor.md) seconds to stop acting.

If any [`Wires`](Wire.md) are connected to the **Sidechain** pin of the
compressor, this threshold analyzes those streams instead of the **Input**
streams; this can be used to duck the volume of one stream in response to
another.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioCompressor:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioCompressor`](AudioCompressor.md) has one "Input" pin, one "Sidechain" pin, and
one "Output" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioCompressor:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioCompressor`](AudioCompressor.md), these are:

- `Input`
- `Sidechain`

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioCompressor:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioCompressor`](AudioCompressor.md), this is `Output` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

## Events

### AudioCompressor.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioCompressor`](AudioCompressor.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioCompressor`](AudioCompressor.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioCompressor`](AudioCompressor.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioCompressor`](AudioCompressor.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
