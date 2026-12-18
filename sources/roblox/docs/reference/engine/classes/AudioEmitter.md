---
title: "AudioEmitter"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioEmitter.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioEmitter.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioEmitter
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1dfa31c3e83d530f2a1af299e300d6c6c5e86bca66cf8f690b9a2a874cb13b81
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioEmitter

Emits audio streams into the world.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** audio-wiring---multi-emission

## Description

[`Class.AudioEmitter`](AudioEmitter.md) emits audio streams into the world. It provides a single
**Input** pin that can be connected to by one or more [`Wires`](Wire.md). Any
streams wired to an [`Class.AudioEmitter`](AudioEmitter.md) get broadcasted into the world from
the emitter's parent's position. If the parent is an [`Class.Attachment`](Attachment.md),
[`Class.Camera`](Camera.md), or [`Class.PVInstance`](PVInstance.md), the parent's world-position will be
used. If the parent is not one of these classes, the [`Class.AudioEmitter`](AudioEmitter.md) is
effectively silent.

[`AudioEmitters`](AudioEmitter.md) are heard by
[`AudioListeners`](AudioListener.md) in order to implement 3D spatialization.

## Properties

### AudioEmitter.AcousticSimulationEnabled

Determines whether acoustic simulation should be used for this
[`Class.AudioEmitter`](AudioEmitter.md).

Determines whether sound from this [`Class.AudioEmitter`](AudioEmitter.md) should
automatically implement features of acoustic simulation, such as occlusion
(being muffled through walls), diffraction (bending around corners), and
reverberation (echoing off of walls), when being heard by an
[`AudioListener`](AudioListener.md). Note that
[`Class.AudioListener.AcousticSimulationEnabled`](AudioListener.md) and
[`Class.SoundService.AcousticSimulationEnabled`](SoundService.md) must also be `true` for the
effects to occur.

This property is only visible in the **Properties** window if
[`Class.SoundService.AcousticSimulationEnabled`](SoundService.md) is set to `true`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Simulation
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEmitter.AngleAttenuation

Represents how the perceived volume of the emitted sound changes based on
the angle between a [`Class.AudioListener`](AudioListener.md) and the
[`LookVector`](../datatypes/CFrame.md) associated with the
[`Class.AudioEmitter`](AudioEmitter.md).

Represents a volume-over-angle curve that affects how loudly a
[`Class.AudioListener`](AudioListener.md) will hear the [`Class.AudioEmitter`](AudioEmitter.md), based on the
angle between them and the [`LookVector`](../datatypes/CFrame.md)
associated with the [`Class.AudioEmitter`](AudioEmitter.md).

This property is internal and can't be accessed by scripts; it exists to
support replication. See
[`SetAngleAttenuation()`](AudioEmitter.md) for usage
details.

- **Type:** `BinaryString`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEmitter.AudioInteractionGroup

Controls which [`AudioListeners`](AudioListener.md) are capable of hearing
this [`Class.AudioEmitter`](AudioEmitter.md).

If an [`Class.AudioEmitter`](AudioEmitter.md) and an [`Class.AudioListener`](AudioListener.md) share an
interaction group, then the listener is capable of hearing the emitter.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Interactions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEmitter.DistanceAttenuation

Represents how the perceived volume of the emitted sound changes as the
distance between a [`Class.AudioListener`](AudioListener.md) and the [`Class.AudioEmitter`](AudioEmitter.md)
increases.

Represents a volume-over-distance curve that affects how loudly a
[`Class.AudioListener`](AudioListener.md) will hear the [`Class.AudioEmitter`](AudioEmitter.md), based on the
distance between them.

This property is internal and can't be accessed by scripts; it exists to
support replication. See
[`SetDistanceAttenuation()`](AudioEmitter.md) for
usage details.

- **Type:** `BinaryString`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEmitter.DistanceAttenuationBounds

The minimum and maximum distance range used by the selected
[`DistanceAttenuationMode`](AudioEmitter.md)
preset.

Specifies the [`Datatype.NumberRange`](../datatypes/NumberRange.md) that defines the minimum and maximum
distances for the distance attenuation preset selected by
[`DistanceAttenuationMode`](AudioEmitter.md). The
emitter is at full volume when a [`Class.AudioListener`](AudioListener.md) is within the
minimum distance and fully attenuated at or beyond the maximum distance.
The attenuation curve between these bounds is determined by the chosen
[`Enum.DistanceAttenuationMode`](../enums/DistanceAttenuationMode.md).

Defaults to a [`Datatype.NumberRange`](../datatypes/NumberRange.md) of `[4, 10000]`. This property is
only used when
[`DistanceAttenuationMode`](AudioEmitter.md) is
set to a preset other than [`Enum.DistanceAttenuationMode.Custom`](../enums/DistanceAttenuationMode.md).

- **Type:** `NumberRange`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEmitter.DistanceAttenuationMode

Determines how the volume of this [`Class.AudioEmitter`](AudioEmitter.md) attenuates over
distance.

Determines which formula is used to roll off the perceived volume of this
[`Class.AudioEmitter`](AudioEmitter.md) as the distance from a [`Class.AudioListener`](AudioListener.md)
increases, via [`Enum.DistanceAttenuationMode`](../enums/DistanceAttenuationMode.md).

When set to any value other than [`Enum.DistanceAttenuationMode.Custom`](../enums/DistanceAttenuationMode.md),
[`DistanceAttenuationBounds`](AudioEmitter.md)
defines the minimum and maximum distances for the rolloff, and the custom
curve set by
[`SetDistanceAttenuation()`](AudioEmitter.md) is
ignored. Defaults to [`Enum.DistanceAttenuationMode.Custom`](../enums/DistanceAttenuationMode.md).

- **Type:** `DistanceAttenuationMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEmitter.PositionInstance

The [`Class.Instance`](Instance.md) whose position and orientation is used as the
emitter's position if [`PositionType`](AudioEmitter.md) is
set to [`Enum.EmitterPositionType.Instance`](../enums/EmitterPositionType.md).

This property is only functional when
[`PositionType`](AudioEmitter.md) is set to
[`Enum.EmitterPositionType.Instance`](../enums/EmitterPositionType.md). In that scenario, this property
determines which [`Class.Instance`](Instance.md) will be used to determine the position
of spatial audio emitted by the [`Class.AudioEmitter`](AudioEmitter.md) to be heard by
[`AudioListeners`](AudioListener.md).

If set to an instance without a position or `nil`, the
[`Class.AudioEmitter`](AudioEmitter.md) will not be heard.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEmitter.PositionType

Determines how the [`Class.AudioEmitter`](AudioEmitter.md) determines its 3D location.

The method by which the [`Class.AudioEmitter`](AudioEmitter.md) determines its 3D location
(the point from which audio can be heard by any nearby
[`AudioListeners`](AudioListener.md)). Defaults to
[`Enum.EmitterPositionType.Parent`](../enums/EmitterPositionType.md).

- **Type:** `EmitterPositionType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Emission
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioEmitter.SimulationFidelity

Controls how detailed the audio simulation should be for this
[`Class.AudioEmitter`](AudioEmitter.md).

Controls how detailed the audio simulation should be for this
[`Class.AudioEmitter`](AudioEmitter.md), similar to [`Class.MeshPart.CollisionFidelity`](MeshPart.md) or
[`Class.MeshPart.RenderFidelity`](MeshPart.md).

[`AudioEmitters`](AudioEmitter.md) and
[`AudioListeners`](AudioListener.md) which disagree on the necessary level
of detail will use the less-detailed option.

- **Type:** `AudioSimulationFidelity`
- **Tags:** Deprecated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Simulation
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioEmitter:GetAngleAttenuation

Gets the angle attenuation curve that the [`Class.AudioEmitter`](AudioEmitter.md) is using,
or an empty table if it's using the default curve.

Returns a table mapping angle to volume. Keys are numbers between `0` and
`180` (inclusive), while values are numbers between `0` and `1`
(inclusive) describing how volume attenuates depending on direction. This
method returns an empty table if the default angle attenuation curve is
being used.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `Dictionary` — Table mapping angle to volume, as described above.

### AudioEmitter:GetAudibilityFor

Calculates how audible this emitter is for a particular
[`Class.AudioListener`](AudioListener.md).

Calculates how audible this emitter is for a particular
[`Class.AudioListener`](AudioListener.md). The resulting volume, ranging from `0` to `1`,
accounts for distance and angle attenuation on both the emitter and
listener.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `listener` (`AudioListener`) — The [`Class.AudioListener`](AudioListener.md) to calculate audibility for.

**Returns**

- `float` — A number between `0` and `1` representing the combined volume after distance and angle attenuation.

### AudioEmitter:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioEmitter`](AudioEmitter.md) has one "Input" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioEmitter:GetDistanceAttenuation

Gets the distance attenuation curve that the [`Class.AudioEmitter`](AudioEmitter.md) is
using, or an empty table if it's using the default curve.

Returns a table mapping distance to volume. Keys are numbers greater than
or equal to 0, while values are numbers between 0 and 1 (inclusive)
describing how volume attenuates over distance. This method returns an
empty table if the default distance attenuation curve is being used.

Note that this method always returns the custom curve set by
[`SetDistanceAttenuation()`](AudioEmitter.md),
regardless of the current
[`DistanceAttenuationMode`](AudioEmitter.md)
setting. When a preset mode is active, the custom curve is not used for
attenuation and this return value may not reflect the active rolloff
behavior.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `Dictionary` — A table mapping distance to volume, as described above.

### AudioEmitter:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioEmitter`](AudioEmitter.md), this is `Input` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioEmitter:GetInteractingListeners

Lists all [`AudioListeners`](AudioListener.md) that are capable of hearing
this emitter.

Returns an array of [`AudioListeners`](AudioListener.md) that share an
[`AudioInteractionGroup`](AudioEmitter.md) with the
emitter.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<AudioListener>` — An array of [`AudioListeners`](AudioListener.md).

### AudioEmitter:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioEmitter`](AudioEmitter.md), there are none.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioEmitter:SetAngleAttenuation

Sets the angle attenuation curve that the [`Class.AudioEmitter`](AudioEmitter.md) should use,
or uses a constant curve of volume `1` if none is provided.

Sets a volume-over-angle curve that affects how loudly a
[`Class.AudioListener`](AudioListener.md) will hear the [`Class.AudioEmitter`](AudioEmitter.md), based on the
angle between them and the [`LookVector`](../datatypes/CFrame.md)
associated with the [`Class.AudioEmitter`](AudioEmitter.md). Use this to model directional
audio sources — for example, making an avatar's voice project more
strongly in front of them, or having a monster's growl serve as a gameplay
cue that it is facing the player.

The curve is represented by a table mapping angle keys to volume values.
Keys are expected to be unique numbers between `0` and `180` (inclusive),
while values are expected to be numbers between `0` and `1` (inclusive).
Tables containing up to 400 key-value pairs are supported.

The volume of the [`Class.AudioEmitter`](AudioEmitter.md) from the perspective of a
[`Class.AudioListener`](AudioListener.md) at an angle `a` is determined by linearly
interpolating between the volume levels for the points on the curve whose
angle values are directly above and below `a`. If there is either no point
below `a` or no point above `a`, the volume level of the other point is
chosen. Essentially, the curve is a sequence of points connected by
straight lines, and beyond its left and right endpoints the curve extends
outward at their respective volume levels.

This volume will be multiplied with the volumes from all other attenuation
curves (including the ones on the receiving [`Class.AudioListener`](AudioListener.md)) to
obtain the final audibility.

If the table is empty or `nil`, the [`Class.AudioEmitter`](AudioEmitter.md) defaults to using
an angle attenuation curve with the constant volume value of `1`.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `curve` (`Dictionary`) — A table mapping angle to volume. Keys are numbers between `0` and `180`, values are numbers between `0` and `1`.

**Returns**

- `()`

### AudioEmitter:SetDistanceAttenuation

Sets the distance attenuation curve that the [`Class.AudioEmitter`](AudioEmitter.md) should
use, or uses an inverse rolloff curve if none is provided.

Sets a volume-over-distance curve that affects how loudly a
[`Class.AudioListener`](AudioListener.md) will hear the [`Class.AudioEmitter`](AudioEmitter.md), based on the
distance between them. This curve is only used for attenuation when
[`DistanceAttenuationMode`](AudioEmitter.md) is
set to [`Enum.DistanceAttenuationMode.Custom`](../enums/DistanceAttenuationMode.md).

The curve is represented by a table mapping distance keys to volume
values. Keys are expected to be unique numbers greater than or equal to 0,
while values are expected to be numbers between 0 and 1 (inclusive).
Tables containing up to 400 key-value pairs are supported.

The volume of the [`Class.AudioEmitter`](AudioEmitter.md) from the perspective of a
[`Class.AudioListener`](AudioListener.md) at a distance `d` is determined by linearly
interpolating between the volume levels for the points on the curve whose
distance values are directly above and below `d`. If there is either no
point below `d` or no point above `d`, the volume level of the other point
is chosen. Essentially, the curve is a sequence of points connected by
straight lines, and beyond its left and right endpoints the curve extends
outward infinitely at their respective volume levels.

This volume will be multiplied with the volumes from all other attenuation
curves (including the ones on the receiving [`Class.AudioListener`](AudioListener.md)) to
obtain the final audibility.

If the table is empty or `nil`, the [`Class.AudioEmitter`](AudioEmitter.md) defaults to using
a distance attenuation curve determined by the inverse-square law.

- **Tags:** CustomLuaState
- **Code samples:** audio-wiring---custom-distance-attenuation
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `curve` (`Dictionary`) — A table mapping distance to volume. Keys are numbers greater than or equal to `0`, values are numbers between `0` and `1`.

**Returns**

- `()`

## Events

### AudioEmitter.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioEmitter`](AudioEmitter.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioEmitter`](AudioEmitter.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioEmitter`](AudioEmitter.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioEmitter`](AudioEmitter.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
