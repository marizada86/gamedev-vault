---
title: "VirtualJoystick"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_virtualjoystick.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_virtualjoystick.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_virtualjoystick.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ff42394a72d99c35177c505fe1c08199822fbec89340faef2d51347ce7e8ad9d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VirtualJoystick

**Inherits:** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A virtual joystick control for touchscreen devices.

## Description

A customizable on-screen joystick control designed for touchscreen devices. It allows users to provide directional input by dragging a virtual tip within a defined circular area.

This control can simulate directional actions (see [action_up](class_virtualjoystick.md), [action_down](class_virtualjoystick.md), [action_left](class_virtualjoystick.md), and [action_right](class_virtualjoystick.md)), which are triggered when the joystick is moved in the corresponding directions.

## Properties

| [StringName](class_stringname.md) | [action_down](class_virtualjoystick.md) | `&"ui_down"` |
| --- | --- | --- |
| [StringName](class_stringname.md) | [action_left](class_virtualjoystick.md) | `&"ui_left"` |
| [StringName](class_stringname.md) | [action_right](class_virtualjoystick.md) | `&"ui_right"` |
| [StringName](class_stringname.md) | [action_up](class_virtualjoystick.md) | `&"ui_up"` |
| [float](class_float.md) | [clampzone_ratio](class_virtualjoystick.md) | `1.0` |
| [float](class_float.md) | [deadzone_ratio](class_virtualjoystick.md) | `0.0` |
| [Vector2](class_vector2.md) | [initial_offset_ratio](class_virtualjoystick.md) | `Vector2(0.5, 0.5)` |
| [JoystickMode](class_virtualjoystick.md) | [joystick_mode](class_virtualjoystick.md) | `0` |
| [float](class_float.md) | [joystick_size](class_virtualjoystick.md) | `100.0` |
| [float](class_float.md) | [tip_size](class_virtualjoystick.md) | `50.0` |
| [VisibilityMode](class_virtualjoystick.md) | [visibility_mode](class_virtualjoystick.md) | `0` |

## Theme Properties

| [StyleBox](class_stylebox.md) | [normal_joystick](class_virtualjoystick.md) |
| --- | --- |
| [StyleBox](class_stylebox.md) | [normal_tip](class_virtualjoystick.md) |
| [StyleBox](class_stylebox.md) | [pressed_joystick](class_virtualjoystick.md) |
| [StyleBox](class_stylebox.md) | [pressed_tip](class_virtualjoystick.md) |

----

## Signals

**flick_canceled**() [🔗](class_virtualjoystick.md)

Emitted when the tip enters the deadzone after being outside of it.

----

**flicked**(input_vector\: [Vector2](class_vector2.md)) [🔗](class_virtualjoystick.md)

Emitted when the tip moved outside the deadzone and the joystick is released. The `input_vector` contains the last input direction and strength before release. Its length is between `0.0` and `1.0`.

----

**pressed**() [🔗](class_virtualjoystick.md)

Emitted when the joystick is pressed.

----

**released**(input_vector\: [Vector2](class_vector2.md)) [🔗](class_virtualjoystick.md)

Emitted when the joystick is released. The `input_vector` is the final input direction and strength, with a length between `0.0` and `1.0`.

----

**tapped**() [🔗](class_virtualjoystick.md)

Emitted when the joystick is released without moving the tip.

----

## Enumerations

enum **JoystickMode**: [🔗](class_virtualjoystick.md)

[JoystickMode](class_virtualjoystick.md) **JOYSTICK_FIXED** = `0`

The joystick doesn't move.

[JoystickMode](class_virtualjoystick.md) **JOYSTICK_DYNAMIC** = `1`

The joystick is moved to the initial touch position as long as it's within the joystick's bounds. It moves back to its original position when released.

[JoystickMode](class_virtualjoystick.md) **JOYSTICK_FOLLOWING** = `2`

The joystick is moved to the initial touch position as long as it's within the joystick's bounds. It will follow the touch input if it goes outside the joystick's range. It moves back to its original position when released.

----

enum **VisibilityMode**: [🔗](class_virtualjoystick.md)

[VisibilityMode](class_virtualjoystick.md) **VISIBILITY_ALWAYS** = `0`

The joystick is always visible.

[VisibilityMode](class_virtualjoystick.md) **VISIBILITY_WHEN_TOUCHED** = `1`

The joystick is only visible when being touched.

----

## Property Descriptions

[StringName](class_stringname.md) **action_down** = `&"ui_down"` [🔗](class_virtualjoystick.md)

- |void| **set_action_down**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_action_down**()

The action to trigger when the joystick is moved down.

----

[StringName](class_stringname.md) **action_left** = `&"ui_left"` [🔗](class_virtualjoystick.md)

- |void| **set_action_left**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_action_left**()

The action to trigger when the joystick is moved left.

----

[StringName](class_stringname.md) **action_right** = `&"ui_right"` [🔗](class_virtualjoystick.md)

- |void| **set_action_right**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_action_right**()

The action to trigger when the joystick is moved right.

----

[StringName](class_stringname.md) **action_up** = `&"ui_up"` [🔗](class_virtualjoystick.md)

- |void| **set_action_up**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_action_up**()

The action to trigger when the joystick is moved up.

----

[float](class_float.md) **clampzone_ratio** = `1.0` [🔗](class_virtualjoystick.md)

- |void| **set_clampzone_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_clampzone_ratio**()

The multiplier applied to the joystick's radius that defines the clamp zone.

This zone limits how far the joystick tip can move from its center before being clamped.

A value of `1.0` means the tip can move up to the edge of the joystick's visual size.

In [JOYSTICK_FOLLOWING](class_virtualjoystick.md) mode, this radius also determines how far the finger can move before the joystick base starts following the touch input.

----

[float](class_float.md) **deadzone_ratio** = `0.0` [🔗](class_virtualjoystick.md)

- |void| **set_deadzone_ratio**(value\: [float](class_float.md))
- [float](class_float.md) **get_deadzone_ratio**()

The ratio of the joystick size that defines the joystick deadzone. The joystick tip must move beyond this ratio before being considered active.

This deadzone is applied before triggering input actions and affects the joystick's input vector and all related signals.

Note that input actions may also define their own deadzones in the InputMap. If both are set, the joystick deadzone is applied first, followed by the action's deadzone.

By default, this value is `0.0`, meaning the joystick does not apply its own deadzone and relies entirely on the InputMap action deadzones.

----

[Vector2](class_vector2.md) **initial_offset_ratio** = `Vector2(0.5, 0.5)` [🔗](class_virtualjoystick.md)

- |void| **set_initial_offset_ratio**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_initial_offset_ratio**()

The initial position of the joystick as a ratio of the control's size. `(0, 0)` is top-left and `(1, 1)` is bottom-right.

----

[JoystickMode](class_virtualjoystick.md) **joystick_mode** = `0` [🔗](class_virtualjoystick.md)

- |void| **set_joystick_mode**(value\: [JoystickMode](class_virtualjoystick.md))
- [JoystickMode](class_virtualjoystick.md) **get_joystick_mode**()

The joystick mode to use.

----

[float](class_float.md) **joystick_size** = `100.0` [🔗](class_virtualjoystick.md)

- |void| **set_joystick_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_joystick_size**()

The size of the joystick in pixels.

----

[float](class_float.md) **tip_size** = `50.0` [🔗](class_virtualjoystick.md)

- |void| **set_tip_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_tip_size**()

The size of the joystick tip in pixels.

----

[VisibilityMode](class_virtualjoystick.md) **visibility_mode** = `0` [🔗](class_virtualjoystick.md)

- |void| **set_visibility_mode**(value\: [VisibilityMode](class_virtualjoystick.md))
- [VisibilityMode](class_virtualjoystick.md) **get_visibility_mode**()

The visibility mode to use.

----

## Theme Property Descriptions

[StyleBox](class_stylebox.md) **normal_joystick** [🔗](class_virtualjoystick.md)

Base joystick [StyleBox](class_stylebox.md).

----

[StyleBox](class_stylebox.md) **normal_tip** [🔗](class_virtualjoystick.md)

Tip joystick [StyleBox](class_stylebox.md).

----

[StyleBox](class_stylebox.md) **pressed_joystick** [🔗](class_virtualjoystick.md)

Base joystick [StyleBox](class_stylebox.md) when pressed.

----

[StyleBox](class_stylebox.md) **pressed_tip** [🔗](class_virtualjoystick.md)

Tip joystick [StyleBox](class_stylebox.md) when pressed.
