---
title: "InputObject"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/InputObject.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/InputObject.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/InputObject
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 334dbc862edd91457f1105f329808ffb0c0b30e5b1648ef2f19c62f0f2e85ccd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InputObject

An object created when an input begins that describes a particular user input.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable

## Description

An `InputObject` represents a single user input, such as mouse movement,
touches, key presses and more. It is created when an input begins.

The properties of this object vary according the
[`UserInputType`](InputObject.md). Each kind of input will
undergo various changes to its
[`UserInputState`](InputObject.md). During the lifetime of an
input, other properties which further describe the input may change, such as
[`Position`](InputObject.md) and [`Delta`](InputObject.md).
Keyboard and gamepad button presses will have the
[`KeyCode`](InputObject.md) property set.

Once created at the beginning of an input, the same object persists and is
updated until the input ends. As a result, you can track the object's changes
using the [`Changed`](Object.md) event as the user changes the input
in question. You can also place these objects into a list of active inputs
track and interact with the object after it's creation by an event such as
[`Class.UserInputService.InputBegan`](UserInputService.md). This is mostly useful for touch events,
as each touch point will have a separate `InputObject`.

See also [`Class.UserInputService`](UserInputService.md) whose events and functions often use
`InputObject`, and [`Class.GuiObject`](GuiObject.md) whose events related to user input use
`InputObject`.

## Properties

### InputObject.Delta

A [`Datatype.Vector3`](../datatypes/Vector3.md) describing the delta between input movements.

A [`Datatype.Vector3`](../datatypes/Vector3.md) describing the delta (change) between input
movements.

This is useful when used with the input's
[`Position`](InputObject.md) to track the position and movement
of the user's input, such as when you're creating custom movement or
camera scripts. Consider tracking input object changes using the
[`Class.Object.Changed`](Object.md) event or when user input changes via events such as
[`Class.UserInputService.InputChanged`](UserInputService.md) and [`Class.GuiObject.InputChanged`](GuiObject.md).

Note that an [`Class.InputObject`](InputObject.md) corresponding to
[`Enum.UserInputType.MouseButton1`](../enums/UserInputType.md) (left click) and
[`Enum.UserInputType.MouseButton2`](../enums/UserInputType.md) (right click) supplied from an
[`InputBegan`](UserInputService.md) callback will not have its
[`Delta`](InputObject.md) or [`Position`](InputObject.md)
updated once created, except for when the mouse input ends. In order to
get updated deltas for mouse inputs, you must instead reference an
[`Class.InputObject`](InputObject.md) from an
[`InputChanged`](UserInputService.md) callback, or call
[`GetMouseDelta()`](UserInputService.md). However, any
[`InputObjects`](InputObject.md) corresponding to touch inputs will have
their delta and position updated every frame throughout their lifetime.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### InputObject.KeyCode

Contains an Enum that describes the kind of input used.

Contains a [`Enum.KeyCode`](../enums/KeyCode.md) enum that describes what kind of input was used.
For types of input like keyboard, this describes what key was pressed. For
inputs like the mouse, this provides no additional information.

- **Type:** `KeyCode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### InputObject.Position

A [`Datatype.Vector3`](../datatypes/Vector3.md) describing the positional value of this input.

A [`Datatype.Vector3`](../datatypes/Vector3.md) describing the positional value of this input.

For mouse and touch input, this is the screen position of the mouse/touch,
described in the **X** and **Y** components. The inset applied to GUI
elements (such as from the top bar) is accounted for in the position. For
the mouse wheel input, the **Z** component describes whether the wheel was
moved forward (positive number), backwards (negative number), or not at
all (`0`).

Note that an [`Class.InputObject`](InputObject.md) corresponding to
[`Enum.UserInputType.MouseButton1`](../enums/UserInputType.md) (left click) and
[`Enum.UserInputType.MouseButton2`](../enums/UserInputType.md) (right click) supplied from an
[`InputBegan`](UserInputService.md) callback will not have its
[`Delta`](InputObject.md) or [`Position`](InputObject.md)
updated once created, except for when the mouse input ends. In order to
get updated positions for mouse inputs, you must instead reference an
[`Class.InputObject`](InputObject.md) from an
[`InputChanged`](UserInputService.md) callback, or call
[`GetMouseLocation()`](UserInputService.md). However,
any [`InputObjects`](InputObject.md) corresponding to touch inputs will
have their delta and position updated every frame throughout their
lifetime.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### InputObject.UserInputState

Describes the state of an input being performed, following a specific flow
depending on the [`UserInputType`](InputObject.md).

This property describes the state of an input being performed, following a
specific flow depending on the
[`UserInputType`](InputObject.md). It uses the enum of the
same name, [`Enum.UserInputState`](../enums/UserInputState.md).

- **Type:** `UserInputState`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### InputObject.UserInputType

Describes the kind of input being performed (mouse, keyboard, gamepad,
touch, etc.).

This property describes the kind of input this [`Class.InputObject`](InputObject.md)
represents, such as mouse, keyboard, touch, or gamepad input. It uses the
enum of the same name, [`Enum.UserInputType`](../enums/UserInputType.md).

- **Type:** `UserInputType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

## Methods

### InputObject:IsModifierKeyDown

Returns whether the passed in modifier key is down.

Returns `true` if the passed in `modifierKey` such as
[`Shift`](../enums/ModifierKey.md) is being held down.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `modifierKey` (`ModifierKey`) — The [`Enum.ModifierKey`](../enums/ModifierKey.md) to check.

**Returns**

- `boolean` — `true` if the passed in `modifierKey` is being held down; `false` otherwise.
