---
title: "InputBinding"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/InputBinding.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/InputBinding.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/InputBinding
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d236f5bc710ba4009ca15c4f2bc23ceb01da59ec491deb0b0df064fa9461fdee
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InputBinding

Defines which hardware binding should trigger the parent [`Class.InputAction`](InputAction.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

An `InputBinding` defines which hardware binding should trigger the parent
[`Class.InputAction`](InputAction.md), for example a key press, gamepad button, or tap on a
touch‑enabled device. There can be multiple `InputBinding` instances parented
to an [`Class.InputAction`](InputAction.md).

## Properties

### InputBinding.Backward

Specifies an alternate [`Enum.KeyCode`](../enums/KeyCode.md) for dispatching directionally
"backward" inputs to the parent [`Class.InputAction`](InputAction.md).

Specifies an alternate [`Enum.KeyCode`](../enums/KeyCode.md) for dispatching directionally
"backward" inputs to [`GetState()`](InputAction.md) and the
[`StateChanged`](InputAction.md) event of the parent
[`Class.InputAction`](InputAction.md). Only applies when the parent action's
[`Type`](InputAction.md) is [`Direction3D`](../enums/InputActionType.md), in
which case the dispatched value will be a [`Datatype.Vector3`](../datatypes/Vector3.md) with its
[`Z`](../datatypes/Vector3.md) component between `0` and `1`.

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Composite Directions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.ClampMagnitudeToOne

Specifies how the binding normalizes composite directional input to a
maximum magnitude of `1`.

Determines whether the binding normalizes the combined composite
directional vector to a maximum magnitude of `1` only if it exceeds that
length. This prevents diagonal composite inputs (for example
[`Up`](InputBinding.md) and [`Right`](InputBinding.md) pressed
simultaneously) from producing a magnitude greater than `1`, ensuring
consistent movement speed regardless of the keys held. Default is `true`.

This property only applies when the parent action's
[`Type`](InputAction.md) is [`Direction1D`](../enums/InputActionType.md),
[`Direction2D`](../enums/InputActionType.md), or [`Direction3D`](../enums/InputActionType.md).

Set this to `false` when input axes should remain independent of one
another, such as 3D freecam movement, or when combining inputs whose raw
values can exceed `1` (for example mouse wheel velocity) and you want to
handle scaling yourself.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Composite Directions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.DisplayImage

Custom image asset to display for this binding.

A custom [`Datatype.Content`](../datatypes/Content.md) image asset that represents this binding
visually (for example a gamepad button image or a stylized key graphic).

When empty (the default), no custom image is provided. Developers can use
[`Class.UserInputService:GetImageForKeyCode()`](UserInputService.md) to obtain a
platform-appropriate image. Use this together with
[`Class.InputAction.PreferredBinding`](InputAction.md) to build keybinding UI that
automatically reflects the player's active input device without manually
resolving which binding image to display.

- **Type:** `Content`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.DisplayName

Custom display text for this binding.

A custom string that overrides the display name shown for this binding in
UI elements such as key prompts (for example "FIGHT" instead of the
default key name "F").

When empty (the default), no custom name is provided. Developers can use
[`Class.UserInputService:GetStringForKeyCode()`](UserInputService.md) to obtain the
platform-appropriate key name. Use this together with
[`Class.InputAction.PreferredBinding`](InputAction.md) to build keybinding UI that
automatically reflects the player's active input device without manually
resolving which binding name to display.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.Down

Specifies an alternate [`Enum.KeyCode`](../enums/KeyCode.md) for dispatching directionally "down"
inputs to the parent [`Class.InputAction`](InputAction.md).

Specifies an alternate [`Enum.KeyCode`](../enums/KeyCode.md) for dispatching directionally "down"
inputs to [`GetState()`](InputAction.md) and the
[`StateChanged`](InputAction.md) event of the parent
[`Class.InputAction`](InputAction.md).

When the parent action's [`Type`](InputAction.md) is
[`Direction1D`](../enums/InputActionType.md), the dispatched value will be a number
between `0` and `-1`.

When the parent action's [`Type`](InputAction.md) is
[`Direction2D`](../enums/InputActionType.md), the dispatched value will be a
[`Datatype.Vector2`](../datatypes/Vector2.md) with its [`Y`](../datatypes/Vector2.md) component between `0`
and `-1`.

When the parent action's [`Type`](InputAction.md) is
[`Direction3D`](../enums/InputActionType.md), the dispatched value will be a
[`Datatype.Vector3`](../datatypes/Vector3.md) with its [`Y`](../datatypes/Vector3.md) component between `0`
and `-1`.

Not applicable when the parent action's [`Type`](InputAction.md) is
[`Bool`](../enums/InputActionType.md).

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Composite Directions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.Forward

Specifies an alternate [`Enum.KeyCode`](../enums/KeyCode.md) for dispatching directionally
"forward" inputs to the parent [`Class.InputAction`](InputAction.md).

Specifies an alternate [`Enum.KeyCode`](../enums/KeyCode.md) for dispatching directionally
"forward" inputs to [`GetState()`](InputAction.md) and the
[`StateChanged`](InputAction.md) event of the parent
[`Class.InputAction`](InputAction.md). Only applies when the parent action's
[`Type`](InputAction.md) is [`Direction3D`](../enums/InputActionType.md), in
which case the dispatched value will be a [`Datatype.Vector3`](../datatypes/Vector3.md) with its
[`Z`](../datatypes/Vector3.md) component between `0` and `-1`.

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Composite Directions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.KeyCode

Specifies the [`Enum.KeyCode`](../enums/KeyCode.md) which triggers the parent
[`Class.InputAction`](InputAction.md).

Specifies the [`Enum.KeyCode`](../enums/KeyCode.md) which triggers the parent
[`Class.InputAction`](InputAction.md). The code type should match the input action's
[`Type`](InputAction.md), for example [`Enum.KeyCode.E`](../enums/KeyCode.md) for an action
type of [`Bool`](../enums/InputActionType.md) or [`Enum.KeyCode.Thumbstick1`](../enums/KeyCode.md) for an
action type of [`Direction2D`](../enums/InputActionType.md). Type mismatches will
either not fire the [`Class.InputAction`](InputAction.md) or the
[`StateChanged`](InputAction.md) event will receive a
converted value.

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.Left

Specifies an alternate [`Enum.KeyCode`](../enums/KeyCode.md) for dispatching directionally "left"
inputs to the parent [`Class.InputAction`](InputAction.md).

Specifies an alternate [`Enum.KeyCode`](../enums/KeyCode.md) for dispatching directionally "left"
inputs to [`GetState()`](InputAction.md) and the
[`StateChanged`](InputAction.md) event of the parent
[`Class.InputAction`](InputAction.md).

When the parent action's [`Type`](InputAction.md) is
[`Direction2D`](../enums/InputActionType.md), the dispatched value will be a
[`Datatype.Vector2`](../datatypes/Vector2.md) with its [`X`](../datatypes/Vector2.md) component between `0`
and `-1`.

When the parent action's [`Type`](InputAction.md) is
[`Direction3D`](../enums/InputActionType.md), the dispatched value will be a
[`Datatype.Vector3`](../datatypes/Vector3.md) with its [`X`](../datatypes/Vector3.md) component between `0`
and `-1`.

Not applicable when the parent action's [`Type`](InputAction.md) is
[`Direction1D`](../enums/InputActionType.md) or [`Bool`](../enums/InputActionType.md).

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Composite Directions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.PointerIndex

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.PressedThreshold

Numerical value above which to fire an [`Class.InputAction`](InputAction.md) with a
[`Type`](InputAction.md) of [`Bool`](../enums/InputActionType.md).

Numerical value above which to fire an [`Class.InputAction`](InputAction.md) with a
[`Type`](InputAction.md) of [`Bool`](../enums/InputActionType.md), for example
when a gamepad trigger such as [`Enum.KeyCode.ButtonL2`](../enums/KeyCode.md) exceeds `0.5`
(halfway pressed). Default is `0.5`.

This property must be greater than or equal to
[`ReleasedThreshold`](InputBinding.md) or else it will
be clamped to [`ReleasedThreshold`](InputBinding.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.PrimaryModifier

Specifies a primary [`Enum.KeyCode`](../enums/KeyCode.md) that must be pressed for the binding to
activate.

Specifies a [`Enum.KeyCode`](../enums/KeyCode.md) that serves as a required modifier for the
binding. The [`Class.InputBinding`](InputBinding.md) will only trigger the parent
[`Class.InputAction`](InputAction.md) if this input is pressed prior to
[`KeyCode`](InputBinding.md),
[`UIButton`](InputBinding.md), or composite directions.

There is no ordering requirement between
[`PrimaryModifier`](InputBinding.md) and
[`SecondaryModifier`](InputBinding.md). If both
properties are set, both modifiers must be pressed to activate the
binding, but the order in which they are pressed does not matter.

If set to [`Enum.KeyCode.Unknown`](../enums/KeyCode.md), no primary modifier is required.

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.ReleasedThreshold

Numerical value below which to fire an [`Class.InputAction`](InputAction.md) with a
[`Type`](InputAction.md) of [`Bool`](../enums/InputActionType.md).

Numerical value below which to fire an [`Class.InputAction`](InputAction.md) with a
[`Type`](InputAction.md) of [`Bool`](../enums/InputActionType.md), for example
when a gamepad trigger such as [`Enum.KeyCode.ButtonL2`](../enums/KeyCode.md) falls below `0.5`
(less than halfway pressed). Default is `0.2`.

This property must be less than or equal to
[`PressedThreshold`](InputBinding.md) or else it will be
clamped to [`PressedThreshold`](InputBinding.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.ResponseCurve

Numerical value to configure scaling for more precise thumbstick aiming.

A numerical value to control the sensitivity of gamepad thumbstick input
by applying a quadratic response curve. Commonly used for camera control
to make small thumbstick inputs more precise, while ramping up quickly to
allow for large movements with higher magnitude input.

Ranges between `1` to `10`, with higher values providing a more intense
curve. Default is `1`, at which input is returned exactly as received.

Only applicable when the parent action's [`Type`](InputAction.md) is
[`Direction2D`](../enums/InputActionType.md) and the
[`KeyCode`](InputBinding.md) is
[`Thumbstick1`](../enums/KeyCode.md) or
[`Thumbstick2`](../enums/KeyCode.md).

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.Right

Specifies an alternate [`Enum.KeyCode`](../enums/KeyCode.md) for dispatching directionally
"right" inputs to the parent [`Class.InputAction`](InputAction.md).

Specifies an alternate [`Enum.KeyCode`](../enums/KeyCode.md) for dispatching directionally
"right" inputs to [`GetState()`](InputAction.md) and the
[`StateChanged`](InputAction.md) event of the parent
[`Class.InputAction`](InputAction.md).

When the parent action's [`Type`](InputAction.md) is
[`Direction2D`](../enums/InputActionType.md), the dispatched value will be a
[`Datatype.Vector2`](../datatypes/Vector2.md) with its [`X`](../datatypes/Vector2.md) component between `0`
and `1`.

When the parent action's [`Type`](InputAction.md) is
[`Direction3D`](../enums/InputActionType.md), the dispatched value will be a
[`Datatype.Vector3`](../datatypes/Vector3.md) with its [`X`](../datatypes/Vector3.md) component between `0`
and `1`.

Not applicable when the parent action's [`Type`](InputAction.md) is
[`Direction1D`](../enums/InputActionType.md) or [`Bool`](../enums/InputActionType.md).

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Composite Directions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.Scale

Scalar multiplier applied uniformly to all components of a directional
[`Class.InputAction`](InputAction.md)'s output.

A scalar multiplier applied uniformly to every component of the output
value. Applies to [`Class.InputAction`](InputAction.md) types
[`Direction1D`](../enums/InputActionType.md), [`Direction2D`](../enums/InputActionType.md),
and [`Direction3D`](../enums/InputActionType.md).

To scale individual components independently, use
[`Vector2Scale`](InputBinding.md) (for
[`Direction2D`](../enums/InputActionType.md)) or
[`Vector3Scale`](InputBinding.md) (for
[`Direction3D`](../enums/InputActionType.md)). When both `Scale` and a vector scale
are set, both are applied.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.SecondaryModifier

Specifies a secondary [`Enum.KeyCode`](../enums/KeyCode.md) that must be pressed for the binding
to activate.

Specifies a [`Enum.KeyCode`](../enums/KeyCode.md) that serves as a required modifier for the
binding. The [`Class.InputBinding`](InputBinding.md) will only trigger the parent
[`Class.InputAction`](InputAction.md) if this input is pressed prior to
[`KeyCode`](InputBinding.md),
[`UIButton`](InputBinding.md), or composite directions.

There is no ordering requirement between
[`PrimaryModifier`](InputBinding.md) and
[`SecondaryModifier`](InputBinding.md). If both
properties are set, both modifiers must be pressed to activate the
binding, but the order in which they are pressed does not matter.

If set to [`Enum.KeyCode.Unknown`](../enums/KeyCode.md), no secondary modifier is required.

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.Type

Determines whether this binding is triggered by hardware input or
programmatically via [`Fire()`](InputBinding.md).

Determines whether this `InputBinding` is triggered by hardware input
([`Automatic`](../enums/InputBindingType.md)) or programmatically via
[`Fire()`](InputBinding.md) ([`Scriptable`](../enums/InputBindingType.md)).

When set to [`Automatic`](../enums/InputBindingType.md) (default), the binding
responds to physical input devices (keyboard, mouse, gamepad, touch) based
on its [`KeyCode`](InputBinding.md) or composite direction or UI
button properties.

When set to [`Scriptable`](../enums/InputBindingType.md), the binding ignores
hardware input and instead receives state updates exclusively through the
[`Fire()`](InputBinding.md) method.

- **Type:** `InputBindingType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.UIButton

Connects a [`Class.GuiButton`](GuiButton.md) to a boolean action.

[`Class.GuiButton`](GuiButton.md) to connect to a boolean action.

- **Type:** `GuiButton`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.UIModifier

Specifies a [`Class.GuiButton`](GuiButton.md) that must be active for the binding to
activate.

Specifies a [`Class.GuiButton`](GuiButton.md) that must be pressed for the
[`Class.InputBinding`](InputBinding.md) to trigger the parent [`Class.InputAction`](InputAction.md). Behaves
similarly to [`PrimaryModifier`](InputBinding.md) and
[`SecondaryModifier`](InputBinding.md), but accepts a UI
button reference rather than a [`Enum.KeyCode`](../enums/KeyCode.md).

This is particularly useful for touch input where the relevant interaction
is defined by where on screen the touch originates, for example a dynamic
thumbstick that should only respond to touches that begin within a
specific UI region.

If `nil`, no modifier is required.

- **Type:** `GuiButton`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.Up

Specifies an alternate [`Enum.KeyCode`](../enums/KeyCode.md) for dispatching directionally "up"
inputs to the parent [`Class.InputAction`](InputAction.md).

Specifies an alternate [`Enum.KeyCode`](../enums/KeyCode.md) for dispatching directionally "up"
inputs to [`GetState()`](InputAction.md) and the
[`StateChanged`](InputAction.md) event of the parent
[`Class.InputAction`](InputAction.md).

When the parent action's [`Type`](InputAction.md) is
[`Direction1D`](../enums/InputActionType.md), the dispatched value will be a number
between `0` and `1`.

When the parent action's [`Type`](InputAction.md) is
[`Direction2D`](../enums/InputActionType.md), the dispatched value will be a
[`Datatype.Vector2`](../datatypes/Vector2.md) with its [`Y`](../datatypes/Vector2.md) component between `0`
and `1`.

When the parent action's [`Type`](InputAction.md) is
[`Direction3D`](../enums/InputActionType.md), the dispatched value will be a
[`Datatype.Vector3`](../datatypes/Vector3.md) with its [`Y`](../datatypes/Vector3.md) component between `0`
and `1`.

Not applicable when the parent action's [`Type`](InputAction.md) is
[`Bool`](../enums/InputActionType.md).

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Composite Directions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.Vector2Scale

Per-component scale applied to the output of a
[`Direction2D`](../enums/InputActionType.md) action.

Amount by which each component of the output is independently linearly
scaled. Only applies when the parent action's
[`Type`](InputAction.md) is [`Direction2D`](../enums/InputActionType.md).

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### InputBinding.Vector3Scale

Per-component scale applied to the output of a
[`Direction3D`](../enums/InputActionType.md) action.

Amount by which each component of the output is independently linearly
scaled. Only applies when the parent action's
[`Type`](InputAction.md) is [`Direction3D`](../enums/InputActionType.md).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

## Methods

### InputBinding:Fire

Programmatically updates the parent [`Class.InputAction`](InputAction.md) state through this
binding.

Programmatically updates the parent [`Class.InputAction`](InputAction.md) to the given state
and fires the appropriate signals ([`Pressed`](InputAction.md),
[`Released`](InputAction.md),
[`StateChanged`](InputAction.md)).

This method can only be called on bindings with
[`Type`](InputBinding.md) set to [`Scriptable`](../enums/InputBindingType.md).
Calling it on an [`Automatic`](../enums/InputBindingType.md) binding will throw an
error.

The `state` parameter must match the [`Type`](InputAction.md) of the
parent [`Class.InputAction`](InputAction.md):

- [`Bool`](../enums/InputActionType.md) expects a `boolean`
- [`Direction1D`](../enums/InputActionType.md) expects a `number`
- [`Direction2D`](../enums/InputActionType.md) expects a [`Datatype.Vector2`](../datatypes/Vector2.md)
- [`Direction3D`](../enums/InputActionType.md) expects a [`Datatype.Vector3`](../datatypes/Vector3.md)
- [`ViewportPosition`](../enums/InputActionType.md) expects a [`Datatype.Vector2`](../datatypes/Vector2.md)

Passing a mismatched type will cause an error. This method respects the
same deduplication rules as hardware input, as in consecutive calls with
the same state value will not re‑fire events.

The parent [`Class.InputAction`](InputAction.md) must be [`Enabled`](InputAction.md)
and its ancestor [`Class.InputContext`](InputContext.md) must also be
[`Enabled`](InputContext.md), otherwise the call is silently
ignored.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input
- **simulationAccess:** true

**Parameters**

- `state` (`Variant`) — The state value to apply; must match the parent action's [`Type`](InputAction.md).

**Returns**

- `()`
