---
title: "UserInputService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UserInputService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UserInputService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UserInputService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d4dd3d3b9878578ccbe0e7b23467c1b28144961eaa417dbde6cec8b84c5b1acd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UserInputService

`UserInputService` is primarily used to detect the input types available on a
user's device, as well as detect input events.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

`UserInputService` is primarily used to detect the input types available on a
user's device, as well as detect input events. It allows you to perform
different actions depending on the device and, in turn, provide the best
experience for the end user.

As this service is intended for client-side usage only, its properties,
methods, and events can only be used in a [`Class.LocalScript`](LocalScript.md), a
[`Class.ModuleScript`](ModuleScript.md) required by a [`Class.LocalScript`](LocalScript.md), or a [`Class.Script`](Script.md)
with [`RunContext`](BaseScript.md) set to [`Enum.RunContext.Client`](../enums/RunContext.md).

## Properties

### UserInputService.AccelerometerEnabled

Describes whether the user's device has an accelerometer.

This property describes whether the user's device has an accelerometer, a
component found in most mobile devices that measures acceleration (change
in speed).

If the device has an enabled accelerometer, you can get its current
acceleration by using the
[`GetDeviceAcceleration()`](UserInputService.md)
method or track when the device's acceleration changes through the
[`DeviceAccelerationChanged`](UserInputService.md)
event.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** UserInputService-DeviceGravityChanged
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Input

### UserInputService.GamepadEnabled

Describes whether the user's device has an available gamepad.

This property describes whether the user's device has an available
gamepad. If `true`, you can use gamepad‑related methods such as
[`GetConnectedGamepads()`](UserInputService.md).

For seamless cross-platform compatibility on mixed-input devices, see
[`PreferredInput`](UserInputService.md) which more
accurately reflects which input (mouse/keyboard, touch, gamepad, etc.) the
player is likely using as the **primary** input.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Input

### UserInputService.GyroscopeEnabled

Describes whether the user's device has a gyroscope.

This property describes whether the user's device has a gyroscope, a
component found in most mobile devices that detects orientation and
rotational speed.

If the device has a gyroscope, you can incorporate it into your experience
using the [`GetDeviceRotation()`](UserInputService.md)
method or track when the device's rotation changes through the
[`DeviceRotationChanged`](UserInputService.md)
event.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Input

### UserInputService.KeyboardEnabled

Describes whether the user's device has a keyboard available.

This property describes whether the user's device has a keyboard
available. If `true`, you can use key‑related methods such as
[`IsKeyDown()`](UserInputService.md) or
[`GetKeysPressed()`](UserInputService.md).

For seamless cross-platform compatibility on mixed-input devices, see
[`PreferredInput`](UserInputService.md) which more
accurately reflects which input (mouse/keyboard, touch, gamepad, etc.) the
player is likely using as the **primary** input.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Input

### UserInputService.ModalEnabled

Toggles whether Roblox's mobile controls are hidden on mobile devices.

The `ModalEnabled` property determines whether character controls are
hidden on [`TouchEnabled`](UserInputService.md) devices. By
default, this property is `false` and controls are visible.

This property will only work when used in a [`Class.LocalScript`](LocalScript.md) running
for the player whose character controls are to be hidden.

Even if mobile controls are hidden for a player on a touch‑enabled device,
other events such as [`InputBegan`](UserInputService.md) and
[`TouchSwipe`](UserInputService.md) can still be used to
process other forms of input.

- **Type:** `boolean`
- **Tags:** Deprecated
- **Deprecated:** This item has been superseded by [`Class.GuiService.TouchControlsEnabled`](GuiService.md)
which should be used in all new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### UserInputService.MouseBehavior

Determines whether the user's mouse can be moved freely or is locked.

This property sets how the user's mouse behaves based on the
[`Enum.MouseBehavior`](../enums/MouseBehavior.md) enum. It can be set to three values:

- [`Enum.MouseBehavior.Default`](../enums/MouseBehavior.md) &mdash; The mouse moves freely around the
  user's screen.
- [`Enum.MouseBehavior.LockCenter`](../enums/MouseBehavior.md) &mdash; The mouse is locked and cannot
  move from the center of the user's screen.
- [`Enum.MouseBehavior.LockCurrentPosition`](../enums/MouseBehavior.md) &mdash; The mouse is locked and
  cannot move from its current position on the user's screen at the time
  of locking.

The value of this property does not affect the sensitivity of events
tracking mouse movement. For example,
[`GetMouseDelta`](UserInputService.md) returns the same
[`Datatype.Vector2`](../datatypes/Vector2.md) screen position in pixels regardless of whether the
mouse is locked or able to move freely around the user's screen. As a
result, default scripts like those controlling the camera are not impacted
by this property.

This property is overridden if a [`Class.GuiButton`](GuiButton.md) with
[`Modal`](GuiButton.md) enabled is [`Visible`](GuiButton.md)
unless the player's right mouse button is down.

Note that if the mouse is locked,
[`InputChanged`](UserInputService.md) will still fire when
the player moves the mouse and will pass in the delta that the mouse
attempted to move by. Additionally, if the player is kicked from the
experience, the mouse will be forcefully unlocked.

- **Type:** `MouseBehavior`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### UserInputService.MouseDeltaSensitivity

Scales the delta (change) output of the user's [`Class.Mouse`](Mouse.md).

This property determines the sensitivity of the user's [`Class.Mouse`](Mouse.md). It
can be used to adjust the sensitivity of events tracking mouse movement,
such as [`GetMouseDelta()`](UserInputService.md).

This property does not affect the movement of the mouse icon, nor the
camera sensitivity that the user has selected for their client.

This property has a maximum value of `10` and a minimum value of `0`. When
sensitivity is `0`, events that track the mouse's movement will still fire
but all parameters and properties indicating the change in mouse position
will return `0`.

- **Type:** `float`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Input

### UserInputService.MouseEnabled

Describes whether the user's device has a mouse available.

This property describes whether the user's device has a mouse available.
If `true`, you can use mouse‑related methods such as
[`GetMouseLocation()`](UserInputService.md).

For seamless cross-platform compatibility on mixed-input devices, see
[`PreferredInput`](UserInputService.md) which more
accurately reflects which input (mouse/keyboard, touch, gamepad, etc.) the
player is likely using as the **primary** input.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Input

### UserInputService.MouseIcon

The content ID of the image for the user's mouse icon.

This property determines the content ID of the image for the user's mouse
icon. If blank, a default arrow pointer is used. While the cursor hovers
over certain UI objects such as an [`Class.ImageButton`](ImageButton.md),
[`Class.TextButton`](TextButton.md), [`Class.TextBox`](TextBox.md), or [`Class.ProximityPrompt`](ProximityPrompt.md), this
image will be overridden and temporarily ignored.

To hide the cursor entirely, do **not** use a transparent image; instead,
set [`MouseIconEnabled`](UserInputService.md) to `false`.

- **Type:** `ContentId`
- **Code samples:** UserInputService-MouseIcon
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### UserInputService.MouseIconContent

The content ID of the image for the user's mouse icon. Only supports asset
URIs.

This property determines the content ID of the image for the user's mouse
icon. If blank, a default arrow pointer is used. While the cursor hovers
over certain UI objects such as an [`Class.ImageButton`](ImageButton.md),
[`Class.TextButton`](TextButton.md), [`Class.TextBox`](TextBox.md), or [`Class.ProximityPrompt`](ProximityPrompt.md), this
image will be overridden and temporarily ignored. Only asset URIs are
supported for this property.

To hide the cursor entirely, do **not** use a transparent image; instead,
set [`MouseIconEnabled`](UserInputService.md) to `false`.

- **Type:** `Content`
- **Code samples:** UserInputService-MouseIcon
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### UserInputService.MouseIconEnabled

Determines whether the mouse icon is visible.

This property determines whether the mouse icon is visible. To detect when
this property changes, you must listen to when the
[`MouseEnabled`](UserInputService.md) property changes.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### UserInputService.OnScreenKeyboardPosition

Determines the position of the on-screen keyboard.

This property describes the position of the on-screen keyboard in pixels.
The keyboard's position is [`Vector2.new(0, 0)`](../datatypes/Vector2.md) when it is
not visible.

See also
[`OnScreenKeyboardVisible`](UserInputService.md)
and [`OnScreenKeyboardSize`](UserInputService.md).

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### UserInputService.OnScreenKeyboardSize

Determines the size of the on-screen keyboard.

This property describes the size of the on-screen keyboard in pixels. The
keyboard's size is [`Vector2.new(0, 0)`](../datatypes/Vector2.md) when it is not
visible.

See also
[`OnScreenKeyboardVisible`](UserInputService.md)
and
[`OnScreenKeyboardPosition`](UserInputService.md).

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### UserInputService.OnScreenKeyboardVisible

Describes whether an on-screen keyboard is currently visible on the user's
screen.

This property describes whether an on-screen keyboard is currently visible
on the user's screen.

See also
[`OnScreenKeyboardSize`](UserInputService.md) and
[`OnScreenKeyboardPosition`](UserInputService.md).

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### UserInputService.PreferredInput

Queries the primary input type a player is using, based on anticipated
user behavior.

This read-only property lets you query the **primary** input type a player
is likely using, based on anticipated user behavior, to ensure UI elements
like on‑screen buttons and menus work elegantly across devices. For
example, a touch‑enabled device assumes touch is the default input and
that touch buttons may appear for actions, but if a player connects an
additional bluetooth keyboard/mouse or gamepad, you can assume they want
to switch to that as the primary input type and possibly use touch as a
backup input for on‑screen UI.

The value of `PreferredInput` changes based on built‑in device inputs and
the player's most recent interaction with a connected gamepad or
keyboard/mouse. Examples include:

<table>
  <thead>
    <tr>
      <th>Real-World Scenario</th>
      <th><code>PreferredInput</code></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Player is using a phone with no other connected input devices; no possibility of an input type change.</td>
      <td><code>Enum.PreferredInput|Touch</code></td>
    </tr>
    <tr>
      <td>Player is using a mobile device with a bluetooth keyboard & mouse connected, but no gamepad is connected.</td>
      <td><code>Enum.PreferredInput|KeyboardAndMouse</code></td>
    </tr>
    <tr>
      <td>Player is using a tablet with a bluetooth gamepad connected, but no keyboard or mouse is connected.</td>
      <td><code>Enum.PreferredInput|Gamepad</code></td>
    </tr>
    <tr>
      <td>Player is using an Xbox or PlayStation with a bluetooth keyboard & mouse connected and has most recently interacted with the keyboard or mouse.</td>
      <td><code>Enum.PreferredInput|KeyboardAndMouse</code></td>
    </tr>
    <tr>
      <td>Player is on a Windows or Mac PC with a gamepad connected and has most recently interacted with the gamepad.</td>
      <td><code>Enum.PreferredInput|Gamepad</code></td>
    </tr>
  </tbody>
</table>

- **Type:** `PreferredInput`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** UserInputService-PreferredInput
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Input

### UserInputService.TouchEnabled

Describes whether the user's device has a touch screen available.

This property describes whether the user's device has a touch screen
available. If `true`, you can use touch‑related events such as
[`TouchStarted`](UserInputService.md) and
[`TouchMoved`](UserInputService.md).

For seamless cross-platform compatibility on mixed-input devices, see
[`PreferredInput`](UserInputService.md) which more
accurately reflects which input (mouse/keyboard, touch, gamepad, etc.) the
player is likely using as the **primary** input.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Input

### UserInputService.TouchScreenEnabled

Describes whether the user's device has a touch screen, reflecting the
device's true hardware capability.

Read-only. Whether the user's device has a touch screen. Defaults to
`false`; the engine sets it to `true` on devices with a physical touch
screen.

Unlike [`TouchEnabled`](UserInputService.md), which reports
`false` on some touch-capable desktop hardware (such as a Windows laptop
with a touch screen) to avoid switching those devices to mobile-style
controls, `TouchScreenEnabled` reflects the device's true touch
capability.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxScriptSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Input

### UserInputService.UserHeadCFrame

Describes the orientation and position of a user's head, if they are
actively using a virtual reality headset.

The UserHeadCFrame used to describe the orientation and position of a
user's head, if they are actively using a virtual reality headset.

- **Type:** `CFrame`
- **Tags:** ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This item has been superseded by [`Class.UserInputService:GetUserCFrame()`](UserInputService.md)
which should be used in all new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### UserInputService.VREnabled

Indicates whether the user is using a virtual reality headset.

This property describes whether the user is using a virtual reality (VR)
device. If `true`, you can use VR‑related properties, methods, and events
in [`Class.VRService`](VRService.md).

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **Deprecated:** This property has been superseded by [`Class.VRService.VREnabled`](VRService.md) which
should be used in all new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Input

## Methods

### UserInputService:CreateVirtualInput

Creates a [`Class.VirtualInput`](VirtualInput.md) object for simulating mouse, keyboard,
pointer, and touch input.

This method creates a [`Class.VirtualInput`](VirtualInput.md) object for simulating mouse,
keyboard, pointer, and touch input as if it were performed by a real user.
It is intended for testing and automation workflows that need to simulate
user interaction inside a running experience. Simulated input is
restricted to the experience's own UI elements and cannot interact with
arbitrary or system-level GUI.

This method throws a runtime error if [`Class.VirtualInput`](VirtualInput.md) is not
supported in the current context, if the [`Class.DataModel`](DataModel.md) is unavailable,
or if `target` is invalid, unparented, or inaccessible to the calling
script.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `target` (`Instance?`, default `nil`) — Optional. The window to send input to instead of the main viewport, such as a [`Class.DockWidgetPluginGui`](DockWidgetPluginGui.md). Must be a [`Class.LayerCollector`](LayerCollector.md) in the same [`Class.DataModel`](DataModel.md). Non-main windows must be parented and accessible to the calling script's security context. If `nil`, input goes to the main viewport.

**Returns**

- `Object` — A new [`Class.VirtualInput`](VirtualInput.md) object.

### UserInputService:GamepadSupports

Returns whether the given [`Enum.UserInputType`](../enums/UserInputType.md) gamepad supports a button
corresponding with the given [`Enum.KeyCode`](../enums/KeyCode.md).

This method returns whether the given [`Enum.UserInputType`](../enums/UserInputType.md) gamepad
supports a button corresponding with the given [`Enum.KeyCode`](../enums/KeyCode.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `gamepadNum` (`UserInputType`) — The [`Enum.UserInputType`](../enums/UserInputType.md) of the gamepad.
- `gamepadKeyCode` (`KeyCode`) — The [`Enum.KeyCode`](../enums/KeyCode.md) of the button in question.

**Returns**

- `boolean` — Whether the given gamepad supports a button corresponding with the given [`Enum.KeyCode`](../enums/KeyCode.md).

### UserInputService:GetConnectedGamepads

Returns an array of [`Enum.UserInputType`](../enums/UserInputType.md) gamepads currently connected.

This method returns an array of [`Enum.UserInputType`](../enums/UserInputType.md) gamepads currently
connected. If no gamepads are connected, the array will be empty.

Alternatively to detecting all gamepads, the
[`PreferredInput`](UserInputService.md) property can be
used to more accurately reflect which input (mouse/keyboard, touch,
gamepad, etc.) the player is likely using as the **primary** input.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `Array` — An array of [`UserInputTypes`](../enums/UserInputType.md) corresponding with the gamepads connected to the user's device.

### UserInputService:GetDeviceAcceleration

Returns an [`Class.InputObject`](InputObject.md) that describes the device's current
acceleration.

This method returns an [`Class.InputObject`](InputObject.md) that describes the device's
current acceleration. For this to function, the user's device must have an
enabled accelerometer as queried through the
[`AccelerometerEnabled`](UserInputService.md)
property.

To track when the device's acceleration changes, use the
[`DeviceAccelerationChanged`](UserInputService.md)
event.

- **Code samples:** UserInputService-GetDeviceAcceleration
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `InputObject` — An [`Class.InputObject`](InputObject.md) describing the device's current acceleration, with [`Position`](InputObject.md) representing the acceleration force on each local device axis.

### UserInputService:GetDeviceGravity

Returns an [`Class.InputObject`](InputObject.md) describing the device's current gravity
vector.

This method returns an [`Class.InputObject`](InputObject.md) describing the device's current
gravity vector. The vector is determined by the device's orientation
relative to the real-world force of gravity. For example:

- [`Vector3.new(0, 0, -9.81)`](../datatypes/Vector3.md) if the device is perfectly
  upright (portrait)
- [`Vector3.new(9.81, 0, 0)`](../datatypes/Vector3.md) if the left side of the
  device is pointing down
- [`Vector3.new(0, -9.81, 0)`](../datatypes/Vector3.md) if the back of the device is
  pointing down

Gravity is only tracked for devices with an enabled gyroscope as queried
through [`GyroscopeEnabled`](UserInputService.md).

To track when the device's gravity changes, use the
[`DeviceGravityChanged`](UserInputService.md) event.

- **Code samples:** UserInputService-GetDeviceGravity
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `InputObject` — An [`Class.InputObject`](InputObject.md) describing the device's current gravity vector, with [`Position`](InputObject.md) representing the force of gravity on each local device axis.

### UserInputService:GetDeviceRotation

Returns an [`Class.InputObject`](InputObject.md) and a [`Datatype.CFrame`](../datatypes/CFrame.md) describing the
device's current rotation vector.

This method returns an [`Class.InputObject`](InputObject.md) and a [`Datatype.CFrame`](../datatypes/CFrame.md)
describing the device's current rotation vector.

Device rotation is only tracked for devices with an enabled gyroscope as
queried through
[`GyroscopeEnabled`](UserInputService.md).

- **Code samples:** UserInputService-GetDeviceRotation
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `Tuple` — A tuple containing two properties: The delta describing the amount of rotation that last happened, and the [`Datatype.CFrame`](../datatypes/CFrame.md) of the device's current rotation relative to its default reference frame.

### UserInputService:GetFocusedTextBox

Returns the [`Class.TextBox`](TextBox.md) the client is currently focused on.

This method returns the [`Class.TextBox`](TextBox.md) the client is currently focused
on. A [`Class.TextBox`](TextBox.md) can be manually selected by the user, or selection
can be forced using the [`Class.TextBox:CaptureFocus()`](TextBox.md) method. If no
[`Class.TextBox`](TextBox.md) is selected, this method will return `nil`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `TextBox` — The currently focused [`Class.TextBox`](TextBox.md), or `nil` if no [`Class.TextBox`](TextBox.md) is focused.

### UserInputService:GetGamepadConnected

Returns whether a gamepad with the given [`Enum.UserInputType`](../enums/UserInputType.md) is
connected.

This method returns whether a gamepad with the given [`Enum.UserInputType`](../enums/UserInputType.md)
is connected.

Alternatively to detecting a specific gamepad by [`Enum.UserInputType`](../enums/UserInputType.md), the
[`PreferredInput`](UserInputService.md) property can be
used to more accurately reflect which input (mouse/keyboard, touch,
gamepad, etc.) the player is likely using as the **primary** input.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `gamepadNum` (`UserInputType`) — The [`Enum.UserInputType`](../enums/UserInputType.md) of the gamepad in question.

**Returns**

- `boolean` — Whether a gamepad associated with [`Enum.UserInputType`](../enums/UserInputType.md) is connected.

### UserInputService:GetGamepadState

Returns an array of [`InputObjects`](InputObject.md) for all available
inputs on the given gamepad, representing each input's last input state.

This method returns an array of [`InputObjects`](InputObject.md) for all
available inputs on the given [`Enum.UserInputType`](../enums/UserInputType.md) gamepad, representing
each input's last input state.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `gamepadNum` (`UserInputType`) — The [`Enum.UserInputType`](../enums/UserInputType.md) corresponding with the gamepad in question.

**Returns**

- `List<InputObject>` — An array of [`InputObjects`](InputObject.md) representing the current state of all available inputs for the given gamepad.

### UserInputService:GetImageForKeyCode

Returns an image for the requested [`Enum.KeyCode`](../enums/KeyCode.md).

This method takes the requested [`Enum.KeyCode`](../enums/KeyCode.md) and returns the associated
image for the currently connected gamepad device (limited to Xbox,
PlayStation, and Windows). This means that if the connected controller is
an Xbox&nbsp;One controller, the user sees Xbox assets. Similarly, if the
connected device is a PlayStation controller, the user sees PlayStation
assets. If you want to use custom assets, see
[`GetStringForKeyCode()`](UserInputService.md).

For most use cases, consider using [`Class.InputActionLabel`](InputActionLabel.md) instead. It is
a [`Class.GuiObject`](GuiObject.md) that automatically displays the correct key icon for
an [`Class.InputAction`](InputAction.md) and updates when the player switches input devices
or rebinds the action, without any scripting. `GetImageForKeyCode()`
remains useful for advanced or fully custom interfaces where you need
direct access to the underlying image asset.

- **Code samples:** UserInputService-GetImageForKeyCode
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `keyCode` (`KeyCode`) — The [`Enum.KeyCode`](../enums/KeyCode.md) for which to fetch the associated image.

**Returns**

- `ContentId` — The returned image asset ID.

### UserInputService:GetKeysPressed

Returns an array of [`InputObjects`](InputObject.md) associated with the
[`keys`](../enums/KeyCode.md) currently being pressed down.

This method returns an array of [`InputObjects`](InputObject.md)
associated with the keys currently being pressed down. The array can be
iterated through to determine which keys are currently being pressed,
using the [`Class.InputObject.KeyCode`](InputObject.md) names or values.

To check if a specific key is being pressed, use
[`IsKeyDown()`](UserInputService.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `List<InputObject>` — An array of [`InputObjects`](InputObject.md) associated with the keys currently being pressed.

### UserInputService:GetLastInputType

Returns the [`Enum.UserInputType`](../enums/UserInputType.md) associated with the user's most recent
input.

This method returns the [`Enum.UserInputType`](../enums/UserInputType.md) associated with the user's
most recent input. For example, if the user's previous input had been
pressing the <kbd>A</kbd> key, the returned [`Enum.UserInputType`](../enums/UserInputType.md) value
would be [`Keyboard`](../enums/UserInputType.md).

For seamless cross-platform compatibility on mixed-input devices, see
[`PreferredInput`](UserInputService.md) which more
accurately reflects which input (mouse/keyboard, touch, gamepad, etc.) the
player is likely using as the **primary** input. `GetLastInputType()`
remains for advanced workflows or control schemes that rely on detecting
and responding to the player's specific most recent [`Enum.UserInputType`](../enums/UserInputType.md).

- **Code samples:** UserInputService-GetLastInputType
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `UserInputType` — The [`Enum.UserInputType`](../enums/UserInputType.md) associated with the user's most recent input.

### UserInputService:GetMouseButtonsPressed

Returns an array of [`InputObjects`](InputObject.md) associated with the
mouse buttons currently being held down.

This method returns an array of [`InputObjects`](InputObject.md)
associated with the mouse buttons currently being held down. The array can
be iterated through to determine which buttons are currently being held,
using the [`Class.InputObject.KeyCode`](InputObject.md) names or values.

Mouse buttons that are tracked by this method include `MouseButton1`
(left), `MouseButton2` (right), and `MouseButton3` (middle).

If the user is not pressing any mouse button down when the method is
called, it will return an empty array.

- **Code samples:** UserInputService-GetMouseButtonsPressed
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `List<InputObject>` — An array of [`InputObjects`](InputObject.md) corresponding to the mouse buttons currently being currently held down.

### UserInputService:GetMouseDelta

Returns the change, in pixels, of the position of the player's
[`Class.Mouse`](Mouse.md) in the last rendered frame. Only works if the mouse is
locked.

This method returns the change, in pixels, of the position of the player's
[`Class.Mouse`](Mouse.md) in the last rendered frame, only if the mouse has been
locked using the [`MouseBehavior`](UserInputService.md)
property; otherwise the returned [`Datatype.Vector2`](../datatypes/Vector2.md) values will be `0`.

The sensitivity of the mouse, determined in the client's settings and
[`MouseDeltaSensitivity`](UserInputService.md), will
influence the result.

- **Code samples:** UserInputService-GetMouseDelta
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `Vector2` — Change in movement of the mouse.

### UserInputService:GetMouseLocation

Returns the current screen location of the player's [`Class.Mouse`](Mouse.md) relative
to the top-left corner of the screen.

This method returns a [`Datatype.Vector2`](../datatypes/Vector2.md) representing the current screen
location of the player's [`Class.Mouse`](Mouse.md) in pixels relative to the top‑left
corner. This does not account for the [`Enum.ScreenInsets`](../enums/ScreenInsets.md); to get the
top‑left and bottom‑right insets, call [`Class.GuiService:GetGuiInset()`](GuiService.md).

If the location of the mouse pointer is offscreen or the player's device
does not have a mouse, the returned value will be undetermined.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `Vector2` — A [`Datatype.Vector2`](../datatypes/Vector2.md) representing the current screen location of the mouse, in pixels.

### UserInputService:GetNavigationGamepads

Returns an array of gamepads connected and enabled for [`Class.GuiObject`](GuiObject.md)
navigation in descending order of priority.

This method returns an array of gamepads that are connected and enabled
for [`Class.GuiObject`](GuiObject.md) navigation, but does not influence navigation
controls. This list is in descending order of priority, meaning it can be
iterated over to determine which gamepad should have navigation control.

See also
[`SetNavigationGamepad()`](UserInputService.md),
[`IsNavigationGamepad()`](UserInputService.md), and
[`GetConnectedGamepads()`](UserInputService.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `Array` — An array of [`UserInputTypes`](../enums/UserInputType.md) that can be used for navigation, in descending order of priority.

### UserInputService:GetStringForKeyCode

Returns a string representing a key the user should press in order to
input a given [`Enum.KeyCode`](../enums/KeyCode.md), optionally in an abbreviated format.

This method returns a string representing a key the user should press in
order to input a given [`Enum.KeyCode`](../enums/KeyCode.md), keeping in mind their keyboard
layout. For key codes that require some modifier to be held, this method
returns the key to be pressed in addition to the modifier. See the
examples below for further explanation.

For most use cases, consider using [`Class.InputActionLabel`](InputActionLabel.md) instead. It is
a [`Class.GuiObject`](GuiObject.md) that automatically displays the correct key text or
icon for an [`Class.InputAction`](InputAction.md) and updates when the player switches input
devices or rebinds the action, without any scripting.
`GetStringForKeyCode()` remains useful for advanced or fully custom
interfaces where you need the raw display string.

When using Roblox with a non‑QWERTY keyboard layout, key codes are mapped
to equivalent QWERTY positions. For example, pressing <kbd>A</kbd> on an
AZERTY keyboard results in [`Enum.KeyCode.Q`](../enums/KeyCode.md), potentially leading to
mismatched information on experience UI elements. This method solves the
issue by providing the actual key to be pressed while using non‑QWERTY
keyboard layouts.

<table size="small">
  <thead>
    <tr>
      <th>KeyCode</th>
      <th>QWERTY Return</th>
      <th>AZERTY Return</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Enum.KeyCode.Q</code></td>
      <td><code>Q</code></td>
      <td><code>A</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.W</code></td>
      <td><code>W</code></td>
      <td><code>Z</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.Equals</code></td>
      <td><code>=</code></td>
      <td><code>=</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.At</code></td>
      <td><code>2</code> because <code>@</code> is typed with <kbd>Shift</kbd><kbd>2</kbd></td>
      <td><code>É</code></td>
    </tr>
  </tbody>
</table>

###### Abbreviated Format

When `format` is set to [`Enum.KeyCodeStringFormat.Abbreviated`](../enums/KeyCodeStringFormat.md), the method
returns shortened key names suitable for compact UI elements, for example
`"LCtrl"` instead of `"LeftControl"`, `"Bksp"` instead of `"Backspace"`,
or `"Esc"` instead of `"Escape"`. If no abbreviation exists for the given
key code, the default string is returned.

###### Gamepad Usage

`GetStringForKeyCode()` returns the string mapping for the [`Enum.KeyCode`](../enums/KeyCode.md)
for the most recently connected gamepad. If the connected controller is
not supported, the method returns the default string conversion for the
requested key code.

The following example shows how you can map custom assets for
[`ButtonA`](../enums/KeyCode.md):

```
local UserInputService = game:GetService("UserInputService")

local imageLabel = script.Parent
local key = Enum.KeyCode.ButtonA

local mappings = {
	ButtonA = "rbxasset://BUTTON_A_ASSET", -- Replace with the desired ButtonA asset
	ButtonCross = "rbxasset://BUTTON_CROSS_ASSET"  -- Replace with the desired ButtonCross asset
}

local mappedKey = UserInputService:GetStringForKeyCode(key)
local image = mappings[mappedKey]

imageLabel.Image = image
```

###### Gamepad Mappings

The directional pad key codes do not have any differences based on device.
[`Enum.KeyCode.ButtonSelect`](../enums/KeyCode.md) has slightly different behavior in some cases.
Use both PlayStation mappings to ensure users see the correct buttons.

<table size="small">
  <thead>
    <tr>
      <th>KeyCode</th>
      <th>PlayStation Return Value</th>
      <th>Xbox Return Value</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Enum.KeyCode.ButtonA</code></td>
      <td><code>ButtonCross</code></td>
      <td><code>ButtonA</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonB</code></td>
      <td><code>ButtonCircle</code></td>
      <td><code>ButtonB</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonX</code></td>
      <td><code>ButtonSquare</code></td>
      <td><code>ButtonX</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonY</code></td>
      <td><code>ButtonTriangle</code></td>
      <td><code>ButtonY</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonL1</code></td>
      <td><code>ButtonL1</code></td>
      <td><code>ButtonLB</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonL2</code></td>
      <td><code>ButtonL2</code></td>
      <td><code>ButtonLT</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonL3</code></td>
      <td><code>ButtonL3</code></td>
      <td><code>ButtonLS</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonR1</code></td>
      <td><code>ButtonR1</code></td>
      <td><code>ButtonRB</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonR2</code></td>
      <td><code>ButtonR2</code></td>
      <td><code>ButtonRT</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonR3</code></td>
      <td><code>ButtonR3</code></td>
      <td><code>ButtonRS</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonStart</code></td>
      <td><code>ButtonOptions</code></td>
      <td><code>ButtonStart</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonSelect</code></td>
      <td><code>ButtonTouchpad</code> and <code>ButtonShare</code></td>
      <td><code>ButtonSelect</code></td>
    </tr>
  </tbody>
</table>

###### Legacy System Images

When using a [`Enum.KeyCode`](../enums/KeyCode.md) that may be better represented as an image,
such as for an [`Class.ImageLabel`](ImageLabel.md) in a user interface, you can use the
following legacy icons. However, it's recommended that you use
[`GetImageForKeyCode()`](UserInputService.md) as a
more modern, cross‑platform method to retrieve Xbox and PlayStation
controller icons.

<table size="small">
  <thead>
    <tr>
      <th>KeyCode</th>
      <th>Asset ID</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Enum.KeyCode.ButtonX</code></td>
      <td><code>rbxasset://textures/ui/Controls/xboxX.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonY</code></td>
      <td><code>rbxasset://textures/ui/Controls/xboxY.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonA</code></td>
      <td><code>rbxasset://textures/ui/Controls/xboxA.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonB</code></td>
      <td><code>rbxasset://textures/ui/Controls/xboxB.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.DPadLeft</code></td>
      <td><code>rbxasset://textures/ui/Controls/dpadLeft.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.DPadRight</code></td>
      <td><code>rbxasset://textures/ui/Controls/dpadRight.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.DPadUp</code></td>
      <td><code>rbxasset://textures/ui/Controls/dpadUp.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.DPadDown</code></td>
      <td><code>rbxasset://textures/ui/Controls/dpadDown.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonSelect</code></td>
      <td><code>rbxasset://textures/ui/Controls/xboxView.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonStart</code></td>
      <td><code>rbxasset://textures/ui/Controls/xboxmenu.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonL1</code></td>
      <td><code>rbxasset://textures/ui/Controls/xboxLB.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonR1</code></td>
      <td><code>rbxasset://textures/ui/Controls/xboxRB.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonL2</code></td>
      <td><code>rbxasset://textures/ui/Controls/xboxLT.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonR2</code></td>
      <td><code>rbxasset://textures/ui/Controls/xboxRT.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonL3</code></td>
      <td><code>rbxasset://textures/ui/Controls/xboxLS.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.ButtonR3</code></td>
      <td><code>rbxasset://textures/ui/Controls/xboxRS.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.Thumbstick1</code></td>
      <td><code>rbxasset://textures/ui/Controls/xboxLSDirectional.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.Thumbstick2</code></td>
      <td><code>rbxasset://textures/ui/Controls/xboxRSDirectional.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.Backspace</code></td>
      <td><code>rbxasset://textures/ui/Controls/backspace.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.Return</code></td>
      <td><code>rbxasset://textures/ui/Controls/return.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.LeftShift</code></td>
      <td><code>rbxasset://textures/ui/Controls/shift.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.RightShift</code></td>
      <td><code>rbxasset://textures/ui/Controls/shift.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.Tab</code></td>
      <td><code>rbxasset://textures/ui/Controls/tab.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.Quote</code></td>
      <td><code>rbxasset://textures/ui/Controls/apostrophe.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.Comma</code></td>
      <td><code>rbxasset://textures/ui/Controls/comma.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.Backquote</code></td>
      <td><code>rbxasset://textures/ui/Controls/graveaccent.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.Period</code></td>
      <td><code>rbxasset://textures/ui/Controls/period.png</code></td>
    </tr>
    <tr>
      <td><code>Enum.KeyCode.Space</code></td>
      <td><code>rbxasset://textures/ui/Controls/spacebar.png</code></td>
    </tr>
  </tbody>
</table>

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `keyCode` (`KeyCode`) — The [`Enum.KeyCode`](../enums/KeyCode.md) to get the display string for.
- `format` (`KeyCodeStringFormat`, default `Default`) — An [`Enum.KeyCodeStringFormat`](../enums/KeyCodeStringFormat.md) value that controls the format of the returned string. Defaults to [`Enum.KeyCodeStringFormat.Default`](../enums/KeyCodeStringFormat.md). Pass [`Enum.KeyCodeStringFormat.Abbreviated`](../enums/KeyCodeStringFormat.md) to get shortened labels suitable for compact UI such as `"Bksp"`, `"LCtrl"`, or `"Esc"`.

**Returns**

- `string` — A string representing the key the user should press for the given key code, formatted according to the specified [`Enum.KeyCodeStringFormat`](../enums/KeyCodeStringFormat.md).

### UserInputService:GetSupportedGamepadKeyCodes

Returns an array of [`KeyCodes`](../enums/KeyCode.md) that the gamepad associated
with the given [`Enum.UserInputType`](../enums/UserInputType.md) supports.

This method returns an array of [`KeyCodes`](../enums/KeyCode.md) that the gamepad
associated with the given [`Enum.UserInputType`](../enums/UserInputType.md) supports. If called on a
non‑connected gamepad, returns an empty array.

To determine if a specific [`Enum.KeyCode`](../enums/KeyCode.md) is supported, use
[`GamepadSupports()`](UserInputService.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `gamepadNum` (`UserInputType`) — The [`Enum.UserInputType`](../enums/UserInputType.md) of the gamepad.

**Returns**

- `Array` — An array of [`KeyCodes`](../enums/KeyCode.md) supported by the given gamepad.

### UserInputService:GetUserCFrame

Returns a [`Datatype.CFrame`](../datatypes/CFrame.md) describing the position and orientation of a
specified virtual reality device.

The [`Class.UserInputService:GetUserCFrame()`](UserInputService.md) method returns a
[`Datatype.CFrame`](../datatypes/CFrame.md) describing the position and orientation of a specified
[`Enum.UserCFrame`](../enums/UserCFrame.md) virtual reality (VR) device. If the specified device is
not connected, the method returns [`CFrame.new()`](../datatypes/CFrame.md).

For example, the code snippet below prints the CFrame of the user's VR
headset.

```lua
local UserInputService = game:GetService("UserInputService")
local cframe = UserInputService:GetUserCFrame(Enum.UserCFrame.Head)

print(cframe)
```

By using the method, players can implement features such as re-positioning
the user's in-game character corresponding to the location of a connected
VR device. This can be done by changing the _CFrame_ of the user's in-game
body parts to match the _CFrame_ of the specified VR device using
[`Enum.UserCFrame`](../enums/UserCFrame.md) and [`Datatype.CFrame`](../datatypes/CFrame.md) value arguments passed by the
event.

See also:

- [`Class.UserInputService.UserCFrameChanged`](UserInputService.md), an event which fires when
  the [`Datatype.CFrame`](../datatypes/CFrame.md) of a VR device changes
- [`Class.VRService`](VRService.md), a service used to implement VR support

As this event only fires locally, it can only be used in a
[`Class.LocalScript`](LocalScript.md).

- **Tags:** Deprecated
- **Deprecated:** Use [`Class.VRService:GetUserCFrame()`](VRService.md) instead.
- **Code samples:** UserInputService-UserCFrameChanged
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `type` (`UserCFrame`) — The [`Enum.UserCFrame`](../enums/UserCFrame.md) corresponding to the VR device.

**Returns**

- `CFrame` — A [`Datatype.CFrame`](../datatypes/CFrame.md) describing the position and orientation of the specified VR device.

### UserInputService:IsGamepadButtonDown

Determines whether a particular button is pressed on a gamepad.

This method returns `true` if a particular button is pressed on a gamepad,
otherwise returns `false`.

See also [`Class.InputBinding`](InputBinding.md) as a way to hook gamepad and other input
interactions to [`InputActions`](InputAction.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `gamepadNum` (`UserInputType`) — The [`Enum.UserInputType`](../enums/UserInputType.md) of the given gamepad.
- `gamepadKeyCode` (`KeyCode`) — The [`Enum.KeyCode`](../enums/KeyCode.md) of the specified gamepad button.

**Returns**

- `boolean` — Whether the specified button on the given gamepad is pressed is pressed.

### UserInputService:IsKeyDown

Returns whether the given [`key`](../enums/KeyCode.md) is currently held down.

This method returns `true` if a particular key is pressed on a keyboard,
otherwise returns `false`.

See also [`Class.InputBinding`](InputBinding.md) as a way to hook key and other input
interactions to [`InputActions`](InputAction.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `keyCode` (`KeyCode`) — The [`Enum.KeyCode`](../enums/KeyCode.md) of the key.

**Returns**

- `boolean` — Whether the specified key is being held down.

### UserInputService:IsMouseButtonPressed

Returns whether the given mouse button is currently held down.

This method returns `true` if a particular mouse button is pressed,
otherwise returns `false`.

See also [`Class.InputBinding`](InputBinding.md) as a way to hook mouse button and other
input interactions to [`InputActions`](InputAction.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `mouseButton` (`UserInputType`) — The [`Enum.UserInputType`](../enums/UserInputType.md) of the mouse button.

**Returns**

- `boolean` — Whether the given mouse button is currently held down.

### UserInputService:IsNavigationGamepad

Returns `true` if the specified gamepad is allowed to control navigation
and selection [`GuiObjects`](GuiObject.md).

This method returns `true` if the specified gamepad is allowed to control
navigation and selection [`GuiObjects`](GuiObject.md).

Use [`SetNavigationGamepad()`](UserInputService.md)
to set a navigation gamepad, or
[`GetNavigationGamepads()`](UserInputService.md)
to get a list of all navigation gamepads.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `gamepadEnum` (`UserInputType`) — The [`Enum.UserInputType`](../enums/UserInputType.md) of the specified gamepad.

**Returns**

- `boolean` — Whether the specified gamepad is a navigation gamepad.

### UserInputService:RecenterUserHeadCFrame

Recenters the [`Datatype.CFrame`](../datatypes/CFrame.md) of the VR headset to the current
orientation of the headset worn by the user.

This method recenters the [`Datatype.CFrame`](../datatypes/CFrame.md) of the VR headset to the
current orientation of the headset worn by the user. This means that the
headset's current orientation is set to [`Datatype.CFrame.new()`](../datatypes/CFrame.md).

This method behaves identically to the [`Class.VRService`](VRService.md) method
[`RecenterUserHeadCFrame()`](VRService.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `()`

### UserInputService:SetNavigationGamepad

Sets whether or not the specified gamepad can move the [`Class.GuiObject`](GuiObject.md)
navigator.

This method sets whether the specified gamepad can move the
[`Class.GuiObject`](GuiObject.md) navigator.

Use [`IsNavigationGamepad()`](UserInputService.md)
to check if a specified gamepad is a set to be a navigation gamepad, or
[`GetNavigationGamepads()`](UserInputService.md)
to retrieve a list of all navigation gamepads.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Parameters**

- `gamepadEnum` (`UserInputType`) — The [`Enum.UserInputType`](../enums/UserInputType.md) of the specified gamepad.
- `enabled` (`boolean`) — Whether the specified gamepad can move the GUI navigator.

**Returns**

- `()`

## Events

### UserInputService.DeviceAccelerationChanged

Fires when a user moves a device that has an accelerometer.

This event fires when a user moves a device that has an accelerometer, a
component found in most mobile devices that measures acceleration (change
in speed). To determine whether a user's device has an accelerometer
enabled, use
[`AccelerometerEnabled`](UserInputService.md).

This event can be used along with
[`GetDeviceAcceleration()`](UserInputService.md)
to determine the current movement of a user's device.

- **Code samples:** UserInputService-DeviceAccelerationChanged
- **security:** None
- **capabilities:** Input

**Parameters**

- `acceleration` (`InputObject`) — An [`Class.InputObject`](InputObject.md), with a [`UserInputType`](InputObject.md) of [`Accelerometer`](../enums/UserInputType.md) and [`Position`](InputObject.md) that shows the force of gravity on each local device axis.

### UserInputService.DeviceGravityChanged

Fires when the force of gravity changes on a device that has an enabled
accelerometer.

This event fires when the device's gravity [`Datatype.Vector3`](../datatypes/Vector3.md) changes on a
device that has an accelerometer. To determine whether a user's device has
an accelerometer enabled, use
[`AccelerometerEnabled`](UserInputService.md).

A device's gravity vector represent the force of gravity on each of the
device's **X**, **Y**, and **Z** axes. While gravity never changes, the
force it exerts on each axis changes when the device rotates and changes
orientation. The force value exerted on each axis is a unit vector ranging
from `-1` to `1`.

If the device has an enabled accelerometer, you can use the
[`GetDeviceGravity()`](UserInputService.md) method to
get the current force of gravity on the user's device.

- **Code samples:** UserInputService-DeviceGravityChanged
- **security:** None
- **capabilities:** Input

**Parameters**

- `gravity` (`InputObject`) — An [`Class.InputObject`](InputObject.md) with a [`Position`](InputObject.md) property that shows the force of gravity on each local device axis. This position can be used as a direction to determine the direction of gravity relative to the device.

### UserInputService.DeviceRotationChanged

Fires when a user rotates a device that has a gyroscope.

This event fires when a user rotates a device that has a gyroscope, a
component found in most mobile devices that detects orientation and
rotational speed. To check if a user's device has an enabled gyroscope,
use [`GyroscopeEnabled`](UserInputService.md).

To query the current device rotation, use the
[`GetDeviceRotation()`](UserInputService.md) method.

Note that this event only fires when the Roblox client window is in focus.
Inputs will not be captured when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `rotation` (`InputObject`) — An [`Class.InputObject`](InputObject.md) providing info about the device's rotation. [`Position`](InputObject.md) represents the new rotation a [`Datatype.Vector3`](../datatypes/Vector3.md) positional value and [`Delta`](InputObject.md) represents the change in rotation in a [`Datatype.Vector3`](../datatypes/Vector3.md) positional value.
- `cframe` (`CFrame`) — A [`Datatype.CFrame`](../datatypes/CFrame.md) representing the device's current orientation.

### UserInputService.GamepadConnected

Fires when a gamepad is connected to the client.

This event fires when a gamepad is connected to the client. You can also
use [`GetConnectedGamepads()`](UserInputService.md)
to find the correct gamepad to use.

Alternatively, you can detect value changes to the
[`PreferredInput`](UserInputService.md) property which more
accurately reflects which input (mouse/keyboard, touch, gamepad, etc.) the
player is likely using as the **primary** input.

See also [`GamepadDisconnected`](UserInputService.md).

- **security:** None
- **capabilities:** Input

**Parameters**

- `gamepadNum` (`UserInputType`) — The [`Enum.UserInputType`](../enums/UserInputType.md) of the connected gamepad.

### UserInputService.GamepadDisconnected

Fires when a gamepad is disconnected from the client.

This event fires when a gamepad is disconnected from the client.

Alternatively, you can detect value changes to the
[`PreferredInput`](UserInputService.md) property which more
accurately reflects which input (mouse/keyboard, touch, gamepad, etc.) the
player is likely using as the **primary** input.

See also [`GamepadConnected`](UserInputService.md).

- **security:** None
- **capabilities:** Input

**Parameters**

- `gamepadNum` (`UserInputType`) — The[`Enum.UserInputType`](../enums/UserInputType.md) of the disconnected gamepad.

### UserInputService.InputBegan

Fires when a user begins interacting with an input device such as a mouse
or gamepad.

This event fires when a user begins interacting with an input device such
as a mouse or gamepad, such as when they first interact with a gamepad
button, although it does not capture mouse wheel movements. Can be used
along with [`InputChanged`](UserInputService.md) and
[`InputEnded`](UserInputService.md) to track when user input
begins, changes, and ends.

See also [`Class.InputBinding`](InputBinding.md) as a way to hook input device interactions
to [`InputActions`](InputAction.md).

Note that this event only fires when the Roblox client window is in focus.
It will not fire when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `input` (`InputObject`) — An [`Class.InputObject`](InputObject.md) instance containing information about the user's input.
- `gameProcessedEvent` (`boolean`) — Indicates whether the engine internally observed this input and acted on it. Generally this refers to UI processing, so if a button was touched or clicked from this input, `gameProcessedEvent` will be `true`.

### UserInputService.InputChanged

Fires when a user changes how they're interacting with an input device
such as a mouse or gamepad.

This event fires when a user changes how they're interacting with an input
device such as a mouse or gamepad. Can be used along with
[`InputBegan`](UserInputService.md) and
[`InputEnded`](UserInputService.md) to track when user input
begins, changes, and ends.

See also [`Class.InputBinding`](InputBinding.md) as a way to hook input device interactions
to [`InputActions`](InputAction.md).

Note that this event only fires when the Roblox client window is in focus.
It will not fire when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `input` (`InputObject`) — An [`Class.InputObject`](InputObject.md) instance containing information about the user's input.
- `gameProcessedEvent` (`boolean`) — Indicates whether the engine internally observed this input and acted on it. Generally this refers to UI processing, so if a button was touched or clicked from this input, `gameProcessedEvent` will be `true`. To ignore events that are automatically handled by Roblox like scrolling in a [`Class.ScrollingFrame`](ScrollingFrame.md), check that `gameProcessedEvent` is `false`.

### UserInputService.InputEnded

Fires when a user stops interacting with an input device such as a mouse
or gamepad.

This event fires when a user stops interacting with an input device such
as a mouse or gamepad, such as when they release a gamepad button. Can be
used along with [`InputBegan`](UserInputService.md) and
[`InputChanged`](UserInputService.md) to track when user
input begins, changes, and ends.

See also [`Class.InputBinding`](InputBinding.md) as a way to hook input device interactions
to [`InputActions`](InputAction.md).

Note that this event only fires when the Roblox client window is in focus.
It will not fire when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `input` (`InputObject`) — An [`Class.InputObject`](InputObject.md) instance containing information about the user input.
- `gameProcessedEvent` (`boolean`) — Indicates whether the engine internally observed this input and acted on it. Generally this refers to UI processing, so if a button was touched or clicked from this input, `gameProcessedEvent` will be `true`.

### UserInputService.JumpRequest

Fires whenever the client makes a request for their character to jump.

This event fires when there is a jump request from the client, for example
when the client presses the spacebar or jump button on mobile. Default
behavior is to set the player's [`Class.Humanoid.Jump`](Humanoid.md) property to `true`
which makes the player's character jump.

Since this event fires multiple times for a single jump request, using a
[debounce](../../../scripting/debounce.md) is recommended. This event does
not fire if [`Class.Player.Character`](Player.md) is set to nil.

- **Code samples:** UserInputService-JumpRequest
- **security:** None
- **capabilities:** Input

### UserInputService.LastInputTypeChanged

Fires whenever the client's [`Enum.UserInputType`](../enums/UserInputType.md) is changed.

This event fires whenever the client's [`Enum.UserInputType`](../enums/UserInputType.md) is changed.

To get the value of the last input type, regardless of whether it has
changed, use the
[`GetLastInputType()`](UserInputService.md) method.

- **security:** None
- **capabilities:** Input

**Parameters**

- `lastInputType` (`UserInputType`) — A [`Enum.UserInputType`](../enums/UserInputType.md) indicating the last input type.

### UserInputService.PointerAction

Fires when the user performs a specific pointer action.

This event fires when the user performs a specific pointer action
(`wheel`, `pan`, `pitch`).

- **security:** None
- **capabilities:** Input

**Parameters**

- `wheel` (`float`) — The mouse scroll wheel delta. Positive values indicate scrolling up and negative values indicate scrolling down.
- `pan` (`Vector2`) — A [`Datatype.Vector2`](../datatypes/Vector2.md) representing the trackpad pan movement delta in pixels. Touch pan is handled separately via [`Class.UserInputService.TouchPan`](UserInputService.md).
- `pinch` (`float`) — The pinch-to-zoom gesture delta from a trackpad. Touch pinch is handled separately via [`Class.UserInputService.TouchPinch`](UserInputService.md).
- `gameProcessedEvent` (`boolean`) — Indicates whether the engine internally observed this input and acted on it.

### UserInputService.TextBoxFocused

Fires when the client focuses on a [`Class.TextBox`](TextBox.md).

This event fires when the client gains focus on a [`Class.TextBox`](TextBox.md),
typically when a user clicks/taps it to begin inputting text. Also fires
if the [`Class.TextBox`](TextBox.md) is focused using [`Class.TextBox:CaptureFocus()`](TextBox.md).
Can be used alongside
[`TextBoxFocusReleased`](UserInputService.md) to
track when a [`Class.TextBox`](TextBox.md) loses focus.

See also [`GetFocusedTextBox()`](UserInputService.md),
[`Class.TextBox.Focused`](TextBox.md), and [`Class.TextBox.FocusLost`](TextBox.md).

- **Code samples:** UserInputService-TextBoxFocused
- **security:** None
- **capabilities:** Input

**Parameters**

- `textboxFocused` (`TextBox`) — The [`Class.TextBox`](TextBox.md) that gained focus.

### UserInputService.TextBoxFocusReleased

Fires when the client loses focus on a [`Class.TextBox`](TextBox.md).

This event fires when the client loses focus on a [`Class.TextBox`](TextBox.md),
typically when a user stops text entry by pressing <kbd>Enter</kbd> or
clicking/touching elsewhere on the screen. Can be used alongside
[`TextBoxFocused`](UserInputService.md) to track when a
[`Class.TextBox`](TextBox.md) gains focus.

See also [`GetFocusedTextBox()`](UserInputService.md),
[`Class.TextBox.Focused`](TextBox.md), and [`Class.TextBox.FocusLost`](TextBox.md).

- **Code samples:** UserInputService-TextBoxFocused
- **security:** None
- **capabilities:** Input

**Parameters**

- `textboxReleased` (`TextBox`) — The [`Class.TextBox`](TextBox.md) that lost focus.

### UserInputService.TouchDrag

Fires when the user drags on the screen of a
[`TouchEnabled`](UserInputService.md) device.

This event fires when the user drags on the screen of a
[`TouchEnabled`](UserInputService.md) device. Use this event
to detect the start of a deliberate directional gesture (for example,
sliding an element left or right to reveal contextual actions) before the
user commits to a direction; for detecting a completed swipe or fling
gesture, use [`TouchSwipe`](UserInputService.md) instead.

###### About gameProcessedEvent

`gameProcessedEvent` is `true` only when a UI element in your experience's
UI or in Roblox's core UI sank the gesture. This requires an
[`Active`](GuiObject.md) element under the gesture and a connected
gesture event on any [`Class.GuiObject`](GuiObject.md) in the same [`Class.ScreenGui`](ScreenGui.md). For
example, that connection can use [`TouchTap`](GuiObject.md) or
[`TouchPan`](GuiObject.md). Connections on
[`Class.UserInputService`](UserInputService.md) do not count.

Without a [`Class.GuiObject`](GuiObject.md) gesture connection, `gameProcessedEvent`
remains `false`, even when the gesture scrolls a [`Class.ScrollingFrame`](ScrollingFrame.md).
[`GuiButtons`](GuiButton.md) are active by default, but [`Class.Frame`](Frame.md) and
[`Class.ScrollingFrame`](ScrollingFrame.md) are not.

Note that this event only fires when the Roblox client window is in focus.
It will not fire when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `dragDirection` (`SwipeDirection`) — The predominant drag direction for the event ([`Up`](../enums/SwipeDirection.md), [`Down`](../enums/SwipeDirection.md), [`Left`](../enums/SwipeDirection.md), or [`Right`](../enums/SwipeDirection.md)).
- `numberOfTouches` (`int`) — Currently only supports one touch for a value of `1`.
- `gameProcessedEvent` (`boolean`) — Indicates whether a UI element in your experience's UI or in Roblox's core UI sank this gesture before the event fired. It can be `false` even when a button is under the gesture. For the conditions, see **About gameProcessedEvent** in the description below.

### UserInputService.TouchEnded

Fires when a user releases their finger from the screen of a
[`TouchEnabled`](UserInputService.md) device.

This event fires when a user releases their finger from the screen of a
[`TouchEnabled`](UserInputService.md) device. Can be paired
with [`TouchStarted`](UserInputService.md) to determine when
a user starts and stops touching the screen.

Note that this event only fires when the Roblox client window is in focus.
It will not fire when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `touch` (`InputObject`) — An [`Class.InputObject`](InputObject.md) instance containing information about the user's input. This is the same object throughout the lifetime of the touch, so comparing [`InputObjects`](InputObject.md) when they are touch objects is valid to determine if it's the same finger.
- `gameProcessedEvent` (`boolean`) — Indicates whether the engine internally observed this input and acted on it. Generally this refers to UI processing, so if a button was touched or clicked from this input, `gameProcessedEvent` will be `true`.

### UserInputService.TouchLongPress

Fires when a user holds at least one finger for a short amount of time on
the screen of a [`TouchEnabled`](UserInputService.md) device.

This event fires when a user holds at least one finger for a short amount
of time on the screen of a
[`TouchEnabled`](UserInputService.md) device.

###### About gameProcessedEvent

`gameProcessedEvent` is `true` only when a UI element in your experience's
UI or in Roblox's core UI sank the gesture. This requires an
[`Active`](GuiObject.md) element under the gesture and a connected
gesture event on any [`Class.GuiObject`](GuiObject.md) in the same [`Class.ScreenGui`](ScreenGui.md). For
example, that connection can use [`TouchTap`](GuiObject.md) or
[`TouchPan`](GuiObject.md). Connections on
[`Class.UserInputService`](UserInputService.md) do not count.

Without a [`Class.GuiObject`](GuiObject.md) gesture connection, `gameProcessedEvent`
remains `false`, even when the gesture scrolls a [`Class.ScrollingFrame`](ScrollingFrame.md).
[`GuiButtons`](GuiButton.md) are active by default, but [`Class.Frame`](Frame.md) and
[`Class.ScrollingFrame`](ScrollingFrame.md) are not.

Note that this event only fires when the Roblox client window is in focus.
It will not fire when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `touchPositions` (`Array`) — An array of [`Datatype.Vector2`](../datatypes/Vector2.md) objects indicating the position of the fingers involved in the gesture.
- `state` (`UserInputState`) — The [`Enum.UserInputState`](../enums/UserInputState.md) of the gesture.
- `gameProcessedEvent` (`boolean`) — Indicates whether a UI element in your experience's UI or in Roblox's core UI sank this gesture before the event fired. It can be `false` even when a button is under the gesture. For the conditions, see **About gameProcessedEvent** in the description below.

### UserInputService.TouchMoved

Fires when a user moves their finger on the screen of a
[`TouchEnabled`](UserInputService.md) device.

This event fires when a user moves their finger on the screen of a
[`TouchEnabled`](UserInputService.md) device, useful for
tracking whether a user is moving their finger on the screen and where
they're moving it. Can be paired with
[`TouchStarted`](UserInputService.md) and
[`TouchEnded`](UserInputService.md) to determine when a user
starts touching the screen, how their finger moves while touching it, and
when the they stop touching the screen.

Note that this event only fires when the Roblox client window is in focus.
It will not fire when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `touch` (`InputObject`) — An [`Class.InputObject`](InputObject.md) instance containing information about the user's input. Note that its [`Position`](InputObject.md) is a [`Datatype.Vector3`](../datatypes/Vector3.md) but only includes **X** and **Y** coordinates (**Z** is always `0`).
- `gameProcessedEvent` (`boolean`) — Indicates whether the engine internally observed this input and acted on it. Generally this refers to UI processing, so if a button was touched or clicked from this input, `gameProcessedEvent` will be `true`.

### UserInputService.TouchPan

Fires when the user drags at least one finger on the screen of a
[`TouchEnabled`](UserInputService.md) device.

This event fires when the user drags at least one finger on the screen of
a [`TouchEnabled`](UserInputService.md) device.

###### About gameProcessedEvent

`gameProcessedEvent` is `true` only when a UI element in your experience's
UI or in Roblox's core UI sank the gesture. This requires an
[`Active`](GuiObject.md) element under the gesture and a connected
gesture event on any [`Class.GuiObject`](GuiObject.md) in the same [`Class.ScreenGui`](ScreenGui.md). For
example, that connection can use [`TouchTap`](GuiObject.md) or
[`TouchPan`](GuiObject.md). Connections on
[`Class.UserInputService`](UserInputService.md) do not count.

Without a [`Class.GuiObject`](GuiObject.md) gesture connection, `gameProcessedEvent`
remains `false`, even when the gesture scrolls a [`Class.ScrollingFrame`](ScrollingFrame.md).
[`GuiButtons`](GuiButton.md) are active by default, but [`Class.Frame`](Frame.md) and
[`Class.ScrollingFrame`](ScrollingFrame.md) are not.

Note that this event only fires when the Roblox client window is in focus.
It will not fire when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `touchPositions` (`Array`) — An array of [`Vector2s`](../datatypes/Vector2.md) indicating the positions of the touches involved in the gesture.
- `totalTranslation` (`Vector2`) — The size of the pan gesture from start to end, in pixels.
- `velocity` (`Vector2`) — The speed of the pan gesture in pixels per second.
- `state` (`UserInputState`) — The [`Enum.UserInputState`](../enums/UserInputState.md) of the gesture.
- `gameProcessedEvent` (`boolean`) — Indicates whether a UI element in your experience's UI or in Roblox's core UI sank this gesture before the event fired. It can be `false` even when a button is under the gesture. For the conditions, see **About gameProcessedEvent** in the description below.

### UserInputService.TouchPinch

Fires when a user performs a pinch gesture on the screen of a
[`TouchEnabled`](UserInputService.md) device.

This event fires when a user performs a pinch gesture on the screen of a
[`TouchEnabled`](UserInputService.md) device.

###### About gameProcessedEvent

`gameProcessedEvent` is `true` only when a UI element in your experience's
UI or in Roblox's core UI sank the gesture. This requires an
[`Active`](GuiObject.md) element under the gesture and a connected
gesture event on any [`Class.GuiObject`](GuiObject.md) in the same [`Class.ScreenGui`](ScreenGui.md). For
example, that connection can use [`TouchTap`](GuiObject.md) or
[`TouchPan`](GuiObject.md). Connections on
[`Class.UserInputService`](UserInputService.md) do not count.

Without a [`Class.GuiObject`](GuiObject.md) gesture connection, `gameProcessedEvent`
remains `false`, even when the gesture scrolls a [`Class.ScrollingFrame`](ScrollingFrame.md).
[`GuiButtons`](GuiButton.md) are active by default, but [`Class.Frame`](Frame.md) and
[`Class.ScrollingFrame`](ScrollingFrame.md) are not.

Note that this event only fires when the Roblox client window is in focus.
It will not fire when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `touchPositions` (`Array`) — An array of [`Vector2s`](../datatypes/Vector2.md) indicating the screen position, in pixels, of the fingers involved in the pinch gesture.
- `scale` (`float`) — The magnitude of the pinch from start to finish (in pixels) divided by the starting pinch positions.
- `velocity` (`float`) — The speed of the pinch gesture in pixels per second.
- `state` (`UserInputState`) — The [`Enum.UserInputState`](../enums/UserInputState.md) of the gesture.
- `gameProcessedEvent` (`boolean`) — Indicates whether a UI element in your experience's UI or in Roblox's core UI sank this gesture before the event fired. It can be `false` even when a button is under the gesture. For the conditions, see **About gameProcessedEvent** in the description below.

### UserInputService.TouchRotate

Fires when a user rotates two fingers on the screen of a
[`TouchEnabled`](UserInputService.md) device.

This event fires when a user rotates two fingers on the screen of a
[`TouchEnabled`](UserInputService.md) device.

###### About gameProcessedEvent

`gameProcessedEvent` is `true` only when a UI element in your experience's
UI or in Roblox's core UI sank the gesture. This requires an
[`Active`](GuiObject.md) element under the gesture and a connected
gesture event on any [`Class.GuiObject`](GuiObject.md) in the same [`Class.ScreenGui`](ScreenGui.md). For
example, that connection can use [`TouchTap`](GuiObject.md) or
[`TouchPan`](GuiObject.md). Connections on
[`Class.UserInputService`](UserInputService.md) do not count.

Without a [`Class.GuiObject`](GuiObject.md) gesture connection, `gameProcessedEvent`
remains `false`, even when the gesture scrolls a [`Class.ScrollingFrame`](ScrollingFrame.md).
[`GuiButtons`](GuiButton.md) are active by default, but [`Class.Frame`](Frame.md) and
[`Class.ScrollingFrame`](ScrollingFrame.md) are not.

Note that this event only fires when the Roblox client window is in focus.
It will not fire when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `touchPositions` (`Array`) — An array of [`Vector2s`](../datatypes/Vector2.md) indicating the positions of the fingers involved in the gesture.
- `rotation` (`float`) — The number of degree the gesture has rotated since the start of the gesture.
- `velocity` (`float`) — The change in rotation (in degrees) divided by the duration of the change (in seconds).
- `state` (`UserInputState`) — The [`Enum.UserInputState`](../enums/UserInputState.md) of the gesture.
- `gameProcessedEvent` (`boolean`) — Indicates whether a UI element in your experience's UI or in Roblox's core UI sank this gesture before the event fired. It can be `false` even when a button is under the gesture. For the conditions, see **About gameProcessedEvent** in the description below.

### UserInputService.TouchStarted

Fires when a user places their finger on the screen of a
[`TouchEnabled`](UserInputService.md) device.

This event fires when a user places their finger on the screen of a
[`TouchEnabled`](UserInputService.md) device. Can be paired
with [`TouchEnded`](UserInputService.md) to determine when a
user starts and stops touching the screen.

Note that this event only fires when the Roblox client window is in focus.
It will not fire when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `touch` (`InputObject`) — An [`Class.InputObject`](InputObject.md) instance, which contains information about the user's input. This is the same object throughout the lifetime of the touch, so comparing [`InputObjects`](InputObject.md) when they are touch objects is valid to determine if it's the same finger.
- `gameProcessedEvent` (`boolean`) — Indicates whether the engine internally observed this input and acted on it. Generally this refers to UI processing, so if a button was touched or clicked from this input, `gameProcessedEvent` will be `true`.

### UserInputService.TouchSwipe

Fires on a [`TouchEnabled`](UserInputService.md) device when
a user places their finger(s) down on the screen, pans across the screen,
and lifts their finger(s) off with a certain speed of movement.

This event fires on a [`TouchEnabled`](UserInputService.md)
device when a user places their finger(s) down on the screen, pans across
the screen, and lifts their finger(s) off with a certain speed of
movement.

For more precise tracking of touch input movement, use
[`TouchMoved`](UserInputService.md).

###### About gameProcessedEvent

`gameProcessedEvent` is `true` only when a UI element in your experience's
UI or in Roblox's core UI sank the gesture. This requires an
[`Active`](GuiObject.md) element under the gesture and a connected
gesture event on any [`Class.GuiObject`](GuiObject.md) in the same [`Class.ScreenGui`](ScreenGui.md). For
example, that connection can use [`TouchTap`](GuiObject.md) or
[`TouchPan`](GuiObject.md). Connections on
[`Class.UserInputService`](UserInputService.md) do not count.

Without a [`Class.GuiObject`](GuiObject.md) gesture connection, `gameProcessedEvent`
remains `false`, even when the gesture scrolls a [`Class.ScrollingFrame`](ScrollingFrame.md).
[`GuiButtons`](GuiButton.md) are active by default, but [`Class.Frame`](Frame.md) and
[`Class.ScrollingFrame`](ScrollingFrame.md) are not.

Note that this event only fires when the Roblox client window is in focus.
It will not fire when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `swipeDirection` (`SwipeDirection`) — An [`Enum.SwipeDirection`](../enums/SwipeDirection.md) indicating the direction the user swiped.
- `numberOfTouches` (`int`) — Number of touches involved in the swipe gesture.
- `gameProcessedEvent` (`boolean`) — Indicates whether a UI element in your experience's UI or in Roblox's core UI sank this gesture before the event fired. It can be `false` even when a button is under the gesture. For the conditions, see **About gameProcessedEvent** in the description below.

### UserInputService.TouchTap

Fires when a user taps their finger on the screen of a
[`TouchEnabled`](UserInputService.md) device.

This event fires when a user taps their finger on the screen of a
[`TouchEnabled`](UserInputService.md) device, regardless of
whether the user taps in the 3D world or on a [`Class.GuiObject`](GuiObject.md) element.
If you're looking for an event that only fires when the user taps in the
3D world, use [`TouchTapInWorld`](UserInputService.md).

Note that this event only fires when the Roblox client window is in focus.
It will not fire when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `touchPositions` (`Array`) — An array of [`Datatype.Vector2`](../datatypes/Vector2.md) objects indicating the position of the fingers involved in the tap gesture.
- `gameProcessedEvent` (`boolean`) — Indicates whether the engine internally observed this input and acted on it. Generally this refers to UI processing, so if a button was touched or clicked from this input, `gameProcessedEvent` will be `true`.

### UserInputService.TouchTapInWorld

Fires when a user taps their finger on the screen of a
[`TouchEnabled`](UserInputService.md) device and the tap
location is in the 3D world.

This event fires when a user taps their finger on the screen of a
[`TouchEnabled`](UserInputService.md) device and the tap
location is in the 3D world rather than on a [`Class.GuiObject`](GuiObject.md) element.

Note that this event only fires when the Roblox client window is in focus.
It will not fire when the window is minimized.

- **security:** None
- **capabilities:** Input

**Parameters**

- `position` (`Vector2`) — A [`Datatype.Vector2`](../datatypes/Vector2.md) indicating the position of the tap.
- `processedByUI` (`boolean`) — Whether the user tapped a UI element.

### UserInputService.UserCFrameChanged

Fires when the [`Datatype.CFrame`](../datatypes/CFrame.md) of a specified Virtual Reality device
changes.

The UserCFrameChanged event fires when the [`Datatype.CFrame`](../datatypes/CFrame.md) of a VR
device changes.

This event can be used to track the movement of a connected VR device.

Using the event, you can implement features such as moving the user's
in-game character limbs as the user moves their VR device. This can be
done by changing the CFrame of the user's in-game limbs to match the
CFrame changes of the VR device using the [`Enum.UserCFrame`](../enums/UserCFrame.md) enum and
_CFrame_ value arguments passed by the event.

To retrieve the [`Datatype.CFrame`](../datatypes/CFrame.md) of a connected VR device, use
[`Class.UserInputService:GetUserCFrame()`](UserInputService.md).

As the event fires locally, it can only be used in a [`Class.LocalScript`](LocalScript.md).

See also:

- [`Class.VRService`](VRService.md), used to implement support, including an identical
  event [`Class.VRService.UserHeadCFrameChanged`](VRService.md)
- [`Class.Camera.HeadLocked`](Camera.md), when this property is `true` the
  [`Class.Camera`](Camera.md) will automatically track the head motion of a player
  using a VR device
- [`Class.Camera:GetRenderCFrame()`](Camera.md), a method which retrieves the
  [`Datatype.CFrame`](../datatypes/CFrame.md) the [`Class.Camera`](Camera.md) is being orientated at, including
  the impact of VR devices

- **Tags:** Deprecated
- **Deprecated:** Use [`Class.VRService.UserCFrameChanged`](VRService.md) instead.
- **Code samples:** UserInputService-UserCFrameChanged
- **security:** None
- **capabilities:** Input

**Parameters**

- `type` (`UserCFrame`) — A [`Enum.UserCFrame`](../enums/UserCFrame.md) value indicating which body part moved.
- `value` (`CFrame`) — A [`Datatype.CFrame`](../datatypes/CFrame.md) value indicating the updated CFrame of the body part that moved.

### UserInputService.WindowFocused

Fires when the window of the Roblox client gains focus on the user's
screen.

This event fires when the window of the Roblox client gains focus,
typically when it is maximized or actively opened by the user. Can be used
alongside [`WindowFocusReleased`](UserInputService.md)
to track when the client loses focus on a user's screen.

- **security:** None
- **capabilities:** Input

### UserInputService.WindowFocusReleased

Fires when the window of the Roblox client loses focus on the user's
screen.

This event fires when the window of the Roblox client loses focus,
typically when it is minimized by the user. Can be used alongside
[`WindowFocused`](UserInputService.md) to track when the
client gains focus on a user's screen.

- **Code samples:** UserInputService-Window-Focus-Client, UserInputService-Window-Focus-Server
- **security:** None
- **capabilities:** Input
