---
title: "AudioRecorder"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioRecorder.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioRecorder.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioRecorder
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f66a53f6176925d989ca4b18b33a5f86f1e35ad250b3405257037db8c03119f6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioRecorder

Records audio streams in-experience.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotBrowsable
- **Code samples:** audio-recorder

## Description

**This API is in development and is not available yet.**

`AudioRecorder` records audio streams in-experience with a fixed time limit of
60 seconds. The results can be loaded into an [`Class.AudioPlayer`](AudioPlayer.md) for
playback.

At this time, [`Class.AudioDeviceInput`](AudioDeviceInput.md) cannot be recorded. The
[`GetUnrecordableInstancesAsync()`](AudioRecorder.md)
method can be used to check specifically which instances aren't recordable.

## Properties

### AudioRecorder.IsRecording

Whether the `AudioRecorder` is currently recording.

Returns whether the `AudioRecorder` is currently recording.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioRecorder.Layout

Controls the channel layout of the recorded audio.

Controls the channel layout of the recorded audio. Defaults to
[`Stereo`](../enums/AudioChannelLayout.md).

Changing this property clears the current recording and resets
[`TimeLength`](AudioRecorder.md) to `0`. If recording is in
progress, it also stops recording and sets
[`IsRecording`](AudioRecorder.md) to `false`. Call
[`RecordAsync()`](AudioRecorder.md) to start a new recording
with the new layout.

- **Type:** `AudioChannelLayout`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioRecorder.TimeLength

The current length of the recording in seconds.

Returns the current length of the recording in seconds.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioRecorder:CanRecordAsync

Returns whether the `AudioRecorder` can currently record.

Returns whether the `AudioRecorder` can currently record. For instance,
this will return `false` if the current recording data has reached the
recording time limit. To clear the recording, use
[`Clear()`](AudioRecorder.md).

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `boolean` — `true` if recording is possible, `false` otherwise.

### AudioRecorder:Clear

Clears out the recording from the `AudioRecorder`.

Clears out the recording from the `AudioRecorder`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `()`

### AudioRecorder:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioRecorder`](AudioRecorder.md) has one "Input" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioRecorder:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioRecorder`](AudioRecorder.md), this is `Input` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioRecorder:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioRecorder`](AudioRecorder.md), there are none.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioRecorder:GetTemporaryContent

Returns a `Content` object representing the current audio recording.

Returns recorded content that can be played back with [`Class.AudioPlayer`](AudioPlayer.md).
The content retrieved from this method is only valid in the current
session.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `Content` — A temporary `Content` ID that can be used with [`Class.AudioPlayer`](AudioPlayer.md).

### AudioRecorder:GetUnrecordableInstancesAsync

Returns any instances which cannot be recorded.

Traverses the audio graph, starting from this recorder's inputs, to find
unrecordable instances. Currently, [`Class.AudioDeviceInput`](AudioDeviceInput.md) is not
recordable.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<Instance>` — A table of [`Instances`](Instance.md) that are not recordable.

### AudioRecorder:RecordAsync

Starts recording audio.

Starts recording audio. If
[`CanRecordAsync()`](AudioRecorder.md) returns `true`,
recording begins. If recording cannot begin, this method produces an
error.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `()`

### AudioRecorder:Stop

Stops recording audio.

Stops recording audio.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `()`

## Events

### AudioRecorder.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioRecorder`](AudioRecorder.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioRecorder`](AudioRecorder.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioRecorder`](AudioRecorder.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioRecorder`](AudioRecorder.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
