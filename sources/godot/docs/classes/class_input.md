---
title: "Input"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_input.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_input.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_input.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c3a771a104d69b080e6232779b77ed67805691838466d574ced201230c26919d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Input

**Inherits:** [Object](class_object.md)

A singleton for handling inputs.

## Description

The **Input** singleton handles key presses, mouse buttons and movement, gamepads, and input actions. Actions and their events can be set in the **Input Map** tab in **Project > Project Settings**, or with the [InputMap](class_inputmap.md) class.

**Note:** **Input**'s methods reflect the global input state and are not affected by [Control.accept_event()](class_control.md) or [Viewport.set_input_as_handled()](class_viewport.md), as those methods only deal with the way input is propagated in the [SceneTree](class_scenetree.md).

## Tutorials

- [Inputs documentation index](../tutorials/inputs/index.md)

- [2D Dodge The Creeps Demo](https://store.godotengine.org/asset/godot-foundation/dodge-the-creeps-demo/)

- [Voxel Game Demo](https://store.godotengine.org/asset/godot-foundation/voxel-game-demo/)

## Properties

| [bool](class_bool.md) | [emulate_mouse_from_touch](class_input.md) |
| --- | --- |
| [bool](class_bool.md) | [emulate_touch_from_mouse](class_input.md) |
| [bool](class_bool.md) | [ignore_joypad_on_unfocused_application](class_input.md) |
| [MouseMode](class_input.md) | [mouse_mode](class_input.md) |
| [bool](class_bool.md) | [use_accumulated_input](class_input.md) |

## Methods

| \|void\| | [action_press](class_input.md)(action\: [StringName](class_stringname.md), strength\: [float](class_float.md) = 1.0) |
| --- | --- |
| \|void\| | [action_release](class_input.md)(action\: [StringName](class_stringname.md)) |
| \|void\| | [add_joy_mapping](class_input.md)(mapping\: [String](class_string.md), update_existing\: [bool](class_bool.md) = false) |
| \|void\| | [clear_joy_motion_sensors_calibration](class_input.md)(device\: [int](class_int.md)) |
| \|void\| | [flush_buffered_events](class_input.md)() |
| [Vector3](class_vector3.md) | [get_accelerometer](class_input.md)() \|const\| |
| [float](class_float.md) | [get_action_raw_strength](class_input.md)(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) \|const\| |
| [float](class_float.md) | [get_action_strength](class_input.md)(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) \|const\| |
| [float](class_float.md) | [get_axis](class_input.md)(negative_action\: [StringName](class_stringname.md), positive_action\: [StringName](class_stringname.md)) \|const\| |
| [Array](class_array.md)\[[int](class_int.md)\] | [get_connected_joypads](class_input.md)() |
| [CursorShape](class_input.md) | [get_current_cursor_shape](class_input.md)() \|const\| |
| [Quaternion](class_quaternion.md) | [get_device_orientation](class_input.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_gravity](class_input.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_gyroscope](class_input.md)() \|const\| |
| [Vector3](class_vector3.md) | [get_joy_accelerometer](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_joy_axis](class_input.md)(device\: [int](class_int.md), axis\: [JoyAxis](class_@globalscope.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_joy_gravity](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_joy_guid](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_joy_gyroscope](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [Dictionary](class_dictionary.md) | [get_joy_info](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [Dictionary](class_dictionary.md) | [get_joy_motion_sensors_calibration](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [float](class_float.md) | [get_joy_motion_sensors_rate](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_joy_name](class_input.md)(device\: [int](class_int.md)) |
| [int](class_int.md) | [get_joy_num_touchpads](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_joy_touchpad_finger_position](class_input.md)(device\: [int](class_int.md), finger\: [int](class_int.md), touchpad\: [int](class_int.md) = 0) \|const\| |
| [float](class_float.md) | [get_joy_touchpad_finger_pressure](class_input.md)(device\: [int](class_int.md), finger\: [int](class_int.md), touchpad\: [int](class_int.md) = 0) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_joy_touchpad_fingers](class_input.md)(device\: [int](class_int.md), touchpad\: [int](class_int.md) = 0) \|const\| |
| [float](class_float.md) | [get_joy_vibration_duration](class_input.md)(device\: [int](class_int.md)) |
| [float](class_float.md) | [get_joy_vibration_remaining_duration](class_input.md)(device\: [int](class_int.md)) |
| [Vector2](class_vector2.md) | [get_joy_vibration_strength](class_input.md)(device\: [int](class_int.md)) |
| [Vector2](class_vector2.md) | [get_last_mouse_screen_velocity](class_input.md)() |
| [Vector2](class_vector2.md) | [get_last_mouse_velocity](class_input.md)() |
| [Vector3](class_vector3.md) | [get_magnetometer](class_input.md)() \|const\| |
| \|bitfield\|\[[MouseButtonMask](class_@globalscope.md)\] | [get_mouse_button_mask](class_input.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_vector](class_input.md)(negative_x\: [StringName](class_stringname.md), positive_x\: [StringName](class_stringname.md), negative_y\: [StringName](class_stringname.md), positive_y\: [StringName](class_stringname.md), deadzone\: [float](class_float.md) = -1.0) \|const\| |
| [bool](class_bool.md) | [has_joy_light](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_joy_motion_sensors](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_joy_vibration](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_action_just_pressed](class_input.md)(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_action_just_pressed_by_event](class_input.md)(action\: [StringName](class_stringname.md), event\: [InputEvent](class_inputevent.md), exact_match\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_action_just_released](class_input.md)(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_action_just_released_by_event](class_input.md)(action\: [StringName](class_stringname.md), event\: [InputEvent](class_inputevent.md), exact_match\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_action_pressed](class_input.md)(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) \|const\| |
| [bool](class_bool.md) | [is_anything_pressed](class_input.md)() \|const\| |
| [bool](class_bool.md) | [is_joy_button_pressed](class_input.md)(device\: [int](class_int.md), button\: [JoyButton](class_@globalscope.md)) \|const\| |
| [bool](class_bool.md) | [is_joy_known](class_input.md)(device\: [int](class_int.md)) |
| [bool](class_bool.md) | [is_joy_motion_sensors_auto_calibration_enabled](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_joy_motion_sensors_calibrated](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_joy_motion_sensors_calibrating](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_joy_motion_sensors_enabled](class_input.md)(device\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_joy_vibrating](class_input.md)(device\: [int](class_int.md)) |
| [bool](class_bool.md) | [is_key_label_pressed](class_input.md)(keycode\: [Key](class_@globalscope.md)) \|const\| |
| [bool](class_bool.md) | [is_key_pressed](class_input.md)(keycode\: [Key](class_@globalscope.md)) \|const\| |
| [bool](class_bool.md) | [is_mouse_button_pressed](class_input.md)(button\: [MouseButton](class_@globalscope.md)) \|const\| |
| [bool](class_bool.md) | [is_physical_key_pressed](class_input.md)(keycode\: [Key](class_@globalscope.md)) \|const\| |
| \|void\| | [parse_input_event](class_input.md)(event\: [InputEvent](class_inputevent.md)) |
| \|void\| | [remove_joy_mapping](class_input.md)(guid\: [String](class_string.md)) |
| \|void\| | [set_accelerometer](class_input.md)(value\: [Vector3](class_vector3.md)) |
| \|void\| | [set_custom_mouse_cursor](class_input.md)(image\: [Resource](class_resource.md), shape\: [CursorShape](class_input.md) = 0, hotspot\: [Vector2](class_vector2.md) = Vector2(0, 0)) |
| \|void\| | [set_default_cursor_shape](class_input.md)(shape\: [CursorShape](class_input.md) = 0) |
| \|void\| | [set_device_orientation](class_input.md)(value\: [Quaternion](class_quaternion.md)) |
| \|void\| | [set_gravity](class_input.md)(value\: [Vector3](class_vector3.md)) |
| \|void\| | [set_gyroscope](class_input.md)(value\: [Vector3](class_vector3.md)) |
| \|void\| | [set_joy_light](class_input.md)(device\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [set_joy_motion_sensors_auto_calibration_enabled](class_input.md)(device\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_joy_motion_sensors_calibration](class_input.md)(device\: [int](class_int.md), calibration_info\: [Dictionary](class_dictionary.md)) |
| \|void\| | [set_joy_motion_sensors_enabled](class_input.md)(device\: [int](class_int.md), enable\: [bool](class_bool.md)) |
| \|void\| | [set_magnetometer](class_input.md)(value\: [Vector3](class_vector3.md)) |
| [bool](class_bool.md) | [should_ignore_device](class_input.md)(vendor_id\: [int](class_int.md), product_id\: [int](class_int.md)) \|const\| |
| \|void\| | [start_joy_motion_sensors_calibration](class_input.md)(device\: [int](class_int.md)) |
| \|void\| | [start_joy_vibration](class_input.md)(device\: [int](class_int.md), weak_magnitude\: [float](class_float.md), strong_magnitude\: [float](class_float.md), duration\: [float](class_float.md) = 0) |
| \|void\| | [stop_joy_motion_sensors_calibration](class_input.md)(device\: [int](class_int.md)) |
| \|void\| | [stop_joy_vibration](class_input.md)(device\: [int](class_int.md)) |
| \|void\| | [vibrate_handheld](class_input.md)(duration_ms\: [int](class_int.md) = 500, amplitude\: [float](class_float.md) = -1.0) |
| \|void\| | [warp_mouse](class_input.md)(position\: [Vector2](class_vector2.md)) |

----

## Signals

**joy_connection_changed**(device\: [int](class_int.md), connected\: [bool](class_bool.md)) [🔗](class_input.md)

Emitted when a joypad device has been connected or disconnected.

----

## Enumerations

enum **MouseMode**: [🔗](class_input.md)

[MouseMode](class_input.md) **MOUSE_MODE_VISIBLE** = `0`

Makes the mouse cursor visible if it is hidden.

[MouseMode](class_input.md) **MOUSE_MODE_HIDDEN** = `1`

Makes the mouse cursor hidden if it is visible.

[MouseMode](class_input.md) **MOUSE_MODE_CAPTURED** = `2`

Captures the mouse. The mouse will be hidden and its position locked at the center of the window manager's window.

**Note:** If you want to process the mouse's movement in this mode, you need to use [InputEventMouseMotion.relative](class_inputeventmousemotion.md) or [InputEventMouseMotion.screen_relative](class_inputeventmousemotion.md).

**Note:** Even when captured, the mouse cursor is still able to press buttons if they overlap with the center of the window.

[MouseMode](class_input.md) **MOUSE_MODE_CONFINED** = `3`

Confines the mouse cursor to the game window, and make it visible.

[MouseMode](class_input.md) **MOUSE_MODE_CONFINED_HIDDEN** = `4`

Confines the mouse cursor to the game window, and make it hidden.

[MouseMode](class_input.md) **MOUSE_MODE_MAX** = `5`

Max value of the [MouseMode](class_input.md).

----

enum **CursorShape**: [🔗](class_input.md)

[CursorShape](class_input.md) **CURSOR_ARROW** = `0`

Arrow cursor. Standard, default pointing cursor.

[CursorShape](class_input.md) **CURSOR_IBEAM** = `1`

I-beam cursor. Usually used to show where the text cursor will appear when the mouse is clicked.

[CursorShape](class_input.md) **CURSOR_POINTING_HAND** = `2`

Pointing hand cursor. Usually used to indicate the pointer is over a link or other interactable item.

[CursorShape](class_input.md) **CURSOR_CROSS** = `3`

Cross cursor. Typically appears over regions in which a drawing operation can be performed or for selections.

[CursorShape](class_input.md) **CURSOR_WAIT** = `4`

Wait cursor. Indicates that the application is busy performing an operation, and that it cannot be used during the operation (e.g. something is blocking its main thread).

[CursorShape](class_input.md) **CURSOR_BUSY** = `5`

Busy cursor. Indicates that the application is busy performing an operation, and that it is still usable during the operation.

[CursorShape](class_input.md) **CURSOR_DRAG** = `6`

Drag cursor. Usually displayed when dragging something.

**Note:** Windows lacks a dragging cursor, so [CURSOR_DRAG](class_input.md) is the same as [CURSOR_MOVE](class_input.md) for this platform.

[CursorShape](class_input.md) **CURSOR_CAN_DROP** = `7`

Can drop cursor. Usually displayed when dragging something to indicate that it can be dropped at the current position.

[CursorShape](class_input.md) **CURSOR_FORBIDDEN** = `8`

Forbidden cursor. Indicates that the current action is forbidden (for example, when dragging something) or that the control at a position is disabled.

[CursorShape](class_input.md) **CURSOR_VSIZE** = `9`

Vertical resize mouse cursor. A double-headed vertical arrow. It tells the user they can resize the window or the panel vertically.

[CursorShape](class_input.md) **CURSOR_HSIZE** = `10`

Horizontal resize mouse cursor. A double-headed horizontal arrow. It tells the user they can resize the window or the panel horizontally.

[CursorShape](class_input.md) **CURSOR_BDIAGSIZE** = `11`

Window resize mouse cursor. The cursor is a double-headed arrow that goes from the bottom left to the top right. It tells the user they can resize the window or the panel both horizontally and vertically.

[CursorShape](class_input.md) **CURSOR_FDIAGSIZE** = `12`

Window resize mouse cursor. The cursor is a double-headed arrow that goes from the top left to the bottom right, the opposite of [CURSOR_BDIAGSIZE](class_input.md). It tells the user they can resize the window or the panel both horizontally and vertically.

[CursorShape](class_input.md) **CURSOR_MOVE** = `13`

Move cursor. Indicates that something can be moved.

[CursorShape](class_input.md) **CURSOR_VSPLIT** = `14`

Vertical split mouse cursor. On Windows, it's the same as [CURSOR_VSIZE](class_input.md).

[CursorShape](class_input.md) **CURSOR_HSPLIT** = `15`

Horizontal split mouse cursor. On Windows, it's the same as [CURSOR_HSIZE](class_input.md).

[CursorShape](class_input.md) **CURSOR_HELP** = `16`

Help cursor. Usually a question mark.

----

## Property Descriptions

[bool](class_bool.md) **emulate_mouse_from_touch** [🔗](class_input.md)

- |void| **set_emulate_mouse_from_touch**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_emulating_mouse_from_touch**()

If `true`, sends mouse input events when tapping or swiping on the touchscreen. See also [ProjectSettings.input_devices/pointing/emulate_mouse_from_touch](class_projectsettings.md).

----

[bool](class_bool.md) **emulate_touch_from_mouse** [🔗](class_input.md)

- |void| **set_emulate_touch_from_mouse**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_emulating_touch_from_mouse**()

If `true`, sends touch input events when clicking or dragging the mouse. See also [ProjectSettings.input_devices/pointing/emulate_touch_from_mouse](class_projectsettings.md).

----

[bool](class_bool.md) **ignore_joypad_on_unfocused_application** [🔗](class_input.md)

- |void| **set_ignore_joypad_on_unfocused_application**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_ignoring_joypad_on_unfocused_application**()

If `true`, joypad input (including motion sensors) and LED light changes will be ignored and joypad vibration will be stopped when the application is not focused.

----

[MouseMode](class_input.md) **mouse_mode** [🔗](class_input.md)

- |void| **set_mouse_mode**(value\: [MouseMode](class_input.md))
- [MouseMode](class_input.md) **get_mouse_mode**()

Controls the mouse mode.

----

[bool](class_bool.md) **use_accumulated_input** [🔗](class_input.md)

- |void| **set_use_accumulated_input**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_accumulated_input**()

If `true`, similar input events sent by the operating system are accumulated. When input accumulation is enabled, all input events generated during a frame will be merged and emitted when the frame is done rendering. Therefore, this limits the number of input method calls per second to the rendering FPS.

Input accumulation can be disabled to get slightly more precise/reactive input at the cost of increased CPU usage. In applications where drawing freehand lines is required, input accumulation should generally be disabled while the user is drawing the line to get results that closely follow the actual input.

**Note:** Input accumulation is *enabled* by default.

----

## Method Descriptions

|void| **action_press**(action\: [StringName](class_stringname.md), strength\: [float](class_float.md) = 1.0) [🔗](class_input.md)

Simulates pressing the specified input action.

The `strength` can be used for non-boolean actions, it's ranged between `0.0` and `1.0` representing the intensity of the given action.

**Note:** This method will not cause any [Node._input()](class_node.md) calls. It is intended to be used with [is_action_pressed()](class_input.md) and [is_action_just_pressed()](class_input.md). If you want to simulate `_input`, use [parse_input_event()](class_input.md) instead.

----

|void| **action_release**(action\: [StringName](class_stringname.md)) [🔗](class_input.md)

Releases the specified input action, if the action is currently pressed.

----

|void| **add_joy_mapping**(mapping\: [String](class_string.md), update_existing\: [bool](class_bool.md) = false) [🔗](class_input.md)

Adds a new joypad mapping entry (in SDL format) to the mapping database, and optionally updates the already connected devices.

**Note:** See [SDL documentation](https://wiki.libsdl.org/SDL3/SDL_AddGamepadMapping#remarks) for more information about the SDL controller mapping format.

----

|void| **clear_joy_motion_sensors_calibration**(device\: [int](class_int.md)) [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Clears the calibration information for the specified joypad's motion sensors, if it has any and if they were calibrated.

See [start_joy_motion_sensors_calibration()](class_input.md) for an example on how to use joypad motion sensors and calibration in your games.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

|void| **flush_buffered_events**() [🔗](class_input.md)

Sends all buffered input events to the game loop. These events may have been buffered as a result of accumulated input ([use_accumulated_input](class_input.md)) or agile input flushing ([ProjectSettings.input_devices/buffering/agile_event_flushing](class_projectsettings.md)).

The engine will already do this itself at key execution points (at least once per frame). However, this can be useful in advanced cases where you want precise control over the timing of event handling.

----

[Vector3](class_vector3.md) **get_accelerometer**() |const| [🔗](class_input.md)

Returns the acceleration in m/s² of the device's accelerometer sensor, if the device has one. Otherwise, the method returns [Vector3.ZERO](class_vector3.md).

Note this method returns an empty [Vector3](class_vector3.md) when running from the editor even when your device has an accelerometer. You must export your project to a supported device to read values from the accelerometer.

**Note:** This method only works on Android and iOS. On other platforms, it always returns [Vector3.ZERO](class_vector3.md).

**Note:** For Android, [ProjectSettings.input_devices/sensors/enable_accelerometer](class_projectsettings.md) must be enabled.

----

[float](class_float.md) **get_action_raw_strength**(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) |const| [🔗](class_input.md)

Returns a value between `0.0` and `1.0` representing the raw intensity of the given action, ignoring the action's deadzone. In most cases, you should use [get_action_strength()](class_input.md) instead.

If `exact_match` is `false`, it ignores additional input modifiers for [InputEventKey](class_inputeventkey.md) and [InputEventMouseButton](class_inputeventmousebutton.md) events, and the direction for [InputEventJoypadMotion](class_inputeventjoypadmotion.md) events.

----

[float](class_float.md) **get_action_strength**(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) |const| [🔗](class_input.md)

Returns a value between `0.0` and `1.0` representing the intensity of the given action. In a joypad, for example, the further away the axis (analog sticks or L2, R2 triggers) is from the dead zone, the closer the value will be to `1.0`. If the action is mapped to a control that has no axis such as the keyboard, the value returned will be `0.0` or `1.0`.

If `exact_match` is `false`, it ignores additional input modifiers for [InputEventKey](class_inputeventkey.md) and [InputEventMouseButton](class_inputeventmousebutton.md) events, and the direction for [InputEventJoypadMotion](class_inputeventjoypadmotion.md) events.

----

[float](class_float.md) **get_axis**(negative_action\: [StringName](class_stringname.md), positive_action\: [StringName](class_stringname.md)) |const| [🔗](class_input.md)

Returns axis input value by specifying two actions, one negative and one positive.

This is a shorthand for writing `Input.get_action_strength("positive_action") - Input.get_action_strength("negative_action")`.

----

[Array](class_array.md)\[[int](class_int.md)\] **get_connected_joypads**() [🔗](class_input.md)

Returns an [Array](class_array.md) containing the device IDs of all currently connected joypads.

**Note:** The order of connected joypads can not be guaranteed to be the same after a project and/or the editor is restarted, because Godot doesn't save the order of joypad connections. Joypads are registered in the order they are discovered by Godot.

----

[CursorShape](class_input.md) **get_current_cursor_shape**() |const| [🔗](class_input.md)

Returns the currently assigned cursor shape.

----

[Quaternion](class_quaternion.md) **get_device_orientation**() |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the device's orientation as a [Quaternion](class_quaternion.md), using hardware-level sensor fusion for stable, drift-free results. If the device does not support orientation sensing, the method returns [Quaternion.IDENTITY](class_quaternion.md).

The returned quaternion represents the rotation from the device coordinate frame to the world coordinate frame. In portrait mode, the device's coordinate system is: X right, Y up, Z towards viewer.

**Note:** This method only works on Android and iOS. On other platforms, it always returns [Quaternion.IDENTITY](class_quaternion.md).

**Note:** For Android, [ProjectSettings.input_devices/sensors/enable_device_orientation](class_projectsettings.md) must be enabled.

```
var orientation := Input.get_device_orientation()
var euler := orientation.get_euler()
var roll := euler.z  # Device roll angle in radians.
```

----

[Vector3](class_vector3.md) **get_gravity**() |const| [🔗](class_input.md)

Returns the gravity in m/s² of the device's accelerometer sensor, if the device has one. Otherwise, the method returns [Vector3.ZERO](class_vector3.md).

**Note:** This method only works on Android and iOS. On other platforms, it always returns [Vector3.ZERO](class_vector3.md).

**Note:** For Android, [ProjectSettings.input_devices/sensors/enable_gravity](class_projectsettings.md) must be enabled.

----

[Vector3](class_vector3.md) **get_gyroscope**() |const| [🔗](class_input.md)

Returns the rotation rate in rad/s around a device's X, Y, and Z axes of the gyroscope sensor, if the device has one. Otherwise, the method returns [Vector3.ZERO](class_vector3.md).

**Note:** This method only works on Android and iOS. On other platforms, it always returns [Vector3.ZERO](class_vector3.md).

**Note:** For Android, [ProjectSettings.input_devices/sensors/enable_gyroscope](class_projectsettings.md) must be enabled.

----

[Vector3](class_vector3.md) **get_joy_accelerometer**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the acceleration, including the force of gravity, in m/s² of the joypad's accelerometer sensor, if the joypad has one and it's currently enabled. Otherwise, the method returns [Vector3.ZERO](class_vector3.md). See also [get_joy_gravity()](class_input.md) and [set_joy_motion_sensors_enabled()](class_input.md).

For a joypad held in front of you, the returned axes are defined as follows:

+X ... -X: left ... right;

+Y ... -Y: bottom ... top;

+Z ... -Z: farther ... closer.

The gravity part value is measured as a vector with length of `9.8` away from the center of the Earth, which is a negative Y value.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[float](class_float.md) **get_joy_axis**(device\: [int](class_int.md), axis\: [JoyAxis](class_@globalscope.md)) |const| [🔗](class_input.md)

Returns the current value of the joypad axis at index `axis`.

----

[Vector3](class_vector3.md) **get_joy_gravity**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the gravity in m/s² of the joypad's accelerometer sensor, if the joypad has one and it's currently enabled. Otherwise, the method returns [Vector3.ZERO](class_vector3.md). See also [get_joy_accelerometer()](class_input.md) and [set_joy_motion_sensors_enabled()](class_input.md).

For a joypad held in front of you, the returned axes are defined as follows:

+X ... -X: left ... right;

+Y ... -Y: bottom ... top;

+Z ... -Z: farther ... closer.

The gravity part value is measured as a vector with length of `9.8` away from the center of the Earth, which is a negative Y value.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[String](class_string.md) **get_joy_guid**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

Returns an SDL-compatible device GUID on platforms that use gamepad remapping, e.g. `030000004c050000c405000000010000`. Returns an empty string if it cannot be found. Godot uses SDL's internal mappings, supplemented by community-contributed mappings, to determine gamepad names and mappings based on this GUID.

----

[Vector3](class_vector3.md) **get_joy_gyroscope**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the rotation rate in rad/s around a joypad's X, Y, and Z axes of the gyroscope sensor, if the joypad has one and it's currently enabled. Otherwise, the method returns [Vector3.ZERO](class_vector3.md). See also [set_joy_motion_sensors_enabled()](class_input.md).

The rotation is positive in the counter-clockwise direction.

For a joypad held in front of you, the returned axes are defined as follows:

X: Angular speed around the X axis (pitch);

Y: Angular speed around the Y axis (yaw);

Z: Angular speed around the Z axis (roll).

See [start_joy_motion_sensors_calibration()](class_input.md) for an example on how to use joypad gyroscope and gyroscope calibration in your games.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[Dictionary](class_dictionary.md) **get_joy_info**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

Returns a dictionary with extra platform-specific information about the device, e.g. the raw gamepad name from the OS or the Steam Input index.

On Windows, Linux, macOS, and iOS, the dictionary contains the following fields:

`raw_name`: The name of the controller as it came from the OS, before getting renamed by the controller database.

`vendor_id`: The USB vendor ID of the device.

`product_id`: The USB product ID of the device.

`serial_number`: The serial number of the device. This key won't be present if the serial number is unavailable.

The dictionary can also include the following fields under selected platforms:

`steam_input_index`: The Steam Input gamepad index (Windows, Linux, and macOS only). If the device is not a Steam Input device this key won't be present.

`xinput_index`: The index of the controller in the XInput system (Windows only). This key won't be present for devices not handled by XInput.

**Note:** The returned dictionary is always empty on Android and Web.

----

[Dictionary](class_dictionary.md) **get_joy_motion_sensors_calibration**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the calibration information about the specified joypad's motion sensors in the form of a [Dictionary](class_dictionary.md), if it has any and if they have been calibrated, otherwise returns an empty [Dictionary](class_dictionary.md).

The dictionary contains the following fields:

`gyroscope_offset`: average offset in gyroscope values from [Vector2.ZERO](class_vector2.md) in rad/s.

See [start_joy_motion_sensors_calibration()](class_input.md) for an example on how to use joypad motion sensors and calibration in your games.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[float](class_float.md) **get_joy_motion_sensors_rate**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the joypad's motion sensor rate in Hz, if the joypad has motion sensors and they're currently enabled. See also [set_joy_motion_sensors_enabled()](class_input.md).

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[String](class_string.md) **get_joy_name**(device\: [int](class_int.md)) [🔗](class_input.md)

Returns the name of the joypad at the specified device index, e.g. `PS4 Controller`. Godot uses the [SDL game controller database](https://github.com/gabomdq/SDL_GameControllerDB) to determine gamepad names.

----

[int](class_int.md) **get_joy_num_touchpads**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the number of touchpads on the specified joypad, if it has any. Otherwise, the method returns `0`.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[Vector2](class_vector2.md) **get_joy_touchpad_finger_position**(device\: [int](class_int.md), finger\: [int](class_int.md), touchpad\: [int](class_int.md) = 0) |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the position of the specified finger on the specified touchpad on the joypad. The X and Y values, if the specified finger is touching the specified touchpad, are in the range from `0.0` to `1.0`, with `(0.0, 0.0)` representing the top-left corner of the touchpad and `(1.0, 1.0)` representing the bottom-right corner.

If the joypad doesn't have the specified touchpad or the specified finger is not currently touching the touchpad, this method returns `Vector2(-1.0, -1.0)`.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[float](class_float.md) **get_joy_touchpad_finger_pressure**(device\: [int](class_int.md), finger\: [int](class_int.md), touchpad\: [int](class_int.md) = 0) |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the pressure of the specified finger on the specified touchpad on the joypad. The return value, if the specified finger is touching the specified touchpad, is in the range from `0.0` to `1.0`.

If the joypad doesn't have the specified touchpad or the specified finger is not currently touching the touchpad, this method returns `-1.0`.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[PackedInt32Array](class_packedint32array.md) **get_joy_touchpad_fingers**(device\: [int](class_int.md), touchpad\: [int](class_int.md) = 0) |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns an array of finger IDs that are currently touching the specified touchpad on the joypad. If the joypad doesn't have the specified touchpad or no fingers are currently touching this touchpad, this method returns an empty array.

**Note:** To retrieve the positions of the touchpad fingers, use [get_joy_touchpad_finger_position()](class_input.md).

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[float](class_float.md) **get_joy_vibration_duration**(device\: [int](class_int.md)) [🔗](class_input.md)

Returns the duration of the current vibration effect in seconds.

**Note:** This method returns the same value that was passed to [start_joy_vibration()](class_input.md), and this value does **not** change when the joypad's vibration runs out, it only gets reset after a call to [stop_joy_vibration()](class_input.md).

If you want to check if a joypad is still vibrating, use [is_joy_vibrating()](class_input.md) instead.

----

[float](class_float.md) **get_joy_vibration_remaining_duration**(device\: [int](class_int.md)) [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns the remaining duration of the current vibration effect in seconds.

----

[Vector2](class_vector2.md) **get_joy_vibration_strength**(device\: [int](class_int.md)) [🔗](class_input.md)

Returns the strength of the joypad vibration: x is the strength of the weak motor, and y is the strength of the strong motor.

**Note:** This method returns the same values that were passed to [start_joy_vibration()](class_input.md), and these values do **not** change when the joypad's vibration runs out, they only get reset after a call to [stop_joy_vibration()](class_input.md).

If you want to check if a joypad is still vibrating, use [is_joy_vibrating()](class_input.md) instead.

----

[Vector2](class_vector2.md) **get_last_mouse_screen_velocity**() [🔗](class_input.md)

Returns the last mouse velocity in screen coordinates. To provide a precise and jitter-free velocity, mouse velocity is only calculated every 0.1s. Therefore, mouse velocity will lag mouse movements.

----

[Vector2](class_vector2.md) **get_last_mouse_velocity**() [🔗](class_input.md)

Returns the last mouse velocity. To provide a precise and jitter-free velocity, mouse velocity is only calculated every 0.1s. Therefore, mouse velocity will lag mouse movements.

----

[Vector3](class_vector3.md) **get_magnetometer**() |const| [🔗](class_input.md)

Returns the magnetic field strength in micro-Tesla for all axes of the device's magnetometer sensor, if the device has one. Otherwise, the method returns [Vector3.ZERO](class_vector3.md).

**Note:** This method only works on Android and iOS. On other platforms, it always returns [Vector3.ZERO](class_vector3.md).

**Note:** For Android, [ProjectSettings.input_devices/sensors/enable_magnetometer](class_projectsettings.md) must be enabled.

----

|bitfield|\[[MouseButtonMask](class_@globalscope.md)\] **get_mouse_button_mask**() |const| [🔗](class_input.md)

Returns mouse buttons as a bitmask. If multiple mouse buttons are pressed at the same time, the bits are added together. Equivalent to [DisplayServer.mouse_get_button_state()](class_displayserver.md).

----

[Vector2](class_vector2.md) **get_vector**(negative_x\: [StringName](class_stringname.md), positive_x\: [StringName](class_stringname.md), negative_y\: [StringName](class_stringname.md), positive_y\: [StringName](class_stringname.md), deadzone\: [float](class_float.md) = -1.0) |const| [🔗](class_input.md)

Returns an input vector by specifying four actions for the positive and negative X and Y axes.

This method is useful when getting vector input, such as from a joystick, directional pad, arrows, or WASD. The vector has its length limited to `1.0` and has a circular deadzone, which is useful for using vector input as movement.

By default, the deadzone is automatically calculated from the average of the action deadzones. However, you can override the deadzone to be whatever you want (on the range of `0.0` to `1.0`).

----

[bool](class_bool.md) **has_joy_light**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

Returns `true` if the joypad has an LED light that can change colors and/or brightness. See also [set_joy_light()](class_input.md).

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[bool](class_bool.md) **has_joy_motion_sensors**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns `true` if the joypad has motion sensors (gyroscope and/or accelerometer).

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[bool](class_bool.md) **has_joy_vibration**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

Returns `true` if the joypad supports vibration. See also [start_joy_vibration()](class_input.md).

**Note:** For macOS, vibration is only supported in macOS 11 and later. When connected via USB, vibration is only supported for major brand controllers (except Xbox One and Xbox Series X/S controllers) due to macOS limitations.

----

[bool](class_bool.md) **is_action_just_pressed**(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) |const| [🔗](class_input.md)

Returns `true` when the user has *started* pressing the action event in the current frame or physics tick. It will only return `true` on the frame or tick that the user pressed down the button.

This is useful for code that needs to run only once when an action is pressed, instead of every frame while it's pressed.

If `exact_match` is `false`, it ignores additional input modifiers for [InputEventKey](class_inputeventkey.md) and [InputEventMouseButton](class_inputeventmousebutton.md) events, and the direction for [InputEventJoypadMotion](class_inputeventjoypadmotion.md) events.

**Note:** Returning `true` does not imply that the action is *still* pressed. An action can be pressed and released again rapidly, and `true` will still be returned so as not to miss input.

**Note:** Due to keyboard ghosting, [is_action_just_pressed()](class_input.md) may return `false` even if one of the action's keys is pressed. See [Input examples](../tutorials/inputs/input_examples.html#keyboard-events) in the documentation for more information.

**Note:** During input handling (e.g. [Node._input()](class_node.md)), use [InputEvent.is_action_pressed()](class_inputevent.md) instead to query the action state of the current event. See also [is_action_just_pressed_by_event()](class_input.md).

----

[bool](class_bool.md) **is_action_just_pressed_by_event**(action\: [StringName](class_stringname.md), event\: [InputEvent](class_inputevent.md), exact_match\: [bool](class_bool.md) = false) |const| [🔗](class_input.md)

Returns `true` when the user has *started* pressing the action event in the current frame or physics tick, and the first event that triggered action press in the current frame/physics tick was `event`. It will only return `true` on the frame or tick that the user pressed down the button.

This is useful for code that needs to run only once when an action is pressed, and the action is processed during input handling (e.g. [Node._input()](class_node.md)).

If `exact_match` is `false`, it ignores additional input modifiers for [InputEventKey](class_inputeventkey.md) and [InputEventMouseButton](class_inputeventmousebutton.md) events, and the direction for [InputEventJoypadMotion](class_inputeventjoypadmotion.md) events.

**Note:** Returning `true` does not imply that the action is *still* pressed. An action can be pressed and released again rapidly, and `true` will still be returned so as not to miss input.

**Note:** Due to keyboard ghosting, [is_action_just_pressed()](class_input.md) may return `false` even if one of the action's keys is pressed. See [Input examples](../tutorials/inputs/input_examples.html#keyboard-events) in the documentation for more information.

----

[bool](class_bool.md) **is_action_just_released**(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) |const| [🔗](class_input.md)

Returns `true` when the user *stops* pressing the action event in the current frame or physics tick. It will only return `true` on the frame or tick that the user releases the button.

**Note:** Returning `true` does not imply that the action is *still* not pressed. An action can be released and pressed again rapidly, and `true` will still be returned so as not to miss input.

If `exact_match` is `false`, it ignores additional input modifiers for [InputEventKey](class_inputeventkey.md) and [InputEventMouseButton](class_inputeventmousebutton.md) events, and the direction for [InputEventJoypadMotion](class_inputeventjoypadmotion.md) events.

**Note:** During input handling (e.g. [Node._input()](class_node.md)), use [InputEvent.is_action_released()](class_inputevent.md) instead to query the action state of the current event. See also [is_action_just_released_by_event()](class_input.md).

----

[bool](class_bool.md) **is_action_just_released_by_event**(action\: [StringName](class_stringname.md), event\: [InputEvent](class_inputevent.md), exact_match\: [bool](class_bool.md) = false) |const| [🔗](class_input.md)

Returns `true` when the user *stops* pressing the action event in the current frame or physics tick, and the first event that triggered action release in the current frame/physics tick was `event`. It will only return `true` on the frame or tick that the user releases the button.

This is useful when an action is processed during input handling (e.g. [Node._input()](class_node.md)).

**Note:** Returning `true` does not imply that the action is *still* not pressed. An action can be released and pressed again rapidly, and `true` will still be returned so as not to miss input.

If `exact_match` is `false`, it ignores additional input modifiers for [InputEventKey](class_inputeventkey.md) and [InputEventMouseButton](class_inputeventmousebutton.md) events, and the direction for [InputEventJoypadMotion](class_inputeventjoypadmotion.md) events.

----

[bool](class_bool.md) **is_action_pressed**(action\: [StringName](class_stringname.md), exact_match\: [bool](class_bool.md) = false) |const| [🔗](class_input.md)

Returns `true` if you are pressing the action event.

If `exact_match` is `false`, it ignores additional input modifiers for [InputEventKey](class_inputeventkey.md) and [InputEventMouseButton](class_inputeventmousebutton.md) events, and the direction for [InputEventJoypadMotion](class_inputeventjoypadmotion.md) events.

**Note:** Due to keyboard ghosting, [is_action_pressed()](class_input.md) may return `false` even if one of the action's keys is pressed. See [Input examples](../tutorials/inputs/input_examples.html#keyboard-events) in the documentation for more information.

----

[bool](class_bool.md) **is_anything_pressed**() |const| [🔗](class_input.md)

Returns `true` if any action, key, joypad button, or mouse button is being pressed. This will also return `true` if any action is simulated via code by calling [action_press()](class_input.md).

----

[bool](class_bool.md) **is_joy_button_pressed**(device\: [int](class_int.md), button\: [JoyButton](class_@globalscope.md)) |const| [🔗](class_input.md)

Returns `true` if you are pressing the joypad button at index `button`.

**Note:** If you want to check if a joypad button was just pressed, use Godot's input action system with [is_action_just_pressed()](class_input.md) or use the [Node._input()](class_node.md) method like this instead:

```gdscript
func _input(event):
    if event is InputEventJoypadButton and event.is_pressed() and event.button_index == JOY_BUTTON_A:
        pass # Your code here.
```

```csharp
public override void _Input(InputEvent @event)
{
    if (@event is InputEventJoypadButton eventButton && eventButton.Pressed && eventButton.ButtonIndex == JoyButton.A)
    {
        // Your code here.
    }
}
```

----

[bool](class_bool.md) **is_joy_known**(device\: [int](class_int.md)) [🔗](class_input.md)

Returns `true` if the system knows the specified device. This means that it sets all button and axis indices. Unknown joypads are not expected to match these constants, but you can still retrieve events from them.

----

[bool](class_bool.md) **is_joy_motion_sensors_auto_calibration_enabled**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns `true` if automatic calibration is enabled on the joypad's motion sensors. Automatic calibration is enabled by default. See also [set_joy_motion_sensors_auto_calibration_enabled()](class_input.md).

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[bool](class_bool.md) **is_joy_motion_sensors_calibrated**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns `true` if the joypad's motion sensors have been calibrated.

See [start_joy_motion_sensors_calibration()](class_input.md) for an example on how to use joypad motion sensors and calibration in your games.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[bool](class_bool.md) **is_joy_motion_sensors_calibrating**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns `true` if the joypad's motion sensors are currently being manually calibrated.

See [start_joy_motion_sensors_calibration()](class_input.md) for an example on how to use joypad motion sensors and calibration in your games.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[bool](class_bool.md) **is_joy_motion_sensors_enabled**(device\: [int](class_int.md)) |const| [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns `true` if the requested joypad has motion sensors (gyroscope and/or accelerometer) and they are currently enabled. See also [set_joy_motion_sensors_enabled()](class_input.md) and [has_joy_motion_sensors()](class_input.md).

See [start_joy_motion_sensors_calibration()](class_input.md) for an example on how to use joypad motion sensors and calibration in your games.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

[bool](class_bool.md) **is_joy_vibrating**(device\: [int](class_int.md)) [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Returns `true` if the joypad is still vibrating after a call to [start_joy_vibration()](class_input.md).

Unlike [get_joy_vibration_strength()](class_input.md) and [get_joy_vibration_duration()](class_input.md), this method returns `false` after the joypad's vibration runs out.

----

[bool](class_bool.md) **is_key_label_pressed**(keycode\: [Key](class_@globalscope.md)) |const| [🔗](class_input.md)

Returns `true` if you are pressing the key with the `keycode` printed on it. You can pass a [Key](class_@globalscope.md) constant or any Unicode character code.

**Note:** If you want to check if a key was just pressed by using its label, use Godot's input action system with [is_action_just_pressed()](class_input.md) or use the [Node._input()](class_node.md) method like this instead:

```gdscript
func _input(event):
    if event is InputEventKey and not event.is_echo() and event.is_pressed() and event.key_label == KEY_SPACE:
        pass # Your code here.
```

```csharp
public override void _Input(InputEvent @event)
{
    if (@event is InputEventKey eventKey && !eventKey.IsEcho() && eventKey.Pressed && eventKey.KeyLabel == Key.Space)
    {
        // Your code here.
    }
}
```

----

[bool](class_bool.md) **is_key_pressed**(keycode\: [Key](class_@globalscope.md)) |const| [🔗](class_input.md)

Returns `true` if you are pressing the Latin key in the current keyboard layout. You can pass a [Key](class_@globalscope.md) constant.

[is_key_pressed()](class_input.md) is only recommended over [is_physical_key_pressed()](class_input.md) in non-game applications. This ensures that shortcut keys behave as expected depending on the user's keyboard layout, as keyboard shortcuts are generally dependent on the keyboard layout in non-game applications. If in doubt, use [is_physical_key_pressed()](class_input.md).

**Note:** Due to keyboard ghosting, [is_key_pressed()](class_input.md) may return `false` even if one of the action's keys is pressed. See [Input examples](../tutorials/inputs/input_examples.html#keyboard-events) in the documentation for more information.

**Note:** If you want to check if a key was just pressed by using its keycode, use Godot's input action system with [is_action_just_pressed()](class_input.md) or use the [Node._input()](class_node.md) method like this instead:

```gdscript
func _input(event):
    if event is InputEventKey and not event.is_echo() and event.is_pressed() and event.keycode == KEY_SPACE:
        pass # Your code here.
```

```csharp
public override void _Input(InputEvent @event)
{
    if (@event is InputEventKey eventKey && !eventKey.IsEcho() && eventKey.Pressed && eventKey.Keycode == Key.Space)
    {
        // Your code here.
    }
}
```

----

[bool](class_bool.md) **is_mouse_button_pressed**(button\: [MouseButton](class_@globalscope.md)) |const| [🔗](class_input.md)

Returns `true` if you are pressing the mouse button specified with [MouseButton](class_@globalscope.md).

**Note:** If you want to check if a mouse button was just pressed, use Godot's input action system with [is_action_just_pressed()](class_input.md) or use the [Node._input()](class_node.md) method like this instead:

```gdscript
func _input(event):
    if event is InputEventMouseButton and event.is_pressed() and event.button_index == MOUSE_BUTTON_LEFT:
        pass # Your code here.
```

```csharp
public override void _Input(InputEvent @event)
{
    if (@event is InputEventMouseButton eventMouseButton && eventMouseButton.Pressed && eventMouseButton.ButtonIndex == MouseButton.Left)
    {
        // Your code here.
    }
}
```

----

[bool](class_bool.md) **is_physical_key_pressed**(keycode\: [Key](class_@globalscope.md)) |const| [🔗](class_input.md)

Returns `true` if you are pressing the key in the physical location on the 101/102-key US QWERTY keyboard. You can pass a [Key](class_@globalscope.md) constant.

[is_physical_key_pressed()](class_input.md) is recommended over [is_key_pressed()](class_input.md) for in-game actions, as it will make `W`/`A`/`S`/`D` layouts work regardless of the user's keyboard layout. [is_physical_key_pressed()](class_input.md) will also ensure that the top row number keys work on any keyboard layout. If in doubt, use [is_physical_key_pressed()](class_input.md).

**Note:** Due to keyboard ghosting, [is_physical_key_pressed()](class_input.md) may return `false` even if one of the action's keys is pressed. See [Input examples](../tutorials/inputs/input_examples.html#keyboard-events) in the documentation for more information.

**Note:** If you want to check if a key was just pressed by using its physical keycode, use Godot's input action system with [is_action_just_pressed()](class_input.md) or use the [Node._input()](class_node.md) method like this instead:

```gdscript
func _input(event):
    if event is InputEventKey and not event.is_echo() and event.is_pressed() and event.physical_keycode == KEY_SPACE:
        pass # Your code here.
```

```csharp
public override void _Input(InputEvent @event)
{
    if (@event is InputEventKey eventKey && !eventKey.IsEcho() && eventKey.Pressed && eventKey.PhysicalKeycode == Key.Space)
    {
        // Your code here.
    }
}
```

----

|void| **parse_input_event**(event\: [InputEvent](class_inputevent.md)) [🔗](class_input.md)

Feeds an [InputEvent](class_inputevent.md) to the game. Can be used to artificially trigger input events from code. Also generates [Node._input()](class_node.md) calls.

```gdscript
var cancel_event = InputEventAction.new()
cancel_event.action = "ui_cancel"
cancel_event.pressed = true
Input.parse_input_event(cancel_event)
```

```csharp
var cancelEvent = new InputEventAction();
cancelEvent.Action = "ui_cancel";
cancelEvent.Pressed = true;
Input.ParseInputEvent(cancelEvent);
```

**Note:** Calling this function has no influence on the operating system. So for example sending an [InputEventMouseMotion](class_inputeventmousemotion.md) will not move the OS mouse cursor to the specified position (use [warp_mouse()](class_input.md) instead) and sending `Alt/Cmd + Tab` as [InputEventKey](class_inputeventkey.md) won't toggle between active windows.

----

|void| **remove_joy_mapping**(guid\: [String](class_string.md)) [🔗](class_input.md)

Removes all mappings from the internal database that match the given GUID. All currently connected joypads that use this GUID will become unmapped.

On Android, Godot will map to an internal fallback mapping.

----

|void| **set_accelerometer**(value\: [Vector3](class_vector3.md)) [🔗](class_input.md)

Sets the acceleration value of the accelerometer sensor. Can be used for debugging on devices without a hardware sensor, for example in an editor on a PC.

**Note:** This value can be immediately overwritten by the hardware sensor value on Android and iOS.

----

|void| **set_custom_mouse_cursor**(image\: [Resource](class_resource.md), shape\: [CursorShape](class_input.md) = 0, hotspot\: [Vector2](class_vector2.md) = Vector2(0, 0)) [🔗](class_input.md)

Sets a custom mouse cursor image, which is only visible inside the game window, for the given mouse `shape`. The hotspot can also be specified. Passing `null` to the image parameter resets to the system cursor.

`image` can be either [Texture2D](class_texture2d.md) or [Image](class_image.md) and its size must be lower than or equal to 256×256. To avoid rendering issues, sizes lower than or equal to 128×128 are recommended.

`hotspot` must be within `image`'s size.

**Note:** [AnimatedTexture](class_animatedtexture.md)s aren't supported as custom mouse cursors. If using an [AnimatedTexture](class_animatedtexture.md), only the first frame will be displayed.

**Note:** The **Lossless**, **Lossy** or **Uncompressed** compression modes are recommended. The **Video RAM** compression mode can be used, but it will be decompressed on the CPU, which means loading times are slowed down and no memory is saved compared to lossless modes.

**Note:** On the web platform, the maximum allowed cursor image size is 128×128. Cursor images larger than 32×32 will also only be displayed if the mouse cursor image is entirely located within the page for [security reasons](https://chromestatus.com/feature/5825971391299584).

----

|void| **set_default_cursor_shape**(shape\: [CursorShape](class_input.md) = 0) [🔗](class_input.md)

Sets the default cursor shape to be used in the viewport instead of [CURSOR_ARROW](class_input.md).

**Note:** If you want to change the default cursor shape for [Control](class_control.md)'s nodes, use [Control.mouse_default_cursor_shape](class_control.md) instead.

**Note:** This method generates an [InputEventMouseMotion](class_inputeventmousemotion.md) to update cursor immediately.

----

|void| **set_device_orientation**(value\: [Quaternion](class_quaternion.md)) [🔗](class_input.md)

Sets the device orientation quaternion. Can be used for debugging on devices without a hardware sensor, for example in an editor on a PC.

**Note:** This value can be immediately overwritten by the hardware sensor value on Android and iOS.

----

|void| **set_gravity**(value\: [Vector3](class_vector3.md)) [🔗](class_input.md)

Sets the gravity value of the accelerometer sensor. Can be used for debugging on devices without a hardware sensor, for example in an editor on a PC.

**Note:** This value can be immediately overwritten by the hardware sensor value on Android and iOS.

----

|void| **set_gyroscope**(value\: [Vector3](class_vector3.md)) [🔗](class_input.md)

Sets the value of the rotation rate of the gyroscope sensor. Can be used for debugging on devices without a hardware sensor, for example in an editor on a PC.

**Note:** This value can be immediately overwritten by the hardware sensor value on Android and iOS.

----

|void| **set_joy_light**(device\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_input.md)

Sets the joypad's LED light, if available, to the specified color. See also [has_joy_light()](class_input.md).

**Note:** There is no way to get the color of the light from a joypad. If you need to know the assigned color, store it separately.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

|void| **set_joy_motion_sensors_auto_calibration_enabled**(device\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Enables or disables automatic calibration of the joypad's gyroscope. Automatic calibration is enabled by default, so most games don't need to call this or perform any calibration.

While enabled, the gyroscope calibration is continuously refined whenever the joypad is detected to be held still, easing corrections in gradually. This removes the need for a dedicated calibration step in most games and keeps up with calibration drift, e.g. from the controller warming up during play.

When automatic calibration is disabled, the last calibrated values remain in effect.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

|void| **set_joy_motion_sensors_calibration**(device\: [int](class_int.md), calibration_info\: [Dictionary](class_dictionary.md)) [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Sets the specified joypad's calibration information. See also [get_joy_motion_sensors_calibration()](class_input.md).

See [start_joy_motion_sensors_calibration()](class_input.md) for an example on how to use joypad motion sensors and calibration in your games.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

|void| **set_joy_motion_sensors_enabled**(device\: [int](class_int.md), enable\: [bool](class_bool.md)) [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Enables or disables the motion sensors (gyroscope and/or accelerometer), if available, on the specified joypad.

While the motion sensors are enabled, the gyroscope is calibrated automatically by default; see [set_joy_motion_sensors_auto_calibration_enabled()](class_input.md).

See [start_joy_motion_sensors_calibration()](class_input.md) for an example on how to use joypad motion sensors and calibration in your games.

It's recommended to disable the motion sensors when they're no longer being used, because otherwise it might drain the controller battery faster.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

|void| **set_magnetometer**(value\: [Vector3](class_vector3.md)) [🔗](class_input.md)

Sets the value of the magnetic field of the magnetometer sensor. Can be used for debugging on devices without a hardware sensor, for example in an editor on a PC.

**Note:** This value can be immediately overwritten by the hardware sensor value on Android and iOS.

----

[bool](class_bool.md) **should_ignore_device**(vendor_id\: [int](class_int.md), product_id\: [int](class_int.md)) |const| [🔗](class_input.md)

Queries whether an input device should be ignored or not. Devices can be ignored by setting the environment variable `SDL_GAMECONTROLLER_IGNORE_DEVICES`. See [SDL documentation](https://wiki.libsdl.org/SDL3/SDL_HINT_GAMECONTROLLER_IGNORE_DEVICES) for more information.

**Note:** Some 3rd party tools can contribute to the list of ignored devices. For example, *SteamInput* creates virtual devices from physical devices for remapping purposes. To avoid handling the same input device twice, the original device is added to the ignore list.

----

|void| **start_joy_motion_sensors_calibration**(device\: [int](class_int.md)) [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Starts the process of manually calibrating the specified joypad's gyroscope, if it has one.

Once a joypad's gyroscope has been calibrated correctly (e.g. laying still on a table without being rotated), [get_joy_gyroscope()](class_input.md) will return values close or equal to [Vector3.ZERO](class_vector3.md) when the joypad is not being rotated.

Since the gyroscope is calibrated automatically by default (see [set_joy_motion_sensors_auto_calibration_enabled()](class_input.md)), most games don't need to calibrate manually. If automatic calibration is enabled, it's paused while the manual calibration is in progress, and resumes when [stop_joy_motion_sensors_calibration()](class_input.md) is called.

Here's an example of how to use joypad gyroscope and gyroscope calibration in your games:

```gdscript
const GYRO_SENSITIVITY = 10.0

func _ready():
    # In this example we only use the first connected joypad (id 0).
    if 0 not in Input.get_connected_joypads():
        return

    if not Input.has_joy_motion_sensors(0):
        return

    # We must enable the motion sensors before using them.
    Input.set_joy_motion_sensors_enabled(0, true)

    # (Tell the users here that they need to put their joypads on a flat surface and wait for confirmation.)

    # Start the calibration process.
    calibrate_motion()

func _process(delta):
    # Only move the object if the joypad motion sensors are calibrated.
    if Input.is_joy_motion_sensors_calibrated(0):
        move_object(delta)

func calibrate_motion():
    Input.start_joy_motion_sensors_calibration(0)

    # Wait for some time.
    await get_tree().create_timer(1.0).timeout

    Input.stop_joy_motion_sensors_calibration(0)
    # The joypad is now calibrated.

func move_object(delta):
    var node: Node3D = ... # Put your node here.

    var gyro := Input.get_joy_gyroscope(0)
    node.rotation.x -= -gyro.y * GYRO_SENSITIVITY * delta # Use rotation around the Y axis (yaw) here.
    node.rotation.y += -gyro.x * GYRO_SENSITIVITY * delta # Use rotation around the X axis (pitch) here.
```

```csharp
private const float GyroSensitivity = 10.0;

public override void _Ready()
{
    // In this example we only use the first connected joypad (id 0).
    if (!Input.GetConnectedJoypads().Contains(0))
    {
        return;
    }

    if (!Input.HasJoyMotionSensors(0))
    {
        return;
    }

    // We must enable the accelerometer and the gyroscope before using them.
    Input.SetJoyMotionSensorsEnabled(0, true);

    // (Tell the users here that they need to put their joypads on a flat surface and wait for confirmation.)

    // Start the calibration process.
    CalibrateMotion();
}

public override void _Process(double delta)
{
    // Only move the object if the joypad motion sensors are calibrated.
    if (Input.IsJoyMotionSensorsCalibrated(0))
    {
        MoveObject(delta);
    }
}

private async Task CalibrateMotion()
{
    Input.StartJoyMotionSensorsCalibration(0);

    // Wait for some time.
    await ToSignal(GetTree().CreateTimer(1.0), SceneTreeTimer.SignalName.Timeout);

    Input.StopJoyMotionSensorsCalibration(0);
    // The joypad is now calibrated.
}

private void MoveObject(double delta)
{
    Node3D node = ... ; // Put your object here.
    Vector3 gyro = Input.GetJoyGyroscope(0);
    Vector3 rotation = node.Rotation;
    rotation.X -= -gyro.Y * GyroSensitivity * (float)delta; // Use rotation around the Y axis (yaw) here.
    rotation.Y += -gyro.X * GyroSensitivity * (float)delta; // Use rotation around the X axis (pitch) here.
    node.Rotation = rotation;
}
```

**Note:** Accelerometer sensor doesn't usually require calibration.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

|void| **start_joy_vibration**(device\: [int](class_int.md), weak_magnitude\: [float](class_float.md), strong_magnitude\: [float](class_float.md), duration\: [float](class_float.md) = 0) [🔗](class_input.md)

Starts vibrating the joypad. See also [has_joy_vibration()](class_input.md) and [is_joy_vibrating()](class_input.md).

Joypads usually come with two rumble motors, a strong and a weak one.

`weak_magnitude` is the strength of the weak motor (between `0.0` and `1.0`).

`strong_magnitude` is the strength of the strong motor (between `0.0` and `1.0`).

`duration` is the duration of the effect in seconds (a duration of `0.0` will try to play the vibration as long as possible, which is about 65 seconds).

The vibration can be stopped early by calling [stop_joy_vibration()](class_input.md).

See also [get_joy_vibration_strength()](class_input.md) and [get_joy_vibration_duration()](class_input.md).

**Note:** For macOS, vibration is only supported in macOS 11 and later. When connected via USB, vibration is only supported for major brand controllers (except Xbox One and Xbox Series X/S controllers) due to macOS limitations.

----

|void| **stop_joy_motion_sensors_calibration**(device\: [int](class_int.md)) [🔗](class_input.md)

**Experimental:** This method may be changed or removed in future versions.

Stops the manual calibration process of the specified joypad's motion sensors.

See [start_joy_motion_sensors_calibration()](class_input.md) for an example on how to use joypad motion sensors and calibration in your games.

**Note:** This feature is only supported on Windows, Linux, macOS, and iOS.

----

|void| **stop_joy_vibration**(device\: [int](class_int.md)) [🔗](class_input.md)

Stops the vibration of the joypad started with [start_joy_vibration()](class_input.md).

----

|void| **vibrate_handheld**(duration_ms\: [int](class_int.md) = 500, amplitude\: [float](class_float.md) = -1.0) [🔗](class_input.md)

Starts vibrating the handheld device for the specified duration in milliseconds.

`amplitude` is the strength of the vibration, as a value between `0.0` and `1.0`. If set to `-1.0`, the default vibration strength of the device is used.

**Note:** This method is implemented on Android, iOS, and Web. It has no effect on other platforms.

**Note:** For Android, [vibrate_handheld()](class_input.md) requires enabling the `VIBRATE` permission in the export preset. Otherwise, [vibrate_handheld()](class_input.md) will have no effect.

**Note:** For iOS, specifying the duration is only supported in iOS 13 and later.

**Note:** For Web, the amplitude cannot be changed.

**Note:** Some web browsers such as Safari and Firefox for Android do not support [vibrate_handheld()](class_input.md).

**Note:** Device settings such as vibration on/off, "do not disturb" mode or specific haptic feedback on/off may prevent [vibrate_handheld()](class_input.md) effects.

----

|void| **warp_mouse**(position\: [Vector2](class_vector2.md)) [🔗](class_input.md)

Sets the mouse position to the specified vector, provided in pixels and relative to an origin at the upper left corner of the currently focused Window Manager game window.

Mouse position is clipped to the limits of the screen resolution, or to the limits of the game window if [MouseMode](class_input.md) is set to [MOUSE_MODE_CONFINED](class_input.md) or [MOUSE_MODE_CONFINED_HIDDEN](class_input.md).

**Note:** [warp_mouse()](class_input.md) is only supported on Windows, macOS and Linux. It has no effect on Android, iOS and Web.
