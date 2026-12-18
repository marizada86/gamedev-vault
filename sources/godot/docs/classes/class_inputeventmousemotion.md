---
title: "InputEventMouseMotion"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventmousemotion.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventmousemotion.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventmousemotion.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c64f4635dd2134fb8a81856ef24000333678bbac3b77c9c042fbef29ffb20956
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventMouseMotion

**Inherits:** [InputEventMouse](class_inputeventmouse.md) **<** [InputEventWithModifiers](class_inputeventwithmodifiers.md) **<** [InputEventFromWindow](class_inputeventfromwindow.md) **<** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a mouse or a pen movement.

## Description

Stores information about a mouse or a pen motion. This includes relative position, absolute position, and velocity. See [Node._input()](class_node.md).

**Note:** By default, this event is only emitted once per frame rendered at most. If you need more precise input reporting, set [Input.use_accumulated_input](class_input.md) to `false` to make events emitted as often as possible. If you use InputEventMouseMotion to draw lines, consider using [Geometry2D.bresenham_line()](class_geometry2d.md) as well to avoid visible gaps in lines if the user is moving the mouse quickly.

**Note:** This event may be emitted even when the mouse hasn't moved, either by the operating system or by Godot itself. If you really need to know if the mouse has moved (e.g. to suppress displaying a tooltip), you should check that `relative.is_zero_approx()` is `false`.

## Tutorials

- [Using InputEvent](../tutorials/inputs/inputevent.md)

- [Mouse and input coordinates](../tutorials/inputs/mouse_and_input_coordinates.md)

- [Voxel Game Demo](https://store.godotengine.org/asset/godot-foundation/voxel-game-demo/)

## Properties

| [bool](class_bool.md) | [pen_inverted](class_inputeventmousemotion.md) | `false` |
| --- | --- | --- |
| [float](class_float.md) | [pressure](class_inputeventmousemotion.md) | `0.0` |
| [Vector2](class_vector2.md) | [relative](class_inputeventmousemotion.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [screen_relative](class_inputeventmousemotion.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [screen_velocity](class_inputeventmousemotion.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [tilt](class_inputeventmousemotion.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [velocity](class_inputeventmousemotion.md) | `Vector2(0, 0)` |

----

## Property Descriptions

[bool](class_bool.md) **pen_inverted** = `false` [🔗](class_inputeventmousemotion.md)

- |void| **set_pen_inverted**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_pen_inverted**()

Returns `true` when using the eraser end of a stylus pen.

**Note:** This property is implemented on Linux, macOS and Windows.

----

[float](class_float.md) **pressure** = `0.0` [🔗](class_inputeventmousemotion.md)

- |void| **set_pressure**(value\: [float](class_float.md))
- [float](class_float.md) **get_pressure**()

Represents the pressure the user puts on the pen. Ranges from `0.0` to `1.0`.

----

[Vector2](class_vector2.md) **relative** = `Vector2(0, 0)` [🔗](class_inputeventmousemotion.md)

- |void| **set_relative**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_relative**()

The mouse position relative to the previous position (position at the last frame).

**Note:** Since **InputEventMouseMotion** may only be emitted when the mouse moves, it is not possible to reliably detect when the mouse has stopped moving by checking this property. A separate, short timer may be necessary.

**Note:** [relative](class_inputeventmousemotion.md) is automatically scaled according to the content scale factor, which is defined by the project's stretch mode settings. This means mouse sensitivity will appear different depending on resolution when using [relative](class_inputeventmousemotion.md) in a script that handles mouse aiming with the [Input.MOUSE_MODE_CAPTURED](class_input.md) mouse mode. To avoid this, use [screen_relative](class_inputeventmousemotion.md) instead.

----

[Vector2](class_vector2.md) **screen_relative** = `Vector2(0, 0)` [🔗](class_inputeventmousemotion.md)

- |void| **set_screen_relative**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_screen_relative**()

The unscaled mouse position relative to the previous position in the coordinate system of the screen (position at the last frame).

**Note:** Since **InputEventMouseMotion** may only be emitted when the mouse moves, it is not possible to reliably detect when the mouse has stopped moving by checking this property. A separate, short timer may be necessary.

**Note:** This coordinate is *not* scaled according to the content scale factor or calls to [InputEvent.xformed_by()](class_inputevent.md). This should be preferred over [relative](class_inputeventmousemotion.md) for mouse aiming when using the [Input.MOUSE_MODE_CAPTURED](class_input.md) mouse mode, regardless of the project's stretch mode.

----

[Vector2](class_vector2.md) **screen_velocity** = `Vector2(0, 0)` [🔗](class_inputeventmousemotion.md)

- |void| **set_screen_velocity**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_screen_velocity**()

The unscaled mouse velocity in pixels per second in screen coordinates. This velocity is *not* scaled according to the content scale factor or calls to [InputEvent.xformed_by()](class_inputevent.md).

**Note:** In [Input.MOUSE_MODE_CAPTURED](class_input.md) mode, [screen_velocity](class_inputeventmousemotion.md) returns `(0, 0)` because the mouse cursor is hidden and locked. Use [screen_relative](class_inputeventmousemotion.md) for mouse aiming using the [Input.MOUSE_MODE_CAPTURED](class_input.md) mouse mode.

----

[Vector2](class_vector2.md) **tilt** = `Vector2(0, 0)` [🔗](class_inputeventmousemotion.md)

- |void| **set_tilt**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_tilt**()

Represents the angles of tilt of the pen. Positive X-coordinate value indicates a tilt to the right. Positive Y-coordinate value indicates a tilt toward the user. Ranges from `-1.0` to `1.0` for both axes.

----

[Vector2](class_vector2.md) **velocity** = `Vector2(0, 0)` [🔗](class_inputeventmousemotion.md)

- |void| **set_velocity**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_velocity**()

The mouse velocity in pixels per second.

**Note:** [velocity](class_inputeventmousemotion.md) is automatically scaled according to the content scale factor, which is defined by the project's stretch mode settings. That means mouse sensitivity may appear different depending on resolution.

**Note:** In [Input.MOUSE_MODE_CAPTURED](class_input.md) mode, [velocity](class_inputeventmousemotion.md) returns `(0, 0)` because the mouse cursor is hidden and locked. Use [screen_relative](class_inputeventmousemotion.md) for mouse aiming using the [Input.MOUSE_MODE_CAPTURED](class_input.md) mouse mode.
