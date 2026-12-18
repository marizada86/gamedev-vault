---
title: "AudioStreamWriter"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioStreamWriter.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioStreamWriter.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioStreamWriter
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d5bda5cb3fb05c03d3af4bbd0cca8a8b3a3d19383a780a994361ac45262e5b28
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioStreamWriter

Writes audio samples from Luau buffers into an audio stream for custom
synthesis.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotBrowsable

## Description

[`Class.AudioStreamWriter`](AudioStreamWriter.md) writes audio samples from Luau buffers into an audio
stream, enabling custom synthesis or effects processing. It provides a single
**Output** pin and does not accept any input streams.

The writer maintains an internal ring buffer whose size is controlled by
[`WindowSize`](AudioStreamWriter.md). Samples written with
[`Write()`](AudioStreamWriter.md) are buffered and consumed by the audio
engine at the sample rate. Use [`Space()`](AudioStreamWriter.md) to
check how many frames can be written without dropping samples.

For read-modify-write effects processing, pair an [`Class.AudioStreamReader`](AudioStreamReader.md)
with an [`Class.AudioStreamWriter`](AudioStreamWriter.md) to read incoming audio, transform it in
Luau, and write the result back into the audio graph.

Note that [`Class.AudioStreamWriter`](AudioStreamWriter.md) can only be used in Roblox Studio and
cannot be used in Team Create sessions.

## Properties

### AudioStreamWriter.Layout

The channel layout of the audio stream that the writer produces.

The channel layout of the audio stream that the writer produces. This
determines how many buffers must be passed to
[`Write()`](AudioStreamWriter.md). For example, a
[`Stereo`](../enums/AudioChannelLayout.md) layout requires two buffers per call.

- **Type:** `AudioChannelLayout`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioStreamWriter.SampleFormat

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

### AudioStreamWriter.SampleRate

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

### AudioStreamWriter.WindowSize

Controls the size of the internal ring buffer that stores audio samples
before they are consumed by the audio engine.

Controls the size of the internal ring buffer that stores audio samples
before they are consumed by the audio engine. Larger windows allow more
samples to be buffered ahead of time, reducing the chance of underruns,
but increase latency. Smaller windows reduce latency but require more
frequent writes.

- **Type:** `AudioWindowSize`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioStreamWriter:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioStreamWriter`](AudioStreamWriter.md) has one **Output** pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance.

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md).

### AudioStreamWriter:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioStreamWriter`](AudioStreamWriter.md), there are none.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioStreamWriter:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioStreamWriter`](AudioStreamWriter.md), this is `Output` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioStreamWriter:Space

Returns the number of frames that can be written without dropping samples.

Returns the number of frames that can currently be written to the internal
buffer without dropping samples. Use this to avoid writing more data than
the buffer can hold. The available space increases as the audio engine
consumes buffered samples.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Audio

**Returns**

- `int` — The number of frames of available space in the internal buffer.

### AudioStreamWriter:Write

Writes audio samples into the internal buffer for playback.

Writes audio samples into the internal buffer. The audio engine consumes
these samples at the configured sample rate and outputs them through the
**Output** pin. The number of buffers in the array must match the number
of channels specified by [`Layout`](AudioStreamWriter.md). Returns
the number of frames actually written, which may be less than the buffer
length if insufficient space is available. Use
[`Space()`](AudioStreamWriter.md) to check available capacity before
writing.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Audio

**Parameters**

- `audioBuffer` (`List<buffer>`) — An array of buffers, one per channel, containing samples to write.

**Returns**

- `int` — The number of frames actually written into the buffer.

## Events

### AudioStreamWriter.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioStreamWriter`](AudioStreamWriter.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioStreamWriter`](AudioStreamWriter.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioStreamWriter`](AudioStreamWriter.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioStreamWriter`](AudioStreamWriter.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
