---
title: "HapticEffect"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/HapticEffect.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/HapticEffect.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/HapticEffect
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 100e774541ad09c0c9605e51965d83e83b1dded99a41d7920fde5b16a810e981
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HapticEffect

An object that provides waveform-based haptic feedback (vibrations and
rumbles) on supported controllers and mobile devices.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

Modern controllers and devices have motors built‑in to provide haptic
feedback. Adding rumbles and vibrations can provide subtle feedback that is
hard to convey through visuals or audio.

Roblox supports haptics for the following devices:

- Android and iOS phones supporting haptics including most iPhone, Pixel, and
  Samsung Galaxy devices
- PlayStation gamepads
- Xbox gamepads
- Quest Touch controller

## Properties

### HapticEffect.Looped

Whether the haptic effect loops continuously.

Whether the haptic effect loops continuously.

- **Type:** `boolean`
- **Code samples:** HapticEffect-Looped
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### HapticEffect.Position

Along with [`Radius`](HapticEffect.md), specifies the impact
position relative to the input device and, effectively, how broadly that
impact effects nearby motors.

Along with [`Radius`](HapticEffect.md), specifies the impact
position relative to the input device and, effectively, how broadly that
impact effects nearby motors. Note that some gamepads do not have both
"small" and "large" motors, and that "gamepad large left/right" is not
supported on PC.

*[image not included]*

- **Type:** `Vector3`
- **Code samples:** HapticEffect-Position
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### HapticEffect.Radius

Along with [`Position`](HapticEffect.md), specifies the impact
radius relative to the input device and, effectively, how broadly that
impact effects nearby motors.

Along with [`Position`](HapticEffect.md), specifies the impact
radius relative to the input device and, effectively, how broadly that
impact effects nearby motors. Note that some gamepads do not have both
"small" and "large" motors, and that "gamepad large left/right" is not
supported on PC.

*[image not included]*

- **Type:** `float`
- **Code samples:** HapticEffect-Radius
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### HapticEffect.Type

[`Enum.HapticEffectType`](../enums/HapticEffectType.md) describing the haptic type.

The haptic type, such as [`Enum.HapticEffectType.GameplayCollision`](../enums/HapticEffectType.md) for a
large immediate rumble that dies down quickly. The
[`Enum.HapticEffectType.Custom`](../enums/HapticEffectType.md) value lets you specify a haptic with custom
waveform keys defined through
[`SetWaveformKeys()`](HapticEffect.md) and read back
with [`GetWaveformKeys()`](HapticEffect.md).

- **Type:** `HapticEffectType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

## Methods

### HapticEffect:Play

Plays the haptic effect.

Plays the haptic effect.

- **Code samples:** HapticEffect-Play
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `()`

### HapticEffect:GetWaveformKeys

Returns the custom waveform as an array of [`Datatype.FloatCurveKey`](../datatypes/FloatCurveKey.md)
objects.

Returns the waveform
[`SetWaveformKeys()`](HapticEffect.md) stored on this
effect. Keys are [`Datatype.FloatCurveKey`](../datatypes/FloatCurveKey.md) objects sorted by time. Each
key's time is in milliseconds and its value ranges from `0` (no haptic) to
`1` (full intensity).

This method only works when [`Type`](HapticEffect.md) is
[`Enum.HapticEffectType.Custom`](../enums/HapticEffectType.md). Any other type throws
`HapticEffect.Type is not Custom`. A custom effect with no keys set
returns an empty array.

Each call returns a new array. Editing that array does not change the
effect; pass it back to `SetWaveformKeys()` to apply a change.

- **Code samples:** HapticEffect-GetWaveformKeys
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `Array` — Array of [`Datatype.FloatCurveKey`](../datatypes/FloatCurveKey.md) objects sorted by time, or an empty array if none have been set. Each key's time is in milliseconds and its value is from `0` to `1`.

### HapticEffect:SetWaveformKeys

Defines a custom waveform as a table and applies it to the haptic.

    This method takes in an array of [`Datatype.FloatCurveKey`](../datatypes/FloatCurveKey.md) objects.

This method lets you define a custom waveform as a table and apply it to
the haptic. It takes an array of [`Datatype.FloatCurveKey`](../datatypes/FloatCurveKey.md) objects, each
constructed with three arguments: **time** in milliseconds, **value**
ranging from `0` (no haptic) to `1` (full intensity), and an
[`Enum.KeyInterpolationMode`](../enums/KeyInterpolationMode.md) that controls how the curve interpolates.
between keys.

- **Code samples:** HapticEffect-SetWaveformKeys
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `keys` (`Array`) — An array of [`Datatype.FloatCurveKey`](../datatypes/FloatCurveKey.md) objects defining the custom haptic waveform, where each key specifies a time in milliseconds, an intensity value from 0 (no haptic) to 1 (full intensity), and an [`Enum.KeyInterpolationMode`](../enums/KeyInterpolationMode.md) for interpolation between keys.

**Returns**

- `()`

### HapticEffect:Stop

Stops the haptic effect.

Stops the haptic effect.

- **Code samples:** HapticEffect-Stop
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `()`

## Events

### HapticEffect.Ended

Fires when the [`Class.HapticEffect`](HapticEffect.md) has completed playback and stopped.

Fires when the [`Class.HapticEffect`](HapticEffect.md) has completed playback and stopped.
Note this event will **not** fire for haptics with
[`Looped`](HapticEffect.md) set to `true` since they continue
playing upon reaching the end. This event will also **not** fire when the
haptic is stopped before playback has completed.

This event is often used to destroy an [`Class.HapticEffect`](HapticEffect.md) when it has
completed playback.

- **security:** None
- **capabilities:** Input
