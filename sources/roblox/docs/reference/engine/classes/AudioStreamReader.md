---
title: "AudioStreamReader"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioStreamReader.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioStreamReader.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioStreamReader
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f9f4fefb15c98898d5f2242d5a50ec112be84632817568b74adba45a398615c1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioStreamReader

Reads audio samples from a connected audio stream into Luau buffers for custom
analysis.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotBrowsable

## Description

[`Class.AudioStreamReader`](AudioStreamReader.md) reads audio samples from a connected audio stream
into Luau buffers, enabling custom analysis such as beat detection, pitch
detection, or spectral processing. It provides a single **Input** pin and does
not produce any output streams.

The reader maintains an internal ring buffer whose size is controlled by
[`WindowSize`](AudioStreamReader.md). Incoming audio accumulates in
the buffer and can be consumed with [`Read()`](AudioStreamReader.md) or
observed non-destructively with [`Peek()`](AudioStreamReader.md).

Note that [`Class.AudioStreamReader`](AudioStreamReader.md) can only be used in Roblox Studio and
cannot be used in Team Create sessions.

## Properties

### AudioStreamReader.Layout

The channel layout of the audio stream that the reader expects.

The channel layout of the audio stream that the reader expects. This
determines how many buffers must be passed to
[`Read()`](AudioStreamReader.md) and
[`Peek()`](AudioStreamReader.md). For example, a
[`Stereo`](../enums/AudioChannelLayout.md) layout requires two buffers per call.

- **Type:** `AudioChannelLayout`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioStreamReader.SampleFormat

The sample format of the audio data stored in the internal buffer.

The sample format of the audio data stored in the internal buffer. This
property is currently read-only and is always
[`Float32`](../enums/AudioSampleFormat.md).

- **Type:** `AudioSampleFormat`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Audio

### AudioStreamReader.SampleRate

The sample rate of the audio data, in Hertz.

The sample rate of the audio data, in Hertz. This property is currently
read-only and is always `48000`.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Audio

### AudioStreamReader.WindowSize

Controls the size of the internal ring buffer that accumulates audio
samples.

Controls the size of the internal ring buffer that accumulates audio
samples. Larger windows store more audio history, allowing larger reads,
but consume more memory. Smaller windows reduce latency but may overflow
sooner if reads are infrequent.

- **Type:** `AudioWindowSize`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioStreamReader:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioStreamReader`](AudioStreamReader.md) has one **Input** pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance.

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md).

### AudioStreamReader:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioStreamReader`](AudioStreamReader.md), this is `Input` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioStreamReader:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioStreamReader`](AudioStreamReader.md), there are none.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioStreamReader:Peek

Reads audio samples from the internal buffer without consuming them.

Reads audio samples from the internal buffer without consuming them.
Unlike [`Read()`](AudioStreamReader.md), peeked samples remain in the
buffer and will be returned again on subsequent calls. This is useful for
overlapping analysis windows. The number of buffers in the array must
match the number of channels specified by
[`Layout`](AudioStreamReader.md). Returns the number of frames
actually written, which may be less than the buffer length if insufficient
data is available.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Audio

**Parameters**

- `into` (`List<buffer>`) — An array of buffers, one per channel, to write samples into.

**Returns**

- `int` — The number of frames written into the buffers.

### AudioStreamReader:Read

Reads and consumes audio samples from the internal buffer.

Reads audio samples from the internal buffer and removes them, advancing
the read position. The number of buffers in the array must match the
number of channels specified by [`Layout`](AudioStreamReader.md).
Returns the number of frames actually written, which may be less than the
buffer length if insufficient data is available.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Audio

**Parameters**

- `into` (`List<buffer>`) — An array of buffers, one per channel, to write samples into.

**Returns**

- `int` — The number of frames written into the buffers.

## Events

### AudioStreamReader.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioStreamReader`](AudioStreamReader.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioStreamReader`](AudioStreamReader.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioStreamReader`](AudioStreamReader.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioStreamReader`](AudioStreamReader.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
