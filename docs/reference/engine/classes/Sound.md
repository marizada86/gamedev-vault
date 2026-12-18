---
title: "Sound"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Sound.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Sound.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Sound
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9d3afdea3d73cbacdd0f9950aa75bcfd550962ebd293a6309882d22c9b4728ea
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Sound

An object that emits sound. This object can be placed within a
[`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md) to emit a sound from a particular
position within a place or world, or it can be attached elsewhere to play the
sound at a constant volume throughout the entire place.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** Sound-3D-Parent

## Description

[`Class.Sound`](Sound.md) is an object that emits sound. When placed in a [`Class.BasePart`](BasePart.md)
or an [`Class.Attachment`](Attachment.md), this object will emit its sound from that part's
[`Class.BasePart.Position`](BasePart.md) or the attachment's
[`Class.Attachment.WorldPosition`](Attachment.md). In this placement, a [`Class.Sound`](Sound.md) exhibits
the Doppler effect, meaning its frequency and pitch varies with the relative
motion of whatever attachment or part it is attached to. Additionally, its
volume will be determined by the distance between the client's sound listener
(by default the [`Class.Camera`](Camera.md) position) and the position of the sound's
parent. For more information, see [`RollOffMode`](Sound.md).

A sound is considered "global" if it is **not** parented to a [`Class.BasePart`](BasePart.md)
or an [`Class.Attachment`](Attachment.md). In this case, the sound will play at the same volume
throughout the entire place.

## Properties

### Sound.AudioContent

A reference to an audio asset.

This property is a reference to an audio asset.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### Sound.EmitterSize

The minimum distance, in studs, at which a 3D [`Class.Sound`](Sound.md) (direct child
of a [`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md)) will begin to attenuate
(decrease in volume).

The minimum distance, in studs, at which a 3D [`Class.Sound`](Sound.md) (direct child
of a [`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md)) will begin to attenuate
(decrease in volume).

Sounds parented to a [`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md) that are
descendants of the [`Class.Workspace`](Workspace.md) are considered 3D sounds and their
volume while playing is dependent on the distance between the client's
sound listener ([`Class.Camera`](Camera.md) position by default) and the Sound's
parent. Two properties influence this behavior EmitterSize and
[`Class.Sound.RollOffMode`](Sound.md).

The way the [`Class.Sound`](Sound.md) attenuates (fades out) after the distance
between the listener and the sound exceeds the EmitterSize is determined
by RollOffMode.

- **Type:** `float`
- **Tags:** Deprecated
- **Deprecated:** This property has deprecated in favor of [`Class.Sound.RollOffMinDistance`](Sound.md)
and [`Class.Sound.RollOffMaxDistance`](Sound.md) which should be used instead in new
work.
- **Code samples:** Sound-3D-Parent
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** LegacySound

### Sound.IsLoaded

This property is `true` when the [`Class.Sound`](Sound.md) has loaded from Roblox
servers and is ready to play.

This property is `true` when the [`Class.Sound`](Sound.md) has loaded from Roblox
servers and is ready to play. You can use this property and the
[`Loaded`](Sound.md) event to verify a sound has loaded before
playing it.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** Sound-Loaded
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** LegacySound

### Sound.IsPaused

Read-only property which returns `true` when the [`Class.Sound`](Sound.md) is not
playing.

This read-only property returns `true` when the [`Class.Sound`](Sound.md) is not
playing. Note that it can return `true` if a sound has been paused using
[`Pause()`](Sound.md), if it has been stopped using
[`Stop()`](Sound.md), or the sound has never been played.

As [`IsPaused`](Sound.md) is read-only, it cannot be used to stop
the sound; [`Stop()`](Sound.md) or [`Pause()`](Sound.md)
should be used instead.

- **Type:** `boolean`
- **Tags:** Hidden, ReadOnly, NotReplicated
- **Code samples:** Sound-IsPlaying-IsPaused
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** LegacySound

### Sound.IsPlaying

Read-only property which returns `true` when the [`Class.Sound`](Sound.md) is playing.

This read-only property returns true when the [`Class.Sound`](Sound.md) is playing.

As [`IsPlaying`](Sound.md) is read-only, it cannot be used to
play the sound; [`Play()`](Sound.md) should be used instead.

- **Type:** `boolean`
- **Tags:** Hidden, ReadOnly, NotReplicated
- **Code samples:** Sound-IsPlaying-IsPaused
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** LegacySound

### Sound.isPlaying

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This deprecated property is a variant of [`Class.Sound.IsPlaying`](Sound.md) which
should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** LegacySound

### Sound.Looped

Sets whether or not the [`Class.Sound`](Sound.md) repeats once it has finished
playing.

This sets whether or not the [`Class.Sound`](Sound.md) repeats once it has finished
playing. Looped sounds are suitable for a range of applications including
music and background ambient sounds.

The [`DidLoop`](Sound.md) event can be used to track the number of
times as sound has looped.

- **Type:** `boolean`
- **Code samples:** Sound-Looping-2
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### Sound.LoopRegion

A range denoting a desired loop start and loop end within the
[`PlaybackRegion`](Sound.md), in seconds.

A range denoting a desired loop start and loop end within the
[`PlaybackRegion`](Sound.md), in seconds.

- If [`LoopRegion.Min`](Sound.md) `>`
  [`PlaybackRegion.Min`](Sound.md), the loop starts from
  [`LoopRegion.Min`](Sound.md).

- If [`LoopRegion.Min`](Sound.md) `<`
  [`PlaybackRegion.Min`](Sound.md), the loop starts from
  [`PlaybackRegion.Min`](Sound.md).

- If [`LoopRegion.Max`](Sound.md) `>`
  [`PlaybackRegion.Max`](Sound.md), the loop starts at
  [`PlaybackRegion.Max`](Sound.md).

- If [`LoopRegion.Max`](Sound.md) `<`
  [`PlaybackRegion.Max`](Sound.md), the loop starts at
  **exactly** that time.

- If [`LoopRegion.Min`](Sound.md) `==`
  [`LoopRegion.Max`](Sound.md), the [`Class.Sound`](Sound.md) uses the
  [`PlaybackRegion`](Sound.md) property instead.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Regions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### Sound.MaxDistance

The maximum distance, in studs, a client's listener can be from the
[`Sound\s`](Sound.md) origin and still hear it. Only applies to Sounds
parented to a [`Class.Part`](Part.md) or [`Class.Attachment`](Attachment.md) (3D sounds).

The maximum distance, in studs, a client's listener can be from the
[`Class.Sound`](Sound.md) origin and still hear it. Only applies to Sounds parented to
a [`Class.Part`](Part.md) or [`Class.Attachment`](Attachment.md) (3D sounds).

How MaxDistance impacts the attenuation of a sound (manner in which it
fades out) is dependent on the [`Class.Sound.RollOffMode`](Sound.md) property. When
RollOffMode is set to use an inverse type distance model (Inverse or
InverseTapered) the MaxDistance will not effect the attenuation of the
sound. This means that low values for MaxDistance will cause the sound to
abruptly cut off when the listener reaches the MaxDistance. In most cases
this is not desirable and developers are advised not to use low
MaxDistance values.

When RollOffMode is set to a linear type distance model (Linear or
LinearSquared) the sound will attenuate between [`Class.Sound.EmitterSize`](Sound.md)
and MaxDistance (with playback volume reaching zero at MaxDistance). This
is less realistic, but in some cases allows attenuation to be handled in a
more intuitive way.

- **Type:** `float`
- **Tags:** Deprecated
- **Deprecated:** This property has deprecated in favor of [`Class.Sound.RollOffMinDistance`](Sound.md)
and [`Class.Sound.RollOffMaxDistance`](Sound.md) which should be used instead in new
work.
- **Code samples:** Sound-MaxDistance
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** LegacySound

### Sound.MinDistance

The minimum distance at which a 3D [`Class.Sound`](Sound.md) (direct child of a
[`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md)) will begin to attenuate.
Effectively, the emitter size.

The minimum distance at which a 3D [`Class.Sound`](Sound.md) (direct child of a
[`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md)) will begin to attenuate.
Effectively, the emitter size.

- **Type:** `float`
- **Tags:** Deprecated
- **Deprecated:** MinDistance has been superseded by [`Class.Sound.EmitterSize`](Sound.md), whose name
better describes this properties behavior.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** LegacySound

### Sound.Pitch

Sets how high pitched and fast a [`Class.Sound`](Sound.md) is when it is played. The
greater the integer, the higher and faster the [`Class.Sound`](Sound.md) is.

Sets how high pitched and fast a [`Class.Sound`](Sound.md) is when it is played. The
greater the integer, the higher and faster the sound is.

- **Type:** `float`
- **Tags:** Deprecated
- **Deprecated:** This property has been deprecated in favor of [`Class.Sound.PlaybackSpeed`](Sound.md)
whose name suits the behavior better.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** LegacySound

### Sound.PlaybackLoudness

A number between `0` and `1000` indicating how loud the [`Class.Sound`](Sound.md) is
currently playing back.

A number between `0` and `1000` indicating how loud the [`Class.Sound`](Sound.md) is
currently playing back. This property reflects the amplitude of the
sound's playback in the instance of time it is read.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** Sound-PlaybackLoudness
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** LegacySound

### Sound.PlaybackRegion

A range denoting a desired start and stop time within the
[`TimeLength`](Sound.md), in seconds.

A range denoting a desired start and stop time within the
[`TimeLength`](Sound.md), in seconds.

- If [`PlaybackRegion.Min`](Sound.md) `>` `0`, the sound
  begins to play from the [`PlaybackRegion.Min`](Sound.md)
  time.

- If [`PlaybackRegion.Min`](Sound.md) `<` `0`, the sound
  begins to play from `0`.

- If [`PlaybackRegion.Max`](Sound.md) `>`
  [`Class.Sound.TimeLength`](Sound.md), the sound stops at [`Class.Sound.TimeLength`](Sound.md).

- If [`PlaybackRegion.Max`](Sound.md) `<`
  [`Class.Sound.TimeLength`](Sound.md), the sound stops at **exactly** that time.

- If [`PlaybackRegion.Min`](Sound.md) `==`
  [`PlaybackRegion.Max`](Sound.md), this property is
  inactive.

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Regions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### Sound.PlaybackRegionsEnabled

If `true`, this property gives your [`Class.Sound`](Sound.md) access to the
[`PlaybackRegion`](Sound.md) and
[`LoopRegion`](Sound.md) properties which can more-accurately
control its playback.

If `true`, this property gives your [`Class.Sound`](Sound.md) access to the
[`PlaybackRegion`](Sound.md) and
[`LoopRegion`](Sound.md) properties which can more-accurately
control its playback.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### Sound.PlaybackSpeed

Determines the speed at which a [`Class.Sound`](Sound.md) will play, with higher
values causing the sound to play faster and at a higher pitch.

Determines the speed at which a [`Class.Sound`](Sound.md) will play, with higher
values causing the sound to play faster and at a higher pitch.

- **Type:** `float`
- **Tags:** NotReplicated
- **Code samples:** Sound-PlaybackSpeed
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### Sound.Playing

Indicates whether the [`Class.Sound`](Sound.md) is currently playing.

Indicates whether the [`Class.Sound`](Sound.md) is currently playing. This can be
toggled, and this property will always replicate.

In Studio's [Properties](../../../studio/properties.md) window, while in
**Edit** mode, toggling [`Playing`](Sound.md) to `true` does not
begin playing the sound, but the sound will begin playing during runtime.

This property should not be confused with
[`IsPlaying`](Sound.md) which is a read-only property.

Note that when [`Playing`](Sound.md) is set to `false`, the
[`TimePosition`](Sound.md) property of the sound will not
reset, meaning that when [`Playing`](Sound.md) is set to `true`
again, the audio will continue from the time position it was at when it
was stopped. However, if the [`Play()`](Sound.md) function is used
to resume the sound, the time position will reset to `0`.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **Code samples:** Sound-Playing
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### Sound.PlayOnRemove

When `true`, the [`Class.Sound`](Sound.md) will play when it is removed from the
experience.

When `true`, the [`Class.Sound`](Sound.md) will play when it is removed from the
experience by parenting the [`Class.Sound`](Sound.md) or one if its ancestors to
`nil`. This means all of the following will cause the sound to play when
[`PlayOnRemove`](Sound.md) is `true`:

- `sound:Destroy()`
- `sound.Parent = nil`
- `sound.Parent.Parent = nil`

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### Sound.RollOffMaxDistance

The maximum distance, in studs, a client's listener can be from the
sound's origin and still hear it. Only applies to [`Sounds`](Sound.md)
parented to a [`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md).

The maximum distance, in studs, a client's listener can be from the
sound's origin and still hear it. Only applies to [`Sounds`](Sound.md)
parented to a [`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md).

How [`RollOffMaxDistance`](Sound.md) impacts the
attenuation of a sound (manner in which it fades out) is dependent on the
[`RollOffMode`](Sound.md) property.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emitter
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### Sound.RollOffMinDistance

The minimum distance, in studs, at which a [`Class.Sound`](Sound.md) which is parented
to a [`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md) will begin to attenuate
(decrease in volume).

The minimum distance, in studs, at which a [`Class.Sound`](Sound.md) which is parented
to a [`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md) will begin to attenuate
(decrease in volume).

How [`RollOffMinDistance`](Sound.md) impacts the
attenuation of a sound (manner in which it fades out) is dependent on the
[`RollOffMode`](Sound.md) property.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emitter
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### Sound.RollOffMode

Controls how the volume of a [`Class.Sound`](Sound.md) which is parented to a
[`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md) attenuates (fades out) as the
distance between the listener and parent changes.

This property controls how the volume of a [`Class.Sound`](Sound.md) which is parented
to a [`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md) attenuates (fades out) as the
distance between the listener and parent changes.

For details on the different modes, see [`Enum.RollOffMode`](../enums/RollOffMode.md).

- **Type:** `RollOffMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emitter
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### Sound.SoundGroup

The [`Class.SoundGroup`](SoundGroup.md) that is linked to this [`Class.Sound`](Sound.md).

The [`Class.SoundGroup`](SoundGroup.md) that is linked to this [`Class.Sound`](Sound.md).

- **Type:** `SoundGroup`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Routing
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### Sound.SoundId

Content ID of the sound file to associate with the [`Class.Sound`](Sound.md).

This property is the content ID of the sound file to associate with the
[`Class.Sound`](Sound.md). See [Audio Assets](../../../audio/assets.md) for more
information.

- **Type:** `ContentId`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### Sound.TimeLength

The length of the [`Class.Sound`](Sound.md) in seconds.

The length of the [`Class.Sound`](Sound.md) in seconds. If the [`Class.Sound`](Sound.md) is not
loaded, this value will be `0`.

This property is often used in conjunction with
[`PlaybackSpeed`](Sound.md) to adjust the speed of a sound
so that it lasts for a specific duration.

- **Type:** `double`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** Sound-PlaybackSpeed-TimeLength
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Asset
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** LegacySound

### Sound.TimePosition

Progress of the [`Class.Sound`](Sound.md) in seconds. Can be changed to move the
playback position of the [`Class.Sound`](Sound.md) both before and during playback.

This property reflects the progress of the [`Class.Sound`](Sound.md) in seconds. It
can be changed to move the playback position of the sound both before and
during playback.

As a [`Class.Sound`](Sound.md) is played, [`TimePosition`](Sound.md)
increases at a rate of [`PlaybackSpeed`](Sound.md) per
second. Once [`TimePosition`](Sound.md) reaches
[`TimeLength`](Sound.md), the sound will stop unless it is
[`Looped`](Sound.md).

Note that setting [`TimePosition`](Sound.md) to a value
greater than the length in a looped track will not cause it to wrap
around. If that behavior is desired, consider the following code snippet:

- **Type:** `double`
- **Tags:** NotReplicated
- **Code samples:** Sound-TimePosition, Sound-TimePosition-2
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

### Sound.Volume

The volume of the [`Class.Sound`](Sound.md).

The volume of the [`Class.Sound`](Sound.md). Can be set between `0` and `10` and
defaults to `0.5`.

Note that if the [`Class.Sound`](Sound.md) is a member of a [`Class.SoundGroup`](SoundGroup.md), its
playback volume (but not its [`Volume`](Sound.md) property) will be
influenced by the group's [`Class.SoundGroup.Volume`](SoundGroup.md) property.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Playback
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** LegacySound

## Methods

### Sound:Pause

Pauses playback of the [`Class.Sound`](Sound.md) if it is playing.

This method pauses playback of the [`Class.Sound`](Sound.md) if it is playing, setting
[`Playing`](Sound.md) to `false`. Unlike
[`Stop()`](Sound.md), it does not reset
[`TimePosition`](Sound.md), meaning the sound can be resumed
using [`Resume()`](Sound.md).

- **Code samples:** Sound-Functions
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** LegacySound

**Returns**

- `()`

### Sound:pause

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Sound:Pause()`](Sound.md) which
should be used instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** LegacySound

**Returns**

- `()`

### Sound:Play

Plays the [`Class.Sound`](Sound.md).

This method plays the [`Class.Sound`](Sound.md) and sets
[`TimePosition`](Sound.md) to the last value set by a script
(or `0` if it has not been set), then sets [`Playing`](Sound.md)
to `true`.

- **Code samples:** Sound-Functions
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** LegacySound

**Returns**

- `()`

### Sound:play

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Sound:Play()`](Sound.md) which should
be used instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** LegacySound

**Returns**

- `()`

### Sound:Resume

Resumes the [`Class.Sound`](Sound.md).

This method resumes the [`Class.Sound`](Sound.md) and sets
[`Playing`](Sound.md) to `true`. Does not alter
[`TimePosition`](Sound.md) and thus can be used to resume
playback of a sound paused through [`Pause()`](Sound.md).

- **Code samples:** Sound-Functions
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** LegacySound

**Returns**

- `()`

### Sound:Stop

Stops the [`Class.Sound`](Sound.md).

This method stops the [`Class.Sound`](Sound.md) and sets [`Playing`](Sound.md)
to `false`, then sets [`TimePosition`](Sound.md) to `0`.

- **Code samples:** Sound-Functions
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** LegacySound

**Returns**

- `()`

### Sound:stop

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Sound:Stop()`](Sound.md) which should
be used instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** LegacySound

**Returns**

- `()`

## Events

### Sound.DidLoop

Fires whenever the [`Class.Sound`](Sound.md) loops.

Fires whenever the [`Class.Sound`](Sound.md) loops. Returns `soundId` and
`numOfTimesLooped`, giving the content ID of the sound and the number of
times looped respectively.

When the [`Class.Sound`](Sound.md) is stopped through [`Stop()`](Sound.md), the
looped counter resets meaning the next [`DidLoop`](Sound.md) event
will return `1` for `numOfTimesLooped`.

- **Code samples:** Sound-Looping-2
- **security:** None
- **capabilities:** LegacySound

**Parameters**

- `soundId` (`string`) — The [`SoundId`](Sound.md) of the [`Class.Sound`](Sound.md) that looped.
- `numOfTimesLooped` (`int`) — The number of times the [`Class.Sound`](Sound.md) has looped.

### Sound.Ended

Fires when the [`Class.Sound`](Sound.md) has completed playback and stopped.

Fires when the [`Class.Sound`](Sound.md) has completed playback and stopped. This
event is often used to destroy a sound when it has completed playback:

```
sound:Play()
sound.Ended:Wait()
sound:Destroy()
```

Note that this event will **not** fire for sounds with
[`Looped`](Sound.md) set to `true`, as they continue playing upon
reaching their end. This event will also **not** fire when the sound is
stopped before playback has completed; for this use the
[`Stopped`](Sound.md) event.

- **security:** None
- **capabilities:** LegacySound

**Parameters**

- `soundId` (`string`) — The [`SoundId`](Sound.md) of the [`Class.Sound`](Sound.md) that has ended.

### Sound.Loaded

Fires when the [`Class.Sound`](Sound.md) is loaded.

Fires when the [`Class.Sound`](Sound.md) is loaded.

As this event only fires at the time the sound is loaded, it's recommended
to check the sound's [`IsLoaded`](Sound.md) property prior to
connecting to this event.

- **Code samples:** Sound-Loaded
- **security:** None
- **capabilities:** LegacySound

**Parameters**

- `soundId` (`string`) — The [`SoundId`](Sound.md) of the [`Class.Sound`](Sound.md) that loaded.

### Sound.Paused

Fires whenever the [`Class.Sound`](Sound.md) is paused using
[`Pause()`](Sound.md).

Fires whenever the [`Class.Sound`](Sound.md) is paused using
[`Pause()`](Sound.md).

- **Code samples:** Sound-Functions
- **security:** None
- **capabilities:** LegacySound

**Parameters**

- `soundId` (`string`) — The [`SoundId`](Sound.md) of the [`Class.Sound`](Sound.md) that was paused.

### Sound.Played

Fires whenever the [`Class.Sound`](Sound.md) is played using
[`Play()`](Sound.md).

Fires whenever the [`Class.Sound`](Sound.md) is played using
[`Play()`](Sound.md). This event will **not** fire if the
[`Class.Sound`](Sound.md) is played due to [`PlayOnRemove`](Sound.md)
being set to `true` and the sound being destroyed.

- **Code samples:** Sound-Functions
- **security:** None
- **capabilities:** LegacySound

**Parameters**

- `soundId` (`string`) — The [`SoundId`](Sound.md) of the [`Class.Sound`](Sound.md) that was played.

### Sound.Resumed

Fires when the [`Class.Sound`](Sound.md) is resumed using
[`Resume()`](Sound.md).

Fires when the [`Class.Sound`](Sound.md) is resumed using
[`Resume()`](Sound.md).

- **Code samples:** Sound-Functions
- **security:** None
- **capabilities:** LegacySound

**Parameters**

- `soundId` (`string`) — The [`SoundId`](Sound.md) of the [`Class.Sound`](Sound.md) being resumed.

### Sound.Stopped

Fires when the [`Class.Sound`](Sound.md) is stopped through using
[`Stop()`](Sound.md).

Fires when the [`Class.Sound`](Sound.md) is stopped through using
[`Stop()`](Sound.md). Destroying a sound while it is playing will
not cause this event to fire.

- **Code samples:** Sound-Functions
- **security:** None
- **capabilities:** LegacySound

**Parameters**

- `soundId` (`string`) — The [`SoundId`](Sound.md) of the [`Class.Sound`](Sound.md) that stopped.
