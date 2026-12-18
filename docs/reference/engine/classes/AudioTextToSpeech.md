---
title: "AudioTextToSpeech"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioTextToSpeech.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioTextToSpeech.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioTextToSpeech
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e9ecd5c09a6e613045c5dedbf82fd07e73259d74359ab7d6ae516e9575f6fbb2
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioTextToSpeech

Plays text as speech audio.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** audio-wiring---text-to-speech

## Description

[`Class.AudioTextToSpeech`](AudioTextToSpeech.md) is used to play text as speech audio. It provides a
single **Output** pin which can be connected to other pins via
[`Wires`](Wire.md).

Roblox uses the following formula to throttle requests for this API based on
the number of players in your experience:
`max requests per minute per experience = 1 + (6 * number_of_concurrent_users)`.
You can purchase additional usage using
[Extended Services](../../../cloud-services/extended-services.md).

There is also a client-side throttle of 4 requests per second per user.

For a more in-depth look, see
[Text-to-speech](../../../audio/objects.md#text-to-speech).

## Properties

### AudioTextToSpeech.AutoLocalize

Controls whether [`Class.AudioTextToSpeech.Text`](AudioTextToSpeech.md) is automatically
translated into the player's language and routed to an appropriate voice.

When set to `true`, [`Class.AudioTextToSpeech.Text`](AudioTextToSpeech.md) is automatically
translated into the player's language and routed to the most appropriate
[`Class.AudioTextToSpeech.VoiceId`](AudioTextToSpeech.md). For example, if a female voice ID is
used in English, Roblox routes to a female voice for other languages.

Text-to-speech currently supports automatic translation between the
following languages:

- Arabic
- Chinese (Mandarin)
- English
- French
- German
- Hindi
- Italian
- Japanese
- Korean
- Portuguese
- Spanish

Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioTextToSpeech.IsLoaded

Denotes whether the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) object is loaded, buffered,
and ready to play.

Denotes whether the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) object is loaded, buffered,
and ready to play. Although uncommon, [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) objects
may have their assets unloaded at runtime if there is extreme memory
pressure, in which case [`IsLoaded`](AudioTextToSpeech.md) will
become false.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Audio

### AudioTextToSpeech.IsPlaying

Denotes whether the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) object is currently playing.

Denotes whether the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) object is currently playing.
This property is read-only, but replicates. To play and stop an
[`Class.AudioTextToSpeech`](AudioTextToSpeech.md) object at runtime, use the
[`Play()`](AudioTextToSpeech.md) and
[`Pause()`](AudioTextToSpeech.md) methods.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Audio

### AudioTextToSpeech.Looping

Controls whether the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) object loops.

Controls whether the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) object loops when exceeding
the end of its [`TimeLength`](AudioTextToSpeech.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioTextToSpeech.Pitch

Controls the pitch of the generated speech audio, which will be
independent of its speed.

A value in musical semitones. The pitch of the generated speech audio is
shifted from its default value by `AudioTextToSpeech.Pitch` semitones.
Ranges from -12.0 to 12.0.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioTextToSpeech.PlaybackSpeed

Controls how quickly the speech audio will be played, which controls its
pitch.

Multiplier controlling how quickly the speech audio will be played,
directly controlling its perceived pitch. Ranges from 0 to 20.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioTextToSpeech.Speed

Controls the speed of the generated speech audio, which will be
independent of its pitch.

Multiplier controlling the speed of the generated speech audio. Ranges
from 0.5 to 2.0.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioTextToSpeech.Text

The text to be converted into speech audio by [`Class.AudioTextToSpeech`](AudioTextToSpeech.md).

The text to be converted into speech audio by [`Class.AudioTextToSpeech`](AudioTextToSpeech.md).
The text has a maximum length of 300 characters.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioTextToSpeech.TimeLength

Denotes the length of the generated speech audio.

Denotes the generated speech audio in seconds.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Audio

### AudioTextToSpeech.TimePosition

Tracks the current position of the playhead within the generated speech
audio.

Tracks and controls the current position of the playhead within the
generated speech audio, in seconds.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioTextToSpeech.VoiceId

The voice style to be used by [`Class.AudioTextToSpeech`](AudioTextToSpeech.md).

The voice style to be used by [`Class.AudioTextToSpeech`](AudioTextToSpeech.md). A list of
available voices and their corresponding VoiceIds can be found in the
[list of artificial voices](../../../audio/objects.md#list-of-artificial-voices).

Roblox automatically translates [`Class.AudioTextToSpeech.Text`](AudioTextToSpeech.md) into the
player's language and routes it to an appropriate voice when
[`Class.AudioTextToSpeech.AutoLocalize`](AudioTextToSpeech.md) is `true`.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioTextToSpeech.Volume

Controls how loudly the generated speech audio will be played.

Volume level which is multiplied onto the output audio stream, controlling
how loudly the generated speech audio will be played. Ranges from 0 to 3.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioTextToSpeech:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) has one "Output" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioTextToSpeech:GetInputPins

Gets the list of pins that a [`Class.Wire`](Wire.md) can use in
[`Class.Wire.TargetName`](Wire.md) to connect to this instance via its
[`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that a [`Class.Wire`](Wire.md) can use in
[`Class.Wire.TargetName`](Wire.md) to connect to this instance via its
[`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioTextToSpeech`](AudioTextToSpeech.md), there are none.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioTextToSpeech:GetOutputPins

Gets the list of pins that a [`Class.Wire`](Wire.md) can use in
[`Class.Wire.SourceName`](Wire.md) to connect to this instance via its
[`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that a [`Class.Wire`](Wire.md) can use in
[`Class.Wire.SourceName`](Wire.md) to connect to this instance via its
[`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioTextToSpeech`](AudioTextToSpeech.md), this is `Output` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioTextToSpeech:GetWaveformAsync

Returns a sampling of the waveform data for the generated audio.

Returns a sampling of the waveform data for the generated text-to-speech
audio. This can be used to check the volume of the audio over the course
of its duration without playing it.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `timeRange` (`NumberRange`) — The start and end time (in seconds) of the segment to read.
- `samples` (`int`) — The number of samples to return for the specified range.

**Returns**

- `List<number>` — A table of `samples` numbers ranging between -1 and 1 representing the sampled waveform,

### AudioTextToSpeech:LoadAsync

Generates speech audio.

A blocking call that begins the generation of speech audio based on the
current parameters. It will yield until the speech generation either
completes or fails. Status is returned by an AssetFetchStatus value.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `AssetFetchStatus` — An [`Enum.AssetFetchStatus`](../enums/AssetFetchStatus.md) — [`Success`](../enums/AssetFetchStatus.md) once the speech audio has been generated, or [`Failure`](../enums/AssetFetchStatus.md) if generation could not be completed.

### AudioTextToSpeech:Pause

Pauses the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) object wherever its
[`TimePosition`](AudioTextToSpeech.md) is.

Pauses the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) object wherever its
[`TimePosition`](AudioTextToSpeech.md) is. Replicates from
server to client.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `()`

### AudioTextToSpeech:Play

Plays the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) from wherever its
[`TimePosition`](AudioTextToSpeech.md) is.

Plays the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) from wherever its
[`TimePosition`](AudioTextToSpeech.md) is. Replicates from
server to client.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `()`

### AudioTextToSpeech:Unload

Unload the generated speech audio.

Frees resources by unloading the generated speech audio.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `()`

## Events

### AudioTextToSpeech.Ended

Fires when the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) object has completed playback and
paused.

Fires after the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) object has completed playback
and paused. Note this event will **not** fire for audio with
[`Looped`](AudioTextToSpeech.md) set to `true` since it continues
playing upon reaching its end. This event will also **not** fire when the
audio is paused before playback has completed; for this, use
[`Class.AudioTextToSpeech:GetPropertyChangedSignal()`](AudioTextToSpeech.md) on the
[`IsPlaying`](AudioTextToSpeech.md) property.

This event may be used to destroy an [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) object when
it has completed playback.

- **security:** None
- **capabilities:** Audio

### AudioTextToSpeech.Looped

Fires when the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) object loops.

Event that fires after the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) object loops. This
happens when the audio reaches the end of its content and
[`Looping`](AudioTextToSpeech.md) is `true`.

This event does **not** fire if the audio is looped manually by changing
its [`TimePosition`](AudioTextToSpeech.md).

- **security:** None
- **capabilities:** Audio

### AudioTextToSpeech.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioTextToSpeech`](AudioTextToSpeech.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioTextToSpeech`](AudioTextToSpeech.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioTextToSpeech`](AudioTextToSpeech.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
