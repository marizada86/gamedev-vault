---
title: "AnimationPlayer"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AnimationPlayer.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AnimationPlayer.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AnimationPlayer
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cd59bb57755d494188bc78ef0fbd9ad31b6b49dfd79ead2e633e3bd183a0fad7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnimationPlayer

Plays back `Class.Content` such as an
[`AnimatedImage`](../enums/AssetType.md).

- **Kind:** class
- **Memory category:** Animation
- **Inherits:** Instance

## Description

`AnimationPlayer` plays back animation `Class.Content` assigned to
[`Class.AnimationPlayer.AnimationContent`](AnimationPlayer.md), such as an
[`AnimatedImage`](../enums/AssetType.md) which drives its parent
[`Class.ImageLabel`](ImageLabel.md).

Use [`Play()`](AnimationPlayer.md),
[`Pause()`](AnimationPlayer.md), and
[`Stop()`](AnimationPlayer.md) to control playback, and the
[`Ended`](AnimationPlayer.md) and
[`Stopped`](AnimationPlayer.md) events to respond to it. Named
playback parameters, such as the active clip, are read and written with
[`GetParameter()`](AnimationPlayer.md) and
[`SetParameter()`](AnimationPlayer.md).

Use [`Class.AnimationClipProvider`](AnimationClipProvider.md) to inspect or author the clips and frames
contained in [`AnimatedImage`](../enums/AssetType.md) content.

###### AnimatedImage assets

[`AnimatedImage`](../enums/AssetType.md) is an asset type for frame-based
2D animation. An [`AnimatedImage`](../enums/AssetType.md) asset holds the
animation's frames along with the named clips that group them.

You can create an [`AnimatedImage`](../enums/AssetType.md) from these
sources:

- **Aseprite file** (`.aseprite` or `.ase`) — Import it in Studio, or upload
  it with the Open Cloud [Assets API](/cloud/guides/usage-assets).
- **GIF file** — Import it in Studio, or upload it with the Open Cloud
  [Assets API](/cloud/guides/usage-assets).
- **Image sequence** — Import it in Studio. Image sequences are only supported
  in Studio.

Once it's uploaded, assign the asset to
[`AnimationContent`](AnimationPlayer.md) to play it back.

## Properties

### AnimationPlayer.AnimationContent

The animation content to play.

The animation content to play, such as an
[`AnimatedImage`](../enums/AssetType.md) asset. Use
[`Class.AnimationClipProvider`](AnimationClipProvider.md) to inspect or author the clips and frames
contained in this content.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Animation
- **serialization:** `{"can_load":true,"can_save":true}`

### AnimationPlayer.AutoPlay

Whether the animation starts playing automatically when
[`AnimationContent`](AnimationPlayer.md) loads.

Determines whether the animation starts playing automatically once
[`AnimationContent`](AnimationPlayer.md) has loaded,
without a script needing to call [`Play()`](AnimationPlayer.md).
Defaults to `true`.

In Studio, autoplay for every `AnimationPlayer` in the place can be turned
off at edit time from the visualization settings menu, without changing
this property.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`

### AnimationPlayer.Enabled

Whether the `AnimationPlayer` is active.

Determines whether the `AnimationPlayer` is active. Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`

### AnimationPlayer.IsPlaying

Whether the animation is currently playing.

Indicates whether the animation is currently playing. Use
[`Play()`](AnimationPlayer.md),
[`Pause()`](AnimationPlayer.md), and
[`Stop()`](AnimationPlayer.md) to control playback.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":false,"can_save":true}`

### AnimationPlayer.Loop

Whether the animation loops.

Determines whether the animation restarts from the beginning after it
finishes playing, rather than firing [`Ended`](AnimationPlayer.md)
and stopping. Defaults to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`

### AnimationPlayer.Speed

A multiplier applied to the animation's playback rate.

A multiplier applied to the animation's playback rate. Defaults to `1.0`,
meaning normal speed. Values greater than `1.0` play back faster than
normal, and values between `0.0` and `1.0` play back slower. A negative
value plays the animation in reverse, starting from the end of the clip.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`

### AnimationPlayer.TimePosition

The current playback position, in seconds.

The current playback position, in seconds, within the active clip. Setting
this property seeks playback to the given position.

- **Type:** `double`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":false,"can_save":false}`

## Methods

### AnimationPlayer:GetParameter

Returns the current value of a named parameter.

###### AnimatedImage

An [`AnimatedImage`](../enums/AssetType.md) asset always provides
these parameters:

- `"Clip"` — The name of the active clip. Defaults to the first clip in
  the [`AnimatedImage`](../enums/AssetType.md).
- `"CurrentFrame"` — The `1`-based index of the frame currently displayed.

`"CurrentFrame"` reflects the current playback state. It's not replicated
or serialized, so each client and server tracks its own value.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `name` (`string`) — The name of the parameter to get.

**Returns**

- `Variant` — The current value of the named parameter.

### AnimationPlayer:Pause

Pauses playback at the current position. Call
[`Play()`](AnimationPlayer.md) to resume from where playback was
paused.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### AnimationPlayer:Play

Starts or resumes playback. After [`Pause()`](AnimationPlayer.md),
playback resumes from the current
[`TimePosition`](AnimationPlayer.md). After
[`Stop()`](AnimationPlayer.md), or once a non-looping animation has
finished, playback restarts from the beginning of the clip, or from the
end if [`Speed`](AnimationPlayer.md) is negative.

Playback isn't synchronized between the server and clients. Each one runs
its own playback, so the frame shown can differ between clients.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### AnimationPlayer:SetParameter

Sets a named playback parameter to `value`. Calling this method with
`value` omitted, or set to `nil`, clears any override previously set
through this method for `name`.

###### AnimatedImage

Set `"Clip"` to the name of a clip to make it the active clip, or set
`"CurrentFrame"` to a frame index to seek playback to that frame. See
[`GetParameter()`](AnimationPlayer.md) for the available
parameters.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `name` (`string`) — The name of the parameter to set.
- `value` (`Variant`) — The value to assign to the parameter. Defaults to an empty value, which clears any override.

**Returns**

- `()`

### AnimationPlayer:Stop

Stops playback without changing
[`TimePosition`](AnimationPlayer.md), so the current frame
stays displayed. Fires [`Stopped`](AnimationPlayer.md) if the
animation was playing or paused. A later call to
[`Play()`](AnimationPlayer.md) restarts playback from the beginning
of the clip.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

## Events

### AnimationPlayer.Ended

Fires when the animation finishes playing.

Fires when the animation finishes playing. This only fires when
[`Loop`](AnimationPlayer.md) is `false`; a looping animation never
reaches this state on its own.

- **security:** None

### AnimationPlayer.Stopped

Fires when [`Stop()`](AnimationPlayer.md) is called.

Fires when [`Stop()`](AnimationPlayer.md) is called.

- **security:** None
