---
title: "AudioPlayer"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioPlayer.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioPlayer.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioPlayer
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e3b7fdc00659287e2b981dae28530403a5a02fb610739e5f32d0847fd63cd1de
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioPlayer

Used to play audio assets.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** audio-wiring---device-output

## Description

[`Class.AudioPlayer`](AudioPlayer.md) is used to play audio assets. It provides a single
**Output** pin which can be connected to other pins via [`Wires`](Wire.md).

## Properties

### AudioPlayer.Asset

The asset to be loaded into the [`Class.AudioPlayer`](AudioPlayer.md).

The asset to be loaded into the [`Class.AudioPlayer`](AudioPlayer.md). If
[`AutoLoad`](AudioPlayer.md) is `true`, the asset loads
immediately once this property is assigned. When loading is complete,
[`IsReady`](AudioPlayer.md) becomes `true`.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioPlayer.AssetId

The asset to be loaded into the [`Class.AudioPlayer`](AudioPlayer.md).

The asset to be loaded into the [`Class.AudioPlayer`](AudioPlayer.md). If
[`AutoLoad`](AudioPlayer.md) is `true`, the asset loads
immediately once this property is assigned. When loading is complete,
[`IsReady`](AudioPlayer.md) becomes `true`.

- **Type:** `string`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This property is deprecated; use [`Asset`](AudioPlayer.md) instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Audio

### AudioPlayer.AudioContent

The audio content to be loaded into the [`Class.AudioPlayer`](AudioPlayer.md).

The audio content to be loaded into the [`Class.AudioPlayer`](AudioPlayer.md). If
[`AutoLoad`](AudioPlayer.md) is `true`, the asset loads
immediately once this property is assigned. When loading is complete,
[`IsReady`](AudioPlayer.md) becomes `true`.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioPlayer.AutoLoad

Controls whether [`Asset`](AudioPlayer.md) loads automatically once
assigned.

Controls whether [`Asset`](AudioPlayer.md) loads automatically once
assigned. If `false`, the asset will load upon the first attempt to play.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioPlayer.AutoPlay

Denotes whether this [`Class.AudioPlayer`](AudioPlayer.md) starts playing as soon as it
spawns in for the first time.

Denotes whether this [`Class.AudioPlayer`](AudioPlayer.md) starts playing as soon as it
enters the [`Class.DataModel`](DataModel.md) for the first time. This only applies to
[`AudioPlayers`](AudioPlayer.md) that are created or deserialized locally,
and does not apply to [`AudioPlayers`](AudioPlayer.md) generated via
replication. This property is primarily used at edit time in Studio to
have an [`Class.AudioPlayer`](AudioPlayer.md) begin when entering a play session.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioPlayer.IsPlaying

Denotes whether this [`Class.AudioPlayer`](AudioPlayer.md) is currently playing or planning
to play.

Denotes whether this [`Class.AudioPlayer`](AudioPlayer.md) is currently playing or planning
to play. This property is read-only, but replicates. To play and stop an
[`Class.AudioPlayer`](AudioPlayer.md) at runtime, use the [`Play()`](AudioPlayer.md)
and [`Stop()`](AudioPlayer.md) methods.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Audio

### AudioPlayer.IsReady

Denotes whether this [`Class.AudioPlayer`](AudioPlayer.md) is loaded, buffered, and ready to
play.

Denotes whether this [`Class.AudioPlayer`](AudioPlayer.md) is loaded, buffered, and ready to
play. Although uncommon, [`AudioPlayers`](AudioPlayer.md) may have their
assets unloaded at runtime if there is extreme memory pressure, in which
case [`IsReady`](AudioPlayer.md) will become false.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Audio

### AudioPlayer.Looping

Controls whether this [`Class.AudioPlayer`](AudioPlayer.md) loops.

Controls whether this [`Class.AudioPlayer`](AudioPlayer.md) loops when exceeding the end of
its [`TimeLength`](AudioPlayer.md),
[`LoopRegion`](AudioPlayer.md), or
[`PlaybackRegion`](AudioPlayer.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioPlayer.LoopRegion

A range, in seconds, denoting a desired loop start and loop end within the
[`PlaybackRegion`](AudioPlayer.md) of this
[`Class.AudioPlayer`](AudioPlayer.md).

A range, in seconds, denoting a desired loop start and loop end within the
[`PlaybackRegion`](AudioPlayer.md) of this
[`Class.AudioPlayer`](AudioPlayer.md).

If the [`LoopRegion`](AudioPlayer.md) minimum is **greater**
than the [`PlaybackRegion`](AudioPlayer.md) minimum, the
loop starts from the [`LoopRegion`](AudioPlayer.md) minimum.

If the [`LoopRegion`](AudioPlayer.md) minimum is **less** than
the [`PlaybackRegion`](AudioPlayer.md) minimum, the loop
starts from the [`PlaybackRegion`](AudioPlayer.md) minimum.

If the [`LoopRegion`](AudioPlayer.md) maximum is **greater**
than the [`PlaybackRegion`](AudioPlayer.md) maximum, the
loop ends at the [`PlaybackRegion`](AudioPlayer.md)
maximum.

If the [`LoopRegion`](AudioPlayer.md) maximum is **less** than
the [`PlaybackRegion`](AudioPlayer.md) maximum, the loop
ends at exactly the [`LoopRegion`](AudioPlayer.md) maximum.

If the [`LoopRegion`](AudioPlayer.md) minimum **equals** the
[`LoopRegion`](AudioPlayer.md) maximum, the [`Class.AudioPlayer`](AudioPlayer.md)
uses the [`PlaybackRegion`](AudioPlayer.md) property
instead.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Regions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioPlayer.PlaybackRegion

Range in seconds denoting a desired start time (minimum) and stop time
(maximum) within the [`TimeLength`](AudioPlayer.md).

Range in seconds denoting a desired start time (minimum) and stop time
(maximum) within the [`TimeLength`](AudioPlayer.md).

If the [`PlaybackRegion`](AudioPlayer.md) minimum is
**greater** than 0, the sound begins playing from the
[`PlaybackRegion`](AudioPlayer.md) minimum time.

If the [`PlaybackRegion`](AudioPlayer.md) minimum is
**less** than 0, the sound begins playing from 0.

If the [`PlaybackRegion`](AudioPlayer.md) maximum is
**greater** than the [`TimeLength`](AudioPlayer.md), the sound
stops at [`TimeLength`](AudioPlayer.md).

If the [`PlaybackRegion`](AudioPlayer.md) maximum is
**less** than the [`TimeLength`](AudioPlayer.md), the sound
stops at exactly the [`PlaybackRegion`](AudioPlayer.md)
maximum.

If the [`PlaybackRegion`](AudioPlayer.md) minimum
**equals** the [`PlaybackRegion`](AudioPlayer.md) maximum,
the sound plays in its entirety.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Regions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioPlayer.PlaybackSpeed

Controls how quickly the asset will be played, which controls its pitch.

Multiplier controlling how quickly the asset will be played, directly
controlling its perceived pitch. Ranges from 0 to 20.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioPlayer.TimeLength

Denotes the length of the loaded asset.

Denotes the length of the loaded [`Asset`](AudioPlayer.md) in
seconds.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Audio

### AudioPlayer.TimePosition

Tracks the current position of the playhead within the asset.

Tracks and controls the current position of the playhead within the
[`Asset`](AudioPlayer.md), in seconds.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioPlayer.Volume

Controls how loudly the asset will be played.

Volume level which is multiplied onto the output audio stream, controlling
how loudly the asset will be played. Ranges from 0 to 10.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioPlayer:Cancel

Attempts to cancel a pre-planned future `Play` or `Stop` command.

Attempts to cancel a [`Play()`](AudioPlayer.md) or
[`Stop()`](AudioPlayer.md) command that was scheduled to occur at a
future time. When [`Play()`](AudioPlayer.md) or
[`Stop()`](AudioPlayer.md) is called with an `atTime` argument, the
action is scheduled against
[`GetMixerTime()`](SoundService.md) and the call returns a
unique `actionId`. Passing that `actionId` to this method prevents the
scheduled action from taking effect.

Returns `true` if the pending action was found and successfully cancelled.
Returns `false` if the action has already occurred, was never scheduled,
or the supplied `actionId` does not correspond to a pending action.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `actionId` (`int64?`) — The unique-ID of a pre-planned `Play` or `Stop` command.

**Returns**

- `boolean` — Whether the cancellation was successful. Returns false if the action has already occurred, or otherwise does not exist.

### AudioPlayer:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioPlayer`](AudioPlayer.md) has one "Output" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioPlayer:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioPlayer`](AudioPlayer.md), there are none.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioPlayer:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioPlayer`](AudioPlayer.md), this is `Output` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioPlayer:GetWaveformAsync

Returns a sampling of the waveform data for the loaded
[`Asset`](AudioPlayer.md).

Returns a sampling of the waveform data for the loaded
[`Asset`](AudioPlayer.md), allowing you to check the volume of an
asset over its full duration without playing it. Unlike
[`Class.AudioAnalyzer`](AudioAnalyzer.md), which measures volume levels of a live audio stream
in real time, this method analyzes the asset ahead of time, making it
suitable for waverform visualization or logic that needs audio content
before playback begins.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `timeRange` (`NumberRange`) — The start and end time (in seconds) of the segment to read.
- `samples` (`int`) — The number of samples to return for the specified range.

**Returns**

- `List<number>` — A table of `samples` numbers ranging between -1 and 1 representing the sampled waveform, or an empty table if a waveform could not be read.

### AudioPlayer:Play

Plays the [`Class.AudioPlayer`](AudioPlayer.md) from wherever its
[`TimePosition`](AudioPlayer.md) is.

Plays the [`Class.AudioPlayer`](AudioPlayer.md) from wherever its
[`TimePosition`](AudioPlayer.md) is. Replicates from server
to client. When `atTime` is provided, the action is scheduled against
[`GetMixerTime()`](SoundService.md) for sample-accurate,
framerate-independent timing — useful for rhythm games or any scenario
where audio changes must align precisely with a beat.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `atTime` (`double?`) — A specific time, based on [`GetMixerTime`](SoundService.md), that this `AudioPlayer` should begin playing at.

**Returns**

- `int64?` — If `atTime` was provided, a unique ID, which can be passed to [`Cancel()`](AudioPlayer.md).

### AudioPlayer:Stop

Stops the [`Class.AudioPlayer`](AudioPlayer.md) wherever its
[`TimePosition`](AudioPlayer.md) is.

Stops the [`Class.AudioPlayer`](AudioPlayer.md) wherever its
[`TimePosition`](AudioPlayer.md) is. Replicates from server
to client. When `atTime` is provided, the action is scheduled against
[`GetMixerTime()`](SoundService.md) for sample-accurate,
framerate-independent timing, enabling precise beat-synchronized stops or
track transitions.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `atTime` (`double?`) — A specific time, based on [`GetMixerTime`](SoundService.md), that this `AudioPlayer` should stop playing at.

**Returns**

- `int64?` — If `atTime` was provided, a unique ID, which can be passed to [`Cancel()`](AudioPlayer.md).

## Events

### AudioPlayer.Ended

Fires when the [`Class.AudioPlayer`](AudioPlayer.md) has completed playback and stopped.

Fires after the [`Class.AudioPlayer`](AudioPlayer.md) has completed playback and stopped.
Note this event will **not** fire for audio with
[`Looping`](AudioPlayer.md) set to `true` since it continues
playing upon reaching its end. This event will also **not** fire when the
audio is stopped before playback has completed; for this, use
[`Class.AudioPlayer:GetPropertyChangedSignal()`](AudioPlayer.md) on the
[`IsPlaying`](AudioPlayer.md) property.

This event is often used to destroy an [`Class.AudioPlayer`](AudioPlayer.md) when it has
completed playback.

- **security:** None
- **capabilities:** Audio

### AudioPlayer.Looped

Fires when the [`Class.AudioPlayer`](AudioPlayer.md) loops.

Event that fires after the [`Class.AudioPlayer`](AudioPlayer.md) loops. This happens when
the audio reaches the end of its content (or the end of the
[`LoopRegion`](AudioPlayer.md) if it is active) and
[`Looping`](AudioPlayer.md) is `true`.

This event does **not** fire if the audio is looped manually by changing
its [`TimePosition`](AudioPlayer.md).

- **security:** None
- **capabilities:** Audio

### AudioPlayer.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioPlayer`](AudioPlayer.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioPlayer`](AudioPlayer.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioPlayer`](AudioPlayer.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioPlayer`](AudioPlayer.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
