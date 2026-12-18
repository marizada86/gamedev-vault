---
title: "TweenService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/TweenService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/TweenService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/TweenService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d1182d67cfe2c79baa0a7cefe53632cd147576974d890b5660a3c1a741eb7e49
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# TweenService

Used to create [`Tweens`](Tween.md) which interpolate, or tween, the
properties of instances.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service
- **Code samples:** Tween-Creation, Looped-Tween, Tween-Pausing

## Description

[`Class.TweenService`](TweenService.md) is used to create [`Tweens`](Tween.md) which interpolate,
or tween, the properties of instances. [`Tweens`](Tween.md) can be used on any
object with compatible property types, including:

- [number](../../../luau/numbers.md)
- [boolean](../../../luau/booleans.md)
- [`Datatype.CFrame`](../datatypes/CFrame.md)
- [`Datatype.Rect`](../datatypes/Rect.md)
- [`Datatype.Color3`](../datatypes/Color3.md)
- [`Datatype.UDim`](../datatypes/UDim.md)
- [`Datatype.UDim2`](../datatypes/UDim2.md)
- [`Datatype.Vector2`](../datatypes/Vector2.md)
- [`Datatype.Vector2int16`](../datatypes/Vector2int16.md)
- [`Datatype.Vector3`](../datatypes/Vector3.md)
- [`Datatype.EnumItem`](../datatypes/EnumItem.md)

[`Class.TweenService:Create()`](TweenService.md), the primary constructor function, takes
[`Datatype.TweenInfo`](../datatypes/TweenInfo.md) specifications about the tween and generates the
[`Class.Tween`](Tween.md) object which can then be used to play the tween.

Note that [`Tweens`](Tween.md) can interpolate multiple properties at the same
time, but they must not be interpolating the same property. If two tweens
attempt to modify the same property, the initial tween will be cancelled and
overwritten by the most recent tween.

## Methods

### TweenService:Create

Creates a new [`Class.Tween`](Tween.md) given the object whose properties are to be
tweened, a [`Datatype.TweenInfo`](../datatypes/TweenInfo.md), and a dictionary of goal property values.

This constructor creates a new [`Class.Tween`](Tween.md) from three arguments: the
object to tween, the [`Datatype.TweenInfo`](../datatypes/TweenInfo.md) specifications, and a table
containing the properties to tween and values to tween to.

The `propertyTable` parameter needs to be a dictionary where the keys are
the string names of the property (for example `Position`, `Transparency`,
or `Color`), and the values are the property targets at the end of the
tween.

The [`Class.Tween`](Tween.md) created using this function is unique to the object
given as the `instance` parameter. To apply the same tween to another
object, call this function again with the new object.

- **Code samples:** Tween-Creation, Looped-Tween
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `instance` (`Instance`) — The [`Class.Instance`](Instance.md) whose properties are to be tweened.
- `tweenInfo` (`TweenInfo`) — The [`Datatype.TweenInfo`](../datatypes/TweenInfo.md) to be used.
- `propertyTable` (`Dictionary`) — A dictionary of properties, and their target values, to be tweened.

**Returns**

- `Tween` — The newly created [`Class.Tween`](Tween.md) configured to interpolate the given properties toward their target values. Call [`Class.TweenBase:Play()`](TweenBase.md) on the returned object to start the tween.

### TweenService:GetValue

Calculates a new alpha given an [`Enum.EasingStyle`](../enums/EasingStyle.md) and
[`Enum.EasingDirection`](../enums/EasingDirection.md).

Returns a new alpha value for interpolating using the given alpha value,
[`Enum.EasingStyle`](../enums/EasingStyle.md), and [`Enum.EasingDirection`](../enums/EasingDirection.md). The provided `alpha` value
will be clamped between `0` and `1`. This method raises an error if
`easingStyle` is [`Enum.EasingStyle.Bezier`](../enums/EasingStyle.md) or [`Enum.EasingStyle.Spring`](../enums/EasingStyle.md).

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic
- **simulationAccess:** true

**Parameters**

- `alpha` (`float`) — An interpolation value between `0` and `1`.
- `easingStyle` (`EasingStyle`) — The easing style to use.
- `easingDirection` (`EasingDirection`) — The easing direction to use.

**Returns**

- `float` — A new alpha value generated from the given easing style and direction.

### TweenService:SmoothDamp

Smoothly interpolates a value towards a target, simulating a critically
damped spring.

Smoothly interpolates a value towards a target, simulating a critically
damped spring. Returns a tuple with `(newValue, newVelocity`).
`newVelocity` needs to be fed to the next call of SmoothDamp to ensure
smooth results. Supports `Datatype.number`, [`Datatype.Vector2`](../datatypes/Vector2.md),
[`Datatype.Vector3`](../datatypes/Vector3.md), and [`Datatype.CFrame`](../datatypes/CFrame.md).

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic
- **simulationAccess:** true

**Parameters**

- `current` (`Variant`) — The current value to smooth.
- `target` (`Variant`) — The target value to reach.
- `velocity` (`Variant`) — The current velocity with which the current value should approach the target value. You shouldn't modify this value between calls yourself, it's used to store the stateful velocity. In most cases, initialize this with `0`, `Vector2.zero`, `Vector3.zero`, or `CFrame.identity` depending on the type, or if needed, with your initial velocity.
- `smoothTime` (`float`) — The duration over which the total smoothing operation should take place. Note that since this is a damped spring, there's no guarantee `current` will be exactly `target` after this time, but it will be close. Smaller values result in quicker smoothing.
- `maxSpeed` (`float?`) — The maximum speed at which the current value should approach the target value. Leaving this nil defaults to `math.huge`, meaning the velocity isn't clamped.
- `dt` (`float?`) — The rate at which the smoothing operation should be applied. If left nil, the current engine delta time will be used.

**Returns**

- `Tuple` — The new value and new velocity calculated from the smoothing operation.
