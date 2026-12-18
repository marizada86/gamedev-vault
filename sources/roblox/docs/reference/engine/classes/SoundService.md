---
title: "SoundService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SoundService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SoundService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SoundService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7413b1d44b2c213bc88b1354a50d08a49d9504f900e5af33d37cb6fe5647f660
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SoundService

A service that determines various aspects of how the audio engine works. Most
of its properties affect how [`Sounds`](Sound.md) play in the experience.

- **Kind:** class
- **Memory category:** Internal
- **Inherits:** Instance
- **Tags:** NotCreatable, Service
- **Code samples:** SoundService-Reverb-System

## Description

A service that determines various aspects of how the audio engine works. Most
of its properties affect how [`Sounds`](Sound.md) play in the experience,
while others affect the behavior of instances in the advanced audio system
such as [`AudioPlayers`](AudioPlayer.md) and
[`AudioEmitters`](AudioEmitter.md).

[`Class.SoundService`](SoundService.md) is also often used to store
[`SoundGroups`](SoundGroup.md), although this is not mandatory for groups to
work.

## Properties

### SoundService.AcousticSimulationEnabled

Determines whether acoustic simulation is enabled globally in the advanced
audio system.

Determines at a global level whether sound from
[`AudioEmitters`](AudioEmitter.md) and
[`AudioListeners`](AudioListener.md) should automatically implement
features of acoustic simulation, such as occlusion (being muffled through
walls), diffraction (bending around corners), and reverberation (echoing
off of walls).

If set to `false`, these instances will not simulate these features,
regardless of their individual
[`AcousticSimulationEnabled`](AudioEmitter.md)
settings.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### SoundService.AmbientReverb

The ambient sound environment preset applied to all [`Sounds`](Sound.md).

A reverb preset that should be applied to all [`Sounds`](Sound.md) in the
experience.

Each [`Enum.ReverbType`](../enums/ReverbType.md) option for this property corresponds to a preset
available in the FMOD sound engine. For example, when
[`AmbientReverb`](SoundService.md) is set to
[`Enum.ReverbType.Hangar`](../enums/ReverbType.md), [`Sounds`](Sound.md) will have reverb applied to
simulate being in a large enclosed space.

Note that this only affects [`Sounds`](Sound.md) and **not** instances in
the advanced audio system such as [`AudioPlayers`](AudioPlayer.md) and
[`AudioEmitters`](AudioEmitter.md). See [`Class.AudioReverb`](AudioReverb.md) for a way to
apply reverb in that system.

- **Type:** `ReverbType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### SoundService.CharacterSoundsUseNewApi

Determines whether the default character sounds will use instances in the
advanced audio system vs. [`Sounds`](Sound.md).

Determines which set of instances core scripts will use to create default
character sounds. If set to [`Enum.RolloutState.Enabled`](../enums/RolloutState.md), it will use
instances in the advanced audio system such as
[`AudioPlayers`](AudioPlayer.md) and [`AudioEmitters`](AudioEmitter.md).
If set to [`Enum.RolloutState.Disabled`](../enums/RolloutState.md), it will use instances in the
legacy sound system such as [`Sounds`](Sound.md).

- **Type:** `RolloutState`
- **security:** `{"read":"None","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### SoundService.DefaultListenerLocation

Determines where (if anywhere) to place an [`Class.AudioListener`](AudioListener.md) by
default.

Determines where to place an [`Class.AudioListener`](AudioListener.md) by default. The
[`Class.AudioListener`](AudioListener.md) will automatically be wired to a
[`Class.AudioDeviceOutput`](AudioDeviceOutput.md) and will have an empty
[`Class.AudioListener.InteractionGroup`](AudioListener.md) set.

See [`Enum.ListenerLocation`](../enums/ListenerLocation.md) for detailed descriptions of each option.

- **Type:** `ListenerLocation`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Listening
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio, PluginOrOpenCloud

### SoundService.DistanceFactor

The number of studs to be considered a meter by [`Class.SoundService`](SoundService.md) when
simulating the Doppler effect for [`Sounds`](Sound.md).

The number of studs to be considered a meter by [`Class.SoundService`](SoundService.md) when
simulating the Doppler effect for [`Sounds`](Sound.md). This impacts any
[`Class.Sound`](Sound.md) parented to a [`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md).

By default, this property is `3.33`, meaning that a meter is considered
3.33 studs for the purposes of simulating the Doppler effect. The greater
the [`DistanceFactor`](SoundService.md), the faster the
listener has to travel relative to [`Sounds`](Sound.md) in order to
experience the same Doppler shift.

It's recommended that you only change this property if the objects in your
experience are scaled differently from what they represent. For example,
if your character is meant to be very small (but is normal-sized in the
engine), you may want to increase [`Class.SoundService.DistanceFactor`](SoundService.md).

Note that this does not impact the behavior of instances in the advanced
audio system, such as [`Class.AudioPlayer`](AudioPlayer.md) or [`Class.AudioEmitter`](AudioEmitter.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### SoundService.DopplerScale

Degree to which the pitch of a [`Class.Sound`](Sound.md) varies due to the Doppler
effect.

This property determines the degree to which the pitch of a [`Class.Sound`](Sound.md)
varies due to the Doppler effect. This impacts any [`Class.Sound`](Sound.md) parented
to a [`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md).

The Doppler effect is a phenomenon whereby the pitch of a sound changes as
the source and observer of the sound move further away or closer together,
which is stronger the more quickly they are moving. Increasing
[`Class.SoundService.DopplerScale`](SoundService.md) exaggerates the impact of this effect,
whereas decreasing it minimizes it. By default, the value of this property
is `1`.

Note that this does not impact the behavior of instances in the advanced
audio system, such as [`Class.AudioPlayer`](AudioPlayer.md) or [`Class.AudioEmitter`](AudioEmitter.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### SoundService.ListenerCFrame

The [`Datatype.CFrame`](../datatypes/CFrame.md) that is used as the listener's position if
[`ListenerType`](SoundService.md) is set to
[`Enum.ListenerType.CFrame`](../enums/ListenerType.md).

This property is only functional when
[`ListenerType`](SoundService.md) is set to
[`Enum.ListenerType.CFrame`](../enums/ListenerType.md). In that scenario, this property determines the
world space position from which 3D [`Sounds`](Sound.md) are heard by the
player.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Listening
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### SoundService.ListenerObject

The [`Class.Instance`](Instance.md) whose translation or coordinate frame is used as the
listener's position if [`ListenerType`](SoundService.md) is
set to [`Enum.ListenerType.ObjectPosition`](../enums/ListenerType.md) or
[`Enum.ListenerType.ObjectCFrame`](../enums/ListenerType.md).

This property is only functional when
[`ListenerType`](SoundService.md) is set to
[`Enum.ListenerType.ObjectPosition`](../enums/ListenerType.md) or [`Enum.ListenerType.ObjectCFrame`](../enums/ListenerType.md). In
that scenario, this property determines which [`Class.Instance`](Instance.md) will be
used to determine the position from which 3D [`Sounds`](Sound.md) are
heard by the player. This property can only be set to
[`Instances`](Instance.md) with a position, such as a [`Class.BasePart`](BasePart.md) or
an [`Class.Attachment`](Attachment.md). If it is set to `nil`, 3D [`Sounds`](Sound.md) will
not be heard by the player.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Listening
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### SoundService.ListenerType

The current listener type used by 3D [`Sounds`](Sound.md) to determine
where they will be heard from.

The listener type for any 3D [`Sounds`](Sound.md) in the experience,
effectively the point from which 3D [`Class.Sound`](Sound.md) audio in the experience
is heard by the player. For [`Sounds`](Sound.md) parented to a
[`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md), the listener influences the volume
and left/right balance of a playing sound. By default, this listener is
set to [`Class.Workspace.CurrentCamera`](Workspace.md).

Note that this does not affect the listener location when using the
advanced audio system; see [`Class.AudioListener`](AudioListener.md) for a way to set the
listener location within that system.

This property may not yet be enabled for all creators. Until full rollout,
use [`Class.SoundService:GetListener()`](SoundService.md) and
[`Class.SoundService:SetListener()`](SoundService.md) instead.

- **Type:** `ListenerType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Listening
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### SoundService.RespectFilteringEnabled

Sets whether [`Class.Sound`](Sound.md) playback from a client will replicate to the
server.

This property determines whether [`Class.Sound`](Sound.md) playback is replicated from
the client to the server, and therefore from the server. In other words,
when a [`Class.LocalScript`](LocalScript.md) calls [`Play()`](Sound.md) and this
property is `true`, the sound will only play on the respective client. If
this property is `false`, other clients will also hear the sound.

Default is `true`, meaning filtering is enabled.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### SoundService.RolloffScale

Determines how fast the volume of a [`Class.Sound`](Sound.md) attenuates beyond its
[`Class.Sound.RollOffMinDistance`](Sound.md).

Determines how fast the volume of a spatialized [`Class.Sound`](Sound.md) attenuates.
This impacts any [`Class.Sound`](Sound.md) parented to a [`Class.BasePart`](BasePart.md) or
[`Class.Attachment`](Attachment.md).

A higher [`RolloffScale`](SoundService.md) means the volume
of a [`Class.Sound`](Sound.md) will attenuate more rapidly as the distance between the
listener and the [`Sound`](Sound.md) grows. More precisely, the volume of
the [`Class.Sound`](Sound.md) will still start attenuating at a distance equal to
[`Class.Sound.RollOffMinDistance`](Sound.md), but the attenuation curve will be
steeper or more gradual based on the value of
[`RolloffScale`](SoundService.md). Note that the
[`Class.Sound`](Sound.md) will still be inaudible past its the
[`Class.Sound.RollOffMaxDistance`](Sound.md) regardless of the value of
[`Class.SoundService.RolloffScale`](SoundService.md).

Note that this property does not affect the behavior of instances in the
advanced audio system, such as [`Class.AudioEmitter`](AudioEmitter.md). See
[`Class.AudioEmitter:SetDistanceAttenuation`](AudioEmitter.md) for a way to apply custom
attenuation in that system.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### SoundService.VolumetricAudio

Determines whether certain spatialized [`Sounds`](Sound.md) emit
volumetrically, throughout the space of their parent object.

Determines whether any [`Sounds`](Sound.md) parented to a [`Class.Part`](Part.md)
emit volumetrically. If set to [`Enum.VolumetricAudio.Enabled`](../enums/VolumetricAudio.md), the
[`Class.Sound`](Sound.md) will simulate being emitted from every point in the interior
of the [`Class.Part`](Part.md). If set to [`Enum.VolumetricAudio.Disabled`](../enums/VolumetricAudio.md), the
[`Class.Sound`](Sound.md) will only emit from a single point in the center of the
[`Class.Part`](Part.md).

Note that this does not impact [`Sounds`](Sound.md) parented to other
objects, such as [`Attachments`](Attachment.md) or
[`MeshParts`](MeshPart.md). This also does not impact the behavior of
instances in the advanced audio system such as [`Class.AudioEmitter`](AudioEmitter.md).

- **Type:** `VolumetricAudio`
- **Tags:** NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### SoundService:GetListener

Returns the current listener type used by [`Sounds`](Sound.md), as well as
what that listener is currently set to.

Returns the current listener type used by [`Sounds`](Sound.md) and what
object or position that listener is currently set to. This is the point
from which [`Class.Sound`](Sound.md) audio in the experience is heard by the player.
By default, the listener is set to [`Class.Workspace.CurrentCamera`](Workspace.md). The
listener can be changed using
[`SetListener()`](SoundService.md).

Note that this does not affect the listener location when using the
advanced audio system. See [`Class.AudioListener`](AudioListener.md) for a way to set the
listener location in that system.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `Tuple` — A table containing two results. The first result is the listener's [`Enum.ListenerType`](../enums/ListenerType.md) and the second result is dependent on that type: <table>       <thead> 	  <tr> 	      <th>Listener Type</th> 	      <th>Description</th> 	  </tr>       </thead>       <tbody> 	  <tr> 	      <td><code>Enum.ListenerType.Camera</code></td> 	      <td>Does not return a listener object as <code>Class.Workspace.CurrentCamera|CurrentCamera</code> is always used.</td> 	  </tr> 	  <tr> 	      <td><code>Enum.ListenerType.CFrame</code></td> 	      <td>Returns the <code>Datatype.CFrame</code> used in <code>Class.SoundService:SetListener()|SetListener()</code>.</td> 	  </tr> 	  <tr> 	      <td><code>Enum.ListenerType.ObjectPosition</code></td> 	      <td>Returns the <code>Class.BasePart</code> used in <code>Class.SoundService:SetListener()|SetListener()</code>.</td> 	  </tr> 	  <tr> 	      <td><code>Enum.ListenerType.ObjectCFrame</code></td> 	      <td>Returns the <code>Class.BasePart</code> used in <code>Class.SoundService:SetListener()|SetListener()</code>.</td> 	  </tr>       </tbody> </table>

### SoundService:GetMixerTime

Returns a number in seconds which increases as the audio engine mixes.

Returns a number in seconds that increases as the audio engine produces
output. Because this clock is derived from the number of audio samples the
mixer has processed, it is stable, sample-accurate, and monotonically
increasing, which makes it suitable for scheduling audible changes at
precise moments.

Use this value as the basis for the `atTime` argument of methods that
support scheduling playback to begin or end at an exact point in the
future, such as [`Play()`](AudioPlayer.md) and
[`Stop()`](AudioPlayer.md). Those methods expect times derived from
[`GetMixerTime()`](SoundService.md).

Note, [`GetMixerTime()`](SoundService.md) starts at an
arbitrary value, and can differ between machines. It is not suitable for
synchronizing audio across sessions or networks.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `double` — A number in seconds. This value is stable, sample-accurate, and monotonically-increasing. It's intended to be used for scheduling audible changes at precise times.

### SoundService:OpenAttenuationCurveEditor

Opens the attenuation curve editor in Studio for the provided
[`Class.AudioEmitter`](AudioEmitter.md) or [`Class.AudioListener`](AudioListener.md) instances.

Opens the attenuation curve editor in Studio for the provided
[`Class.AudioEmitter`](AudioEmitter.md) or [`Class.AudioListener`](AudioListener.md) instances.

- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `selectedCurveObjects` (`Instances`) — A list of [`AudioEmitters`](AudioEmitter.md) or [`AudioListeners`](AudioListener.md).

**Returns**

- `()`

### SoundService:OpenDirectionalCurveEditor

Opens the directional curve editor in Studio for the provided
[`Class.AudioEmitter`](AudioEmitter.md) or [`Class.AudioListener`](AudioListener.md) instances.

Opens the directional curve editor in Studio for the provided
[`Class.AudioEmitter`](AudioEmitter.md) or [`Class.AudioListener`](AudioListener.md) instances. This method is
intended for use by Studio plugins that need to programmatically surface
the editor, in the same way a user would open it from the Properties
window.

- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `selectedCurveObjects` (`Instances`) — A list of [`AudioEmitters`](AudioEmitter.md) or [`AudioListeners`](AudioListener.md).

**Returns**

- `()`

### SoundService:PlayLocalSound

Plays a copy of a [`Class.Sound`](Sound.md) locally, such that it will only be heard
by the client calling this method.

Plays a copy of a [`Class.Sound`](Sound.md) locally. The [`Class.Sound`](Sound.md) will only be
heard by the client calling this method, regardless of where it's parented
to.

Some properties of the [`Class.Sound`](Sound.md) will be carried over into the copy.
These include its [`Class.Sound.Volume`](Sound.md), [`Class.Sound.TimePosition`](Sound.md),
[`Class.Sound.PlaybackSpeed`](Sound.md), and any spatialization and effects that are
applied to it, including through [`SoundGroups`](Sound.md).
Properties that do not affect the copy include [`Class.Sound.Looped`](Sound.md) and
[`Class.SoundService.AmbientReverb`](SoundService.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `sound` (`Instance`) — The [`Class.Sound`](Sound.md) to be played.

**Returns**

- `()`

### SoundService:SetListener

Sets the listener used by [`Sounds`](Sound.md).

Sets the listener type for any [`Sounds`](Sound.md) in the experience,
which defines the point from which [`Class.Sound`](Sound.md) audio in the experience
is heard by the player. For [`Sounds`](Sound.md) parented to a
[`Class.BasePart`](BasePart.md) or [`Class.Attachment`](Attachment.md), the listener influences the volume
and left/right balance of a playing sound. By default, this listener is
set to [`Class.Workspace.CurrentCamera`](Workspace.md).

Note that this does not affect the listener location when using the
advanced audio system. See [`Class.AudioListener`](AudioListener.md) for a way to set the
listener location in that system.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `listenerType` (`ListenerType`) — The [`Enum.ListenerType`](../enums/ListenerType.md) of the listener.
- `listener` (`Tuple`) — Dependent on the [`Enum.ListenerType`](../enums/ListenerType.md). Use a [`Class.BasePart`](BasePart.md) for [`Enum.ListenerType.ObjectPosition`](../enums/ListenerType.md) or [`Enum.ListenerType.ObjectCFrame`](../enums/ListenerType.md), a [`Datatype.CFrame`](../datatypes/CFrame.md) for [`Enum.ListenerType.CFrame`](../enums/ListenerType.md), or `nil` for [`Enum.ListenerType.Camera`](../enums/ListenerType.md).

**Returns**

- `()`
