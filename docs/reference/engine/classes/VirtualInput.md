---
title: "VirtualInput"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/VirtualInput.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/VirtualInput.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/VirtualInput
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 733572b1ac3851c9fb7c89ce37bf86efa73311c1a362a4766134c71fbcfa6b15
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# VirtualInput

Simulates mouse, keyboard, pointer, and touch input as if it were performed by
a real player.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotReplicated

## Description

[`Class.VirtualInput`](VirtualInput.md) simulates mouse, keyboard, pointer, and touch input as if
it were performed by a real player. It is intended for **testing purposes
only** and can only be obtained by calling
[`Class.UserInputService:CreateVirtualInput()`](UserInputService.md).

All input methods throw a runtime error if the simulated input would interact
with Roblox's built-in UI ([`Class.CoreGui`](CoreGui.md)), such as the top bar, chat window,
or escape menu. This prevents automation tests from accidentally interfering
with system UI that players depend on.

By default, a [`Class.VirtualInput`](VirtualInput.md) sends input to the main viewport. To send
input to a specific window instead, such as a plugin's
[`Class.DockWidgetPluginGui`](DockWidgetPluginGui.md), pass that window as the `target` of
[`Class.UserInputService:CreateVirtualInput()`](UserInputService.md). Positions are then measured
from the window's top-left corner, so a [`Class.GuiObject.AbsolutePosition`](GuiObject.md)
inside that window can be passed directly. Input sent to a plugin window never
reaches [`Class.CoreGui`](CoreGui.md), so the [`Class.CoreGui`](CoreGui.md) checks mentioned above are
skipped for it.

All input methods throw a runtime error if this [`Class.VirtualInput`](VirtualInput.md)'s
[`Class.DataModel`](DataModel.md) is no longer receiving input (for example, while an
interstitial ad is showing or when another [`Class.DataModel`](DataModel.md) owns the input
pipeline in Studio), or if its `target` window has been destroyed.

## Properties

### VirtualInput.ScreenInsets

The screen area that position arguments are measured from.

This property sets the screen area that the `position` arguments of
[`SendMousePosition()`](VirtualInput.md),
[`SendMouseButton()`](VirtualInput.md),
[`SendPointerAction()`](VirtualInput.md), and
[`SendTouch()`](VirtualInput.md) are measured from. Position
`(0, 0)` is the top-left corner of that area:

- [`Enum.ScreenInsets.None`](../enums/ScreenInsets.md) (default) — The full screen.
- [`Enum.ScreenInsets.DeviceSafeInsets`](../enums/ScreenInsets.md) — The area inside device cutouts
  such as a notch, matching a [`Class.ScreenGui`](ScreenGui.md) with
  [`IgnoreGuiInset`](ScreenGui.md) set to `true`.
- [`Enum.ScreenInsets.CoreUISafeInsets`](../enums/ScreenInsets.md) — The area inside device cutouts
  and Roblox UI such as the top bar. This is the area that
  [`Class.GuiObject.AbsolutePosition`](GuiObject.md) and [`Class.InputObject.Position`](InputObject.md) are
  measured from.
- [`Enum.ScreenInsets.TopbarSafeInsets`](../enums/ScreenInsets.md) — The unobstructed area within the
  top bar, clear of device cutouts. This area is dynamic and can change as
  Roblox UI opens and closes.

To simulate input on a [`Class.GuiObject`](GuiObject.md), set this property to
[`Enum.ScreenInsets.CoreUISafeInsets`](../enums/ScreenInsets.md) and pass the object's
[`Class.GuiObject.AbsolutePosition`](GuiObject.md) directly. Unlike manually adding
[`Class.GuiService:GetGuiInset()`](GuiService.md) with the default
[`Enum.ScreenInsets.None`](../enums/ScreenInsets.md), this also accounts for device cutouts such as
notches.

Relative amounts such as the
[`SendMouseDelta()`](VirtualInput.md) movement and the
`Wheel`, `Pan`, and `Pinch` values of
[`SendPointerAction()`](VirtualInput.md) are not
affected.

This property only applies to the main viewport. When this
[`Class.VirtualInput`](VirtualInput.md) targets a plugin window, positions are already
measured from the window's top-left corner, so the position methods throw
a runtime error unless this property is [`Enum.ScreenInsets.None`](../enums/ScreenInsets.md).

- **Type:** `ScreenInsets`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

## Methods

### VirtualInput:SendKey

Injects a keyboard key press or release event.

This method injects a keyboard key press or release event, processed
identically to a real hardware key event.

This method throws a runtime error if [`Class.CoreGui`](CoreGui.md) has keyboard focus,
which includes a [`Class.TextBox`](TextBox.md) inside [`Class.CoreGui`](CoreGui.md) being focused, a
[`Class.CoreGui`](CoreGui.md) element selected for keyboard or gamepad navigation, or
the in-game escape menu being open. It also throws if the requested key is
permanently bound to a Roblox core action (for example, the
<kbd>Escape</kbd> key). Neither check applies when this
[`Class.VirtualInput`](VirtualInput.md) targets a plugin window.

###### isRepeatedKey

Set `isRepeatedKey` to `true` only when simulating the OS auto-repeat
behavior that occurs while a player physically holds a key down which
fires a stream of repeated events after the initial key press. This is
meaningful only for text-manipulation keys: [`Enum.KeyCode.Backspace`](../enums/KeyCode.md),
[`Enum.KeyCode.Delete`](../enums/KeyCode.md), and the arrow keys ([`Enum.KeyCode.Left`](../enums/KeyCode.md),
[`Enum.KeyCode.Right`](../enums/KeyCode.md), [`Enum.KeyCode.Up`](../enums/KeyCode.md), and [`Enum.KeyCode.Down`](../enums/KeyCode.md)). Passing
`true` for any other key throws a runtime error.

For example, to simulate holding <kbd>Backspace</kbd> to delete multiple
characters, call:

- `SendKey(true, Enum.KeyCode.Backspace, false)` for the initial press
- `SendKey(true, Enum.KeyCode.Backspace, true)` in a loop for each
  repeated event
- `SendKey(false, Enum.KeyCode.Backspace, false)` for the release

Do **not** pass `isRepeatedKey` as `true` for the initial press or the
release. For any key that does not involve text editing (game action keys,
modifier keys, function keys, etc.), always pass `false`.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `isPressed` (`boolean`) — Whether to simulate a key press (`true`) or a key release (`false`).
- `keyCode` (`KeyCode`) — The [`Enum.KeyCode`](../enums/KeyCode.md) of the key to inject.
- `isRepeatedKey` (`boolean`, default `false`) — Whether this is an auto-repeat event, as occurs when a key is held down. Only valid for text-manipulation keys such as [`Enum.KeyCode.Backspace`](../enums/KeyCode.md), [`Enum.KeyCode.Delete`](../enums/KeyCode.md), and the arrow keys. Defaults to `false`.

**Returns**

- `()`

### VirtualInput:SendMouseButton

Injects a mouse button press or release event at the specified screen
position.

This method injects a mouse button press or release event at the given
position, processed identically to a real hardware mouse event.

Only [`Enum.UserInputType.MouseButton1`](../enums/UserInputType.md), [`Enum.UserInputType.MouseButton2`](../enums/UserInputType.md),
and [`Enum.UserInputType.MouseButton3`](../enums/UserInputType.md) are supported; passing any other
value throws a runtime error.

This method throws a runtime error if the specified position overlaps an
interactive [`Class.CoreGui`](CoreGui.md) element such as a button or an active overlay
in the top bar, chat window, or escape menu. While the cursor is locked to
the center of the screen, pressing a button also throws if the center
overlaps such an element, since the press lands there. It also throws if
the specified button is already in the requested state, for example
pressing a button that is already pressed. None of these checks apply when
this [`Class.VirtualInput`](VirtualInput.md) targets a plugin window.

Throws a runtime error if `position` (after
[`ScreenInsets`](VirtualInput.md) conversion) is not finite
or exceeds ±1,000,000 pixels on either axis.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `position` (`Vector2`) — The position in pixels at which to inject the event, measured from the area set by [`ScreenInsets`](VirtualInput.md).
- `button` (`UserInputType`) — The mouse button to use. Supported values are [`Enum.UserInputType.MouseButton1`](../enums/UserInputType.md), [`Enum.UserInputType.MouseButton2`](../enums/UserInputType.md), and [`Enum.UserInputType.MouseButton3`](../enums/UserInputType.md).
- `isDown` (`boolean`) — Whether to simulate a button press (`true`) or a button release (`false`).
- `repeatCount` (`int`, default `0`) — The consecutive-click count for multi-click detection, such as a double- or triple-click. Defaults to `0`.

**Returns**

- `()`

### VirtualInput:SendMouseDelta

Injects a relative mouse movement event. Only works while the player's
cursor is locked.

This method injects a relative mouse movement event, representing how far
the mouse moved rather than where it is on screen. This is intended for
use while the player's cursor is locked, such as in first-person camera
mode.

This method throws a runtime error when the cursor is not locked. It also
throws when this [`Class.VirtualInput`](VirtualInput.md) targets a plugin window, because the
cursor can only be locked in the main viewport. To move the cursor to an
absolute screen position instead, use
[`SendMousePosition()`](VirtualInput.md).

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `positionDelta` (`Vector2`) — The relative mouse movement in pixels along each axis.

**Returns**

- `()`

### VirtualInput:SendMousePosition

Moves the virtual mouse cursor to the specified absolute screen position.

This method moves the virtual mouse cursor to the specified absolute
position, processed identically to a real hardware mouse-move event.

This method throws a runtime error when the specified position overlaps an
interactive Roblox UI element (such as a button or active overlay in the
top bar, chat window, or escape menu). While the cursor is locked to the
center of the screen, it also throws if the center overlaps such an
element, since the event lands there. Neither check applies when this
[`Class.VirtualInput`](VirtualInput.md) targets a plugin window.

To inject relative mouse movement while the cursor is locked, use
[`SendMouseDelta()`](VirtualInput.md) instead.

Throws a runtime error if `position` (after
[`ScreenInsets`](VirtualInput.md) conversion) is not finite
or exceeds ±1,000,000 pixels on either axis.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `position` (`Vector2`) — The target position in pixels, measured from the area set by [`ScreenInsets`](VirtualInput.md).

**Returns**

- `()`

### VirtualInput:SendPointerAction

Injects a scroll wheel, trackpad pan, or pinch gesture event at the
specified screen position.

This method injects a pointer action event at the given position. The
`pointerAction` dictionary accepts the following keys:

- `Wheel` (number) — Scroll wheel delta. Positive values scroll forward,
  negative values scroll backward.
- `Pan` ([`Datatype.Vector2`](../datatypes/Vector2.md)) — Trackpad pan delta in pixels.
- `Pinch` (number) — Pinch-to-zoom delta. Positive values zoom in,
  negative values zoom out.

This method throws a runtime error if the specified position overlaps an
interactive Roblox UI element (such as a button or active overlay in the
top bar, chat window, or escape menu). If all values in `pointerAction`
are zero, the call returns without injecting any event. Otherwise, while
the cursor is locked to the center of the screen, it also throws if the
center overlaps such an element, since the event lands there. Neither
check applies when this [`Class.VirtualInput`](VirtualInput.md) targets a plugin window.

Throws a runtime error if `position` (after
[`ScreenInsets`](VirtualInput.md) conversion) is not finite
or exceeds ±1,000,000 pixels on either axis.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `position` (`Vector2`) — The position in pixels at which to inject the event, measured from the area set by [`ScreenInsets`](VirtualInput.md).
- `pointerAction` (`VirtualInputPointerAction`) — A dictionary describing the pointer action to inject. Accepted keys are `Wheel` (number), `Pan` ([`Datatype.Vector2`](../datatypes/Vector2.md)), and `Pinch` (number). Any omitted key defaults to zero; if all values are zero, no event is injected.

**Returns**

- `()`

### VirtualInput:SendTextInput

Injects a text input event as if the specified string was typed on a
keyboard.

This method injects a text input event, routing the given string directly
to the focused [`Class.TextBox`](TextBox.md) or the experience's text input handler as
if the player typed it on a physical keyboard. This is useful for
populating text fields without needing to simulate individual key presses.

This method throws a runtime error if [`Class.CoreGui`](CoreGui.md) has keyboard focus,
which includes a [`Class.TextBox`](TextBox.md) inside [`Class.CoreGui`](CoreGui.md) being focused, a
[`Class.CoreGui`](CoreGui.md) element selected for keyboard or gamepad navigation, or
the in-game escape menu being open. This check doesn't apply when this
[`Class.VirtualInput`](VirtualInput.md) targets a plugin window.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `text` (`string`) — The string to inject as text input.

**Returns**

- `()`

### VirtualInput:SendTouch

Queues one touch event for one finger, as a touch screen would.

This method queues one touch event for the finger labelled `touchId`, the
same as one event from a real touch screen. Fingers with different labels
that are down at the same time are separate touches, so gestures such as
pinch and rotate are made from several labels. The event is processed on a
later frame, so yield with `task.wait()` before checking the result, and
between events when timing or speed matters, such as for a long press or a
swipe.

This method throws a runtime error if:

- `touchId` is not positive, or `state` is not `Begin`, `Change`, or
  `End`.
- `state` is `Begin` and `touchId` is already down, or `state` is `Change`
  or `End` and `touchId` is not down.
- `state` is `Begin` and this [`Class.VirtualInput`](VirtualInput.md) already has 32 fingers
  down.
- `position` is not a finite number, or is more than 1,000,000 pixels from
  the top-left corner of the screen on either axis.
- `state` is `Begin` and the touch would land on interactive
  [`Class.CoreGui`](CoreGui.md). `Change` and `End` are not checked, since a finger
  stays with the element it touched down on.
- This [`Class.VirtualInput`](VirtualInput.md) targets a plugin window, or its experience is
  not currently receiving input. Touch input always goes to the main
  viewport.

If this [`Class.VirtualInput`](VirtualInput.md) is destroyed while fingers are still down and
its experience is still receiving input, they are lifted with `End`.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `touchId` (`int`) — A positive whole number that labels one finger from [`Enum.UserInputState.Begin`](../enums/UserInputState.md) to [`Enum.UserInputState.End`](../enums/UserInputState.md). Labels belong to this [`Class.VirtualInput`](VirtualInput.md), so two [`Class.VirtualInput`](VirtualInput.md) objects can both use `1`. Fractional values are rounded.
- `state` (`UserInputState`) — [`Enum.UserInputState.Begin`](../enums/UserInputState.md) to touch down, [`Enum.UserInputState.Change`](../enums/UserInputState.md) to move, or [`Enum.UserInputState.End`](../enums/UserInputState.md) to lift.
- `position` (`Vector2`) — Where the finger is, measured from the area set by [`ScreenInsets`](VirtualInput.md).

**Returns**

- `()`
