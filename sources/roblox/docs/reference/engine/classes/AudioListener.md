---
title: "AudioListener"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AudioListener.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AudioListener.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AudioListener
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 35fdd56f64dc858ee0181628a1c41ba8a7df33aecf7b5a17067bb6b88d1f9abe
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AudioListener

Records an audio stream from its surrounding
[`AudioEmitters`](AudioEmitter.md) in the 3D world.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** audio-wiring---camera-listener

## Description

[`Class.AudioListener`](AudioListener.md) records an audio stream from its surrounding
[`AudioEmitters`](AudioEmitter.md) in the 3D world. It provides a single
**Output** pin which can be connected to other pins via [`Wires`](Wire.md). If
the parent is an [`Class.Attachment`](Attachment.md), [`Class.Camera`](Camera.md), or [`Class.PVInstance`](PVInstance.md),
the parent's world [`Datatype.CFrame`](../datatypes/CFrame.md) will be used for listening. If the parent
is not one of these classes, the [`Class.AudioListener`](AudioListener.md) effectively hears
nothing.

## Properties

### AudioListener.AcousticSimulationEnabled

Determines whether acoustic simulation should be used for this
[`Class.AudioListener`](AudioListener.md).

Determines whether sound being heard by this [`Class.AudioListener`](AudioListener.md) should
automatically implement features of acoustic simulation, such as occlusion
(being muffled through walls), diffraction (bending around corners), and
reverberation (echoing off of walls), when being sourced from an
[`AudioEmitter`](AudioEmitter.md). Note that
[`Class.AudioEmitter.AcousticSimulationEnabled`](AudioEmitter.md) and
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

### AudioListener.AngleAttenuation

Represents how the perceived volume of the emitted sound changes based on
the angle between a [`Class.AudioEmitter`](AudioEmitter.md) and the
[`LookVector`](../datatypes/CFrame.md) associated with the
[`Class.AudioListener`](AudioListener.md).

Represents a volume-over-angle curve that affects how loudly a
[`Class.AudioListener`](AudioListener.md) will hear the [`Class.AudioEmitter`](AudioEmitter.md), based on the
angle between them and the [`LookVector`](../datatypes/CFrame.md)
associated with the [`Class.AudioListener`](AudioListener.md).

This property is internal and can't be accessed by scripts; it exists to
support replication. See
[`SetAngleAttenuation()`](AudioListener.md) for
usage details.

- **Type:** `BinaryString`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Listening
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioListener.AudioInteractionGroup

Controls which [`AudioEmitters`](AudioEmitter.md) are audible to this
[`Class.AudioListener`](AudioListener.md).

Controls which [`AudioEmitters`](AudioEmitter.md) are audible to this
[`Class.AudioListener`](AudioListener.md). Emitters that share an interaction group can be
heard by this Listener.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Interactions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioListener.DistanceAttenuation

Represents how the perceived volume of emitted sounds change as the
distance between [`AudioEmitters`](AudioEmitter.md) and the
[`Class.AudioListener`](AudioListener.md) increases.

Represents a volume-over-distance curve that affects how loudly the
[`Class.AudioListener`](AudioListener.md) hears any [`AudioEmitters`](AudioEmitter.md), based
on the distance between them.

This property is internal and can't be accessed by scripts; it exists to
support replication. See
[`SetDistanceAttenuation()`](AudioListener.md)
for usage details.

- **Type:** `BinaryString`
- **security:** `{"read":"RobloxEngineSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Listening
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioListener.PositionInstance

The [`Class.Instance`](Instance.md) whose position and orientation is used as the
listener's position if [`PositionType`](AudioListener.md) is
set to [`Enum.ListenerPositionType.Instance`](../enums/ListenerPositionType.md).

This property is only functional when
[`PositionType`](AudioListener.md) is set to
[`Enum.ListenerPositionType.Instance`](../enums/ListenerPositionType.md). In that scenario, this property
determines which [`Class.Instance`](Instance.md) will be used to determine the position
of the [`Class.AudioListener`](AudioListener.md) when hearing spatial audio from
[`AudioEmitters`](AudioEmitter.md).

If set to an instance without a position or `nil`, the
[`Class.AudioListener`](AudioListener.md) will not hear anything.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Listening
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioListener.PositionType

Determines how the [`Class.AudioListener`](AudioListener.md) determines its 3D location.

The method by which the [`Class.AudioListener`](AudioListener.md) determines its 3D location
(the point from which any nearby [`AudioEmitters`](AudioEmitter.md) can be
heard). Defaults to [`Enum.ListenerPositionType.Parent`](../enums/ListenerPositionType.md).

- **Type:** `ListenerPositionType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Listening
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

### AudioListener.SimulationFidelity

Controls how detailed the audio simulation should be for this
[`Class.AudioListener`](AudioListener.md).

Controls how detailed the audio simulation should be for this
[`Class.AudioListener`](AudioListener.md), similar to [`Class.MeshPart.CollisionFidelity`](MeshPart.md) or
[`Class.MeshPart.RenderFidelity`](MeshPart.md).

[`AudioListeners`](AudioListener.md) and
[`AudioEmitters`](AudioEmitter.md) which disagree on the necessary level
of detail will use the less-detailed option.

- **Type:** `AudioSimulationFidelity`
- **Tags:** Deprecated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Simulation
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Audio

## Methods

### AudioListener:GetAngleAttenuation

Gets the angle attenuation curve that the [`Class.AudioListener`](AudioListener.md) is using,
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

### AudioListener:GetAudibilityFor

Calculates how audible an [`Class.AudioEmitter`](AudioEmitter.md) is for this listener

Calculates how audible an [`Class.AudioEmitter`](AudioEmitter.md) is for this listener. The
resulting volume, ranging from `0` to `1`, accounts for distance and angle
attenuation on both the emitter and listener. Use this to drive game logic
that depends on perceived loudness, such as proximity UI indicators or
mechanics that scale with how clearly a sound source is heard.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `emitter` (`AudioEmitter`) — The [`Class.AudioEmitter`](AudioEmitter.md) whose audibility should be calculated relative to this listener.

**Returns**

- `float` — A number between 0 and 1 representing the combined volume after distance and angle attenuation from both the emitter and listener.

### AudioListener:GetConnectedWires

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin.

Returns an array of [`Wires`](Wire.md) that are connected to the specified
pin. [`Class.AudioListener`](AudioListener.md) has one "Output" pin.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `pin` (`string`) — An input or output pin on this instance

**Returns**

- `List<Wire>` — An array of [`Wires`](Wire.md)

### AudioListener:GetDistanceAttenuation

Gets the distance attenuation curve that the [`Class.AudioListener`](AudioListener.md) is
using, or an empty table if it's using the default curve.

Returns a table mapping distance to volume. Keys are numbers greater than
or equal to 0, while values are numbers between 0 and 1 (inclusive)
describing how volume attenuates over distance. This method returns an
empty table if the default distance attenuation curve is being used.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `Dictionary` — A table mapping distance keys to volume values, or an empty table if the default curve is being used.

### AudioListener:GetInputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.TargetName`](Wire.md)
to connect to this instance via its [`Class.Wire.TargetInstance`](Wire.md) property.

For [`Class.AudioListener`](AudioListener.md), there are none.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioListener:GetInteractingEmitters

Lists all [`AudioEmitters`](AudioEmitter.md) that this listener is capable
of hearing.

Returns an array of [`AudioEmitters`](AudioEmitter.md) that share an
[`AudioInteractionGroup`](AudioListener.md) with the
listener.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<AudioEmitter>` — An array of [`AudioEmitters`](AudioEmitter.md) that share an [`AudioInteractionGroup`](AudioListener.md) with this listener.

### AudioListener:GetOutputPins

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

Gets the list of pins that [`Class.Wire`](Wire.md) can use in [`Class.Wire.SourceName`](Wire.md)
to connect to this instance via its [`Class.Wire.SourceInstance`](Wire.md) property.

For [`Class.AudioListener`](AudioListener.md), this is `Output` only.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Returns**

- `List<string>` — An array of strings representing valid pin names.

### AudioListener:SetAngleAttenuation

Sets the angle attenuation curve that the [`Class.AudioListener`](AudioListener.md) should
use, or uses a constant curve of volume `1` if none is provided.

Sets a volume-over-angle curve that affects how loudly a
[`Class.AudioListener`](AudioListener.md) will hear the [`Class.AudioEmitter`](AudioEmitter.md), based on the
angle between them and the [`LookVector`](../datatypes/CFrame.md)
associated with the [`Class.AudioListener`](AudioListener.md).

The curve is represented by a table mapping angle keys to volume values.
Keys are expected to be unique numbers between `0` and `180` (inclusive),
while values are expected to be numbers between `0` and `1` (inclusive).
Tables containing up to 400 key-value pairs are supported.

The volume of a [`Class.AudioEmitter`](AudioEmitter.md) from the perspective of the
[`Class.AudioListener`](AudioListener.md) at an angle `a` is determined by linearly
interpolating between the volume levels for the points on the curve whose
angle values are directly above and below `a`. If there is either no point
below `a` or no point above `a`, the volume level of the other point is
chosen. Essentially, the curve is a sequence of points connected by
straight lines, and beyond its left and right endpoints the curve extends
outward at their respective volume levels.

This volume will be multiplied with the volumes from all other attenuation
curves (including the ones on the sending [`Class.AudioEmitter`](AudioEmitter.md)) to obtain
the final audibility.

If the table is empty or `nil`, the [`Class.AudioListener`](AudioListener.md) defaults to
using an angle attenuation curve with the constant volume value of `1`.

- **Tags:** CustomLuaState
- **Code samples:** audio-wiring---directional-listener
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `curve` (`Dictionary`) — A table mapping angle keys (0 to 180) to volume values (0 to 1), or an empty/nil table to use the default constant volume of 1.

**Returns**

- `()`

### AudioListener:SetDistanceAttenuation

Sets the distance attenuation curve that the [`Class.AudioListener`](AudioListener.md) should
use, or uses an inverse rolloff curve if none is provided.

Sets a volume-over-distance curve that affects how loudly the
[`Class.AudioListener`](AudioListener.md) will hear any [`AudioEmitters`](AudioEmitter.md),
based on the distance between them. This is useful when you want a
particular listener to have an extended or shortened hearing range — for
example, a character with enhanced hearing — without modifying the
emitting [`Class.AudioEmitter`](AudioEmitter.md) or separating emitters and listeners into
different interaction groups.

The curve is represented by a table mapping distance keys to volume
values. Keys are expected to be unique numbers greater than or equal to 0,
while values are expected to be numbers between 0 and 1 (inclusive).
Tables containing up to 400 key-value pairs are supported.

The volume of a [`Class.AudioEmitter`](AudioEmitter.md) from the perspective of the
[`Class.AudioListener`](AudioListener.md) at a distance `d` is determined by linearly
interpolating between the volume levels for the points on the curve whose
distance values are directly above and below `d`. If there is either no
point below `d` or no point above `d`, the volume level of the other point
is chosen. Essentially, the curve is a sequence of points connected by
straight lines, and beyond its left and right endpoints the curve extends
outward infinitely at their respective volume levels.

This volume will be multiplied with the volumes from all other attenuation
curves (including the ones on the sending [`Class.AudioEmitter`](AudioEmitter.md)) to obtain
the final audibility.

If the table is empty or `nil`, the [`Class.AudioListener`](AudioListener.md) defaults to
applying a constant volume of 1 everywhere.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Audio

**Parameters**

- `curve` (`Dictionary`) — A table mapping distance keys (greater than or equal to 0) to volume values (0 to 1), or an empty/nil table to use the default constant volume of 1 everywhere.

**Returns**

- `()`

## Events

### AudioListener.WiringChanged

Fires when another instance is connected to or disconnected from the
[`Class.AudioListener`](AudioListener.md) via a [`Class.Wire`](Wire.md).

Event that fires after a [`Class.Wire`](Wire.md) becomes connected or disconnected,
and that [`Class.Wire`](Wire.md) is now or was previously connected to a pin on the
[`Class.AudioListener`](AudioListener.md) and to some other wirable instance.

- **security:** None
- **capabilities:** Audio

**Parameters**

- `connected` (`boolean`) — Whether the instance got connected or disconnected.
- `pin` (`string`) — The pin on the [`Class.AudioListener`](AudioListener.md) that the [`Class.Wire`](Wire.md) targets.
- `wire` (`Wire`) — The [`Class.Wire`](Wire.md) between the [`Class.AudioListener`](AudioListener.md) and the other instance.
- `instance` (`Instance`) — The other instance that is or was connected through the [`Class.Wire`](Wire.md).
