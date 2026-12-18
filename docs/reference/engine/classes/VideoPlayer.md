---
title: "VideoPlayer"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VideoPlayer.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VideoPlayer.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VideoPlayer
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 94cc407f906bce4649739a1a7deb8eed3e92faa2b4465a474abe8b55cb3b6e19
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VideoPlayer

Used to play video assets.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotBrowsable
- **Code samples:** video-player-server, video-player-client

## Description

An instance for playing video assets. It can be connected to a
[`Class.VideoDisplay`](VideoDisplay.md) via a [`Class.Wire`](Wire.md) to show the video and can be connected
to audio instances via a [`Class.Wire`](Wire.md) to play the audio track.

## Properties

### VideoPlayer.AutoLoadInStudio

Loads the [`VideoContent`](VideoPlayer.md) while in Studio
Edit mode.

By default, [`VideoContent`](VideoPlayer.md) does not load
while in Studio Edit mode and shows no output when wired to
[`Class.VideoDisplay`](VideoDisplay.md) to reduce studio memory usage. Toggle this option to
load [`VideoContent`](VideoPlayer.md) while in Studio Edit
mode.

- **Type:** `boolean`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Debug
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Audio, UI

### VideoPlayer.AutoPlayInStudio

Plays the [`VideoContent`](VideoPlayer.md) while in Studio
Edit mode.

Plays the [`VideoContent`](VideoPlayer.md) while in Studio
Edit mode. [`AutoLoadInStudio`](VideoPlayer.md) must be
on for this option to show.

- **Type:** `boolean`
- **Tags:** NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Debug
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Audio, UI

### VideoPlayer.IsLoaded

Indicates when the [`VideoContent`](VideoPlayer.md) has
loaded and is ready to play.

This property is true when the
[`VideoContent`](VideoPlayer.md) has loaded and is ready to
play.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Audio, UI

### VideoPlayer.IsPlaying

Denotes whether this [`Class.VideoPlayer`](VideoPlayer.md) is currently playing.

Denotes whether this [`Class.VideoPlayer`](VideoPlayer.md) is currently playing. This
property is read-only, but replicates. To play and pause a
[`Class.VideoPlayer`](VideoPlayer.md) at runtime, use the [`Play()`](VideoPlayer.md)
and [`Pause()`](VideoPlayer.md) methods.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Audio, UI

### VideoPlayer.Looping

Controls whether this [`Class.VideoPlayer`](VideoPlayer.md) loops.

Controls whether this [`Class.VideoPlayer`](VideoPlayer.md) loops after reaching the end of
its [`TimeLength`](VideoPlayer.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI

### VideoPlayer.MaximumResolution

Caps the resolution of decoded video frames for this [`Class.VideoPlayer`](VideoPlayer.md).

The maximum resolution, as an [`Enum.VideoSampleSize`](../enums/VideoSampleSize.md) value, that the video
decoder produces when playing this [`Class.VideoPlayer`](VideoPlayer.md). Defaults to
[`Enum.VideoSampleSize.Full`](../enums/VideoSampleSize.md), which doesn't limit the decoded resolution.
Lower [`Enum.VideoSampleSize`](../enums/VideoSampleSize.md) values reduce the resolution the decoder
outputs, which can lower memory usage on constrained devices.

- **Type:** `VideoSampleSize`
- **Tags:** Hidden
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI, InternalTest

### VideoPlayer.PlaybackSpeed

Controls the speed at which the video is played.

Multiplier that controls how quickly the video plays, directly controlling
the perceived pitch of the audio track. Ranges from 0 to 1.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI

### VideoPlayer.Resolution

Gets the original source resolution of the
[`VideoContent`](VideoPlayer.md) file.

This property gets the original source resolution of the
[`VideoContent`](VideoPlayer.md) file.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Audio, UI

### VideoPlayer.TimeLength

Indicates the length of the [`VideoContent`](VideoPlayer.md)
in seconds.

This property indicates the length of the
[`VideoContent`](VideoPlayer.md) in seconds. If the video is
not loaded, this value is 0.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Audio, UI

### VideoPlayer.TimePosition

Indicates the progress in seconds of the
[`VideoContent`](VideoPlayer.md).

This property indicates the progress in seconds of the
[`VideoContent`](VideoPlayer.md). It can be changed to move
the playback position of the video both before and during playback.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI

### VideoPlayer.VideoContent

The asset to be loaded into the [`Class.VideoPlayer`](VideoPlayer.md).

The content ID of the video file a [`Class.VideoPlayer`](VideoPlayer.md) object is
associated with. To save resources and improve performance, call the
[`Unload()`](VideoPlayer.md) method to unload the
[`VideoContent`](VideoPlayer.md) when the [`Class.VideoPlayer`](VideoPlayer.md)
is not visible or in use.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI

### VideoPlayer.Volume

Controls how loudly the audio track will be played.

Volume level, which is multiplied onto the output audio stream,
controlling how loudly the audio track plays. Ranges from 0 to 3.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, UI

## Methods

### VideoPlayer:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.VideoPlayer`](VideoPlayer.md) has one "Output" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, UI

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### VideoPlayer:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.VideoPlayer`](VideoPlayer.md), there are none.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, UI

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### VideoPlayer:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.VideoPlayer`](VideoPlayer.md), this is `Output` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, UI

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### VideoPlayer:LoadAsync

Loads the [`VideoContent`](VideoPlayer.md) before it is
played.

[`VideoContent`](VideoPlayer.md) is typically only loaded
when [`Play()`](VideoPlayer.md) is called, causing some buffering
delay. This function can preload
[`VideoContent`](VideoPlayer.md) so that it can be
immediately played when [`Play()`](VideoPlayer.md) is called.
Loading videos can consume a significant amount of device memory.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, UI

**Returns**

- `AssetFetchStatus` — An [`Enum.AssetFetchStatus`](../enums/AssetFetchStatus.md) describing the outcome of the load — [`Enum.AssetFetchStatus.Success`](../enums/AssetFetchStatus.md) once the [`VideoContent`](VideoPlayer.md) has loaded, or a failure status such as [`Enum.AssetFetchStatus.Failure`](../enums/AssetFetchStatus.md) or [`Enum.AssetFetchStatus.TimedOut`](../enums/AssetFetchStatus.md) if it could not be fetched.

### VideoPlayer:Pause

Pauses the [`Class.VideoPlayer`](VideoPlayer.md) wherever its
[`TimePosition`](VideoPlayer.md) is.

Pauses the [`Class.VideoPlayer`](VideoPlayer.md) wherever its
[`TimePosition`](VideoPlayer.md) is. Replicates from server
to client.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, UI

**Returns**

- `()`

### VideoPlayer:Play

Plays the [`Class.VideoPlayer`](VideoPlayer.md) from wherever its
[`TimePosition`](VideoPlayer.md) is.

Plays the [`Class.VideoPlayer`](VideoPlayer.md) from wherever its
[`TimePosition`](VideoPlayer.md) is. Replicates from server
to client. To save resources and improve performance, call the
[`Unload()`](VideoPlayer.md) method to unload the
[`VideoContent`](VideoPlayer.md) when the [`Class.VideoPlayer`](VideoPlayer.md)
is not visible or in use.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, UI

**Returns**

- `()`

### VideoPlayer:Unload

Unloads the [`Class.VideoPlayer.VideoContent`](VideoPlayer.md) to save resources.

Unloads the [`VideoContent`](VideoPlayer.md) to save
resources. After calling this method, the
[`IsLoaded`](VideoPlayer.md) property is false, and the
[`TimePosition`](VideoPlayer.md) resets to 0. To play the
video again, the [`LoadAsync()`](VideoPlayer.md) or
[`Play()`](VideoPlayer.md) method must be called to reload the
video.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio, UI

**Returns**

- `()`

## Events

### VideoPlayer.DidEnd

Fires when the [`VideoContent`](VideoPlayer.md) has completed
playback and stopped.

Fires after the [`Class.VideoPlayer`](VideoPlayer.md) has completed playback and stopped.
Note this event does **not** fire for videos with
[`Looped`](VideoPlayer.md) set to `true` since it continues playing
upon reaching its end. This event also does **not** fire when the video is
stopped before playback has completed; for this, use
[`Class.VideoPlayer:GetPropertyChangedSignal()`](VideoPlayer.md) on the
[`IsPlaying`](VideoPlayer.md) property.

- **security:** None
- **capabilities:** Audio, UI

### VideoPlayer.DidLoop

Fires when the [`VideoContent`](VideoPlayer.md) loops.

Event that fires after the [`Class.VideoPlayer`](VideoPlayer.md) loops. This happens when
the video reaches the end of its content. This event does **not** fire if
the video is looped manually by changing its
[`TimePosition`](VideoPlayer.md).

- **security:** None
- **capabilities:** Audio, UI

### VideoPlayer.PlayFailed

Fires when the [`Class.VideoPlayer`](VideoPlayer.md) fails to load or play its
[`VideoContent`](VideoPlayer.md).

Fires when the [`Class.VideoPlayer`](VideoPlayer.md) fails to load or play its
[`VideoContent`](VideoPlayer.md). The `error` parameter is an
[`Enum.AssetFetchStatus`](../enums/AssetFetchStatus.md) value that describes why the content couldn't be
fetched.

- **security:** None
- **capabilities:** Audio, UI

**Parameters**

- `error` (`AssetFetchStatus`) — An [`Enum.AssetFetchStatus`](../enums/AssetFetchStatus.md) value describing why the [`VideoContent`](VideoPlayer.md) failed to load.

### VideoPlayer.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.VideoPlayer`](VideoPlayer.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.VideoPlayer`](VideoPlayer.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio, UI

**Parameters**

- `connected` (`boolean`) — Whether the instance was connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.VideoPlayer`](VideoPlayer.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.VideoPlayer`](VideoPlayer.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
