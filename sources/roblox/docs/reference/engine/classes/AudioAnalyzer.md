---
title: "AudioAnalyzer"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioAnalyzer.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioAnalyzer.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioAnalyzer
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6584daa902b55d9bdd225553750d2d7b9e7b033a61c851fcacc2cda0fd489534
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioAnalyzer

Takes measurements from audio streams that are connected to it via one or more
[`Wires`](Wire.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

[`Class.AudioAnalyzer`](AudioAnalyzer.md) takes measurements from audio streams that are wired to
it through [`Class.Wire`](Wire.md). It provides a single **Input** pin but does not
produce any output streams. Note that all audio processing is disabled on the
server in order to conserve resources; Properties and methods of
[`Class.AudioAnalyzer`](AudioAnalyzer.md) return empty or zero results when used from server
scripts.

## Properties

### AudioAnalyzer.PeakLevel

The loudest volume observed during the last audio buffer.

The loudest volume observed during the last audio buffer. This property
changes more often than the framerate and does not fire changed events. On
the server, this property is always `0`.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Metering
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Audio

### AudioAnalyzer.RmsLevel

The root-mean-square average volume observed during the last audio buffer.

The root-mean-square average volume observed during the last audio buffer.
This property is generally more stable than
[`PeakLevel`](AudioAnalyzer.md) but it may not capture momentary
volume spikes. This property changes more often than the framerate and
does not fire changed events. On the server, this property is always `0`.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Metering
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Audio

### AudioAnalyzer.SpectrumEnabled

Enables usage of [`GetSpectrum`](AudioAnalyzer.md).

Enables usage of [`GetSpectrum()`](AudioAnalyzer.md). If
`false`, [`GetSpectrum()`](AudioAnalyzer.md) returns an empty
array, but the CPU overhead of the [`Class.AudioAnalyzer`](AudioAnalyzer.md) is dramatically
reduced. This means that if you are only analyzing the **volume** of an
audio stream, you can disable this property to improve performance.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Metering
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioAnalyzer.WindowSize

Controls the resolution and timeliness of
[`GetSpectrum`](AudioAnalyzer.md).

Controls the size of arrays returned by
[`GetSpectrum()`](AudioAnalyzer.md). Larger windows contain
more data (so more-accurate frequency responses) but change less often.

- **Type:** `AudioWindowSize`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioAnalyzer:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioAnalyzer`](AudioAnalyzer.md) has one "Input" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioAnalyzer:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioAnalyzer`](AudioAnalyzer.md), this is `Input` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioAnalyzer:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioAnalyzer`](AudioAnalyzer.md), there are none.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioAnalyzer:GetSpectrum

Returns the frequency spectrum of the last audio buffer.

Returns the frequency spectrum of the last audio buffer, as an array of
numbers. The elements of the array are root-mean-square volume levels,
evenly spaced from 0 hertz to 24,000 hertz. If any of the analyzer's
inputs come from an [`Class.AudioDeviceInput`](AudioDeviceInput.md), or this method is used from
a server script, it returns an empty array.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<number>` — A table of numbers representing the amplitude levels of various frequencies of audio within the last buffer, or an empty table if a spectrum cannot be obtained.

## Events

### AudioAnalyzer.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioAnalyzer`](AudioAnalyzer.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioAnalyzer`](AudioAnalyzer.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioAnalyzer`](AudioAnalyzer.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioAnalyzer`](AudioAnalyzer.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
