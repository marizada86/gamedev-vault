---
title: "InputAction"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/InputAction.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/InputAction.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/InputAction
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e1a702e50dc89a197e2ac3758ee9907362bbf6f771422c1fa7abb7ffd9590e09
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InputAction

Defines a gameplay action mechanic. These actions are then mapped to hardware
inputs using [`Class.InputBinding`](InputBinding.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

`InputAction` defines a gameplay action mechanic such as "Jump," "Sprint," or
"Shoot." These actions are then mapped to hardware inputs using
[`Class.InputBinding`](InputBinding.md). An `InputAction` will check for its first ancestor type
of [`Class.InputContext`](InputContext.md) and register itself to that context (if there is no
ancestor context, it will be registered to a default context).

## Properties

### InputAction.BoolState

Non-scriptable read-only property useful for debugging
[`Bool`](../enums/InputActionType.md) input actions.

A non-scriptable read-only property only visible in Studio, primarily
useful for debugging while testing an `InputAction` with
[`Type`](InputAction.md) of [`Bool`](../enums/InputActionType.md).

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated, NotScriptable
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### InputAction.Direction1DState

Non-scriptable read-only property useful for debugging
[`Direction1D`](../enums/InputActionType.md) input actions.

A non-scriptable read-only property only visible in Studio, primarily
useful for debugging while testing an `InputAction` with
[`Type`](InputAction.md) of [`Direction1D`](../enums/InputActionType.md).

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated, NotScriptable
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### InputAction.Direction2DState

Non-scriptable read-only property useful for debugging
[`Direction2D`](../enums/InputActionType.md) input actions.

A non-scriptable read-only property only visible in Studio, primarily
useful for debugging while testing an `InputAction` with
[`Type`](InputAction.md) of [`Direction2D`](../enums/InputActionType.md).

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated, NotScriptable
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### InputAction.Direction3DState

Non-scriptable read-only property useful for debugging
[`Direction3D`](../enums/InputActionType.md) input actions.

A non-scriptable read-only property only visible in Studio, primarily
useful for debugging while testing an `InputAction` with
[`Type`](InputAction.md) of [`Direction3D`](../enums/InputActionType.md).

- **Type:** `Vector3`
- **Tags:** ReadOnly, NotReplicated, NotScriptable
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### InputAction.DisplayName

Localized display name for this action.

A custom string used to show a localized display name for this action in
UI elements such as a controls help menu.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Display
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input
- **simulationAccess:** true

### InputAction.Enabled

Determines if the `InputAction` is enabled or not.

Determines if the `InputAction` is enabled or not. The action state will
be reset if this property is toggled to `false`.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input
- **simulationAccess:** true

### InputAction.PreferredBinding

The [`Class.InputBinding`](InputBinding.md) best matching the player's current input device.

A read-only reference to the [`Class.InputBinding`](InputBinding.md) child that matches the
player's current input device using
[`Class.UserInputService.PreferredInput`](UserInputService.md).

- **Type:** `InputBinding`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Input

### InputAction.Type

Specifies what type of input value the action is expecting.

Specifies what type of input value the action is expecting. See
[`Enum.InputActionType`](../enums/InputActionType.md) for more details.

- **Type:** `InputActionType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input
- **simulationAccess:** true

### InputAction.ViewportPositionState

Non-scriptable read-only property useful for debugging
[`ViewportPosition`](../enums/InputActionType.md) input actions.

A non-scriptable read-only property only visible in Studio, primarily
useful for debugging while testing an `InputAction` with
[`Type`](InputAction.md) of [`ViewportPosition`](../enums/InputActionType.md).

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated, NotScriptable
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

## Methods

### InputAction:Fire

Updates the `InputAction` to the given state and fires the appropriate
signals.

Updates the `InputAction` to the given state and fires the appropriate
signals. This method is most useful for script‑triggered "input" where the
passed `state` should trigger events like
[`Pressed`](InputAction.md) or
[`StateChanged`](InputAction.md) regardless of whether the
player triggered that state through normal inputs.

This method will only accept a `state` parameter that matches the
[`Type`](InputAction.md) and attempting to call it with a mismatched
type will cause an error, for example passing a state of `0.5` when the
[`Type`](InputAction.md) is [`Bool`](../enums/InputActionType.md).

Note that this method follows the conditions of
[`Pressed`](InputAction.md),
[`Released`](InputAction.md), and
[`StateChanged`](InputAction.md). For example, if you make
multiple consecutive calls to `Fire()` with a state of `true`,
[`StateChanged`](InputAction.md) will only fire on the first
state change and the subsequent calls to `Fire()` will do nothing.

- **Tags:** Deprecated
- **Deprecated:** Use [`Class.InputBinding:Fire()`](InputBinding.md) with a [`Scriptable`](../enums/InputBindingType.md)
binding instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input
- **simulationAccess:** true

**Parameters**

- `state` (`Variant`)

**Returns**

- `()`

### InputAction:GetState

Returns the current state of the [`Class.InputAction`](InputAction.md).

Returns the current state of the [`Class.InputAction`](InputAction.md), for example `true`
for an action with [`Type`](InputAction.md) set to
[`Bool`](../enums/InputActionType.md).

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Input
- **simulationAccess:** true

**Returns**

- `Variant` — The current state of [`Class.InputAction`](InputAction.md).

## Events

### InputAction.Pressed

Fires only when the [`Class.InputAction.Type`](InputAction.md) is set to
[`Bool`](../enums/InputActionType.md) on a state transition from `false` to `true`.

This event fires only when the [`Type`](InputAction.md) is set to
[`Bool`](../enums/InputActionType.md), and only when the state transitions from
`false` to `true`.

- **security:** None
- **capabilities:** Input

### InputAction.Released

Fires only when the [`Class.InputAction.Type`](InputAction.md) is set to
[`Bool`](../enums/InputActionType.md) on a state transition from `true` to `false`.

This event fires only when the [`Type`](InputAction.md) is set to
[`Bool`](../enums/InputActionType.md), and only when the state transitions from
`true` to `false`.

- **security:** None
- **capabilities:** Input

### InputAction.StateChanged

Fires for all [`Enum.InputActionType`](../enums/InputActionType.md) types whenever the state changes,
except if the state attempts to transition to the same state.

This event fires for all [`Enum.InputActionType`](../enums/InputActionType.md) types whenever the state
changes, except if the state attempts to transition to the same state.

- **security:** None
- **capabilities:** Input

**Parameters**

- `value` (`Variant`) — The new state of the [`Class.InputAction`](InputAction.md).
