---
title: "InputEventScreenDrag"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventscreendrag.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventscreendrag.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventscreendrag.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1e4f64179c371023282837a14991880f8edab515d6489ce418191b98eba8d641
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventScreenDrag

**Inherits:** [InputEventFromWindow](class_inputeventfromwindow.md) **<** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a screen drag event.

## Description

Stores information about screen drag events. See [Node._input()](class_node.md).

## Tutorials

- [Using InputEvent](../tutorials/inputs/inputevent.md)

## Properties

| [int](class_int.md) | [index](class_inputeventscreendrag.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [pen_inverted](class_inputeventscreendrag.md) | `false` |
| [Vector2](class_vector2.md) | [position](class_inputeventscreendrag.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [pressure](class_inputeventscreendrag.md) | `0.0` |
| [Vector2](class_vector2.md) | [relative](class_inputeventscreendrag.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [screen_relative](class_inputeventscreendrag.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [screen_velocity](class_inputeventscreendrag.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [tilt](class_inputeventscreendrag.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [velocity](class_inputeventscreendrag.md) | `Vector2(0, 0)` |

----

## Property Descriptions

[int](class_int.md) **index** = `0` [🔗](class_inputeventscreendrag.md)

- |void| **set_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_index**()

The drag event index in the case of a multi-drag event.

----

[bool](class_bool.md) **pen_inverted** = `false` [🔗](class_inputeventscreendrag.md)

- |void| **set_pen_inverted**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_pen_inverted**()

Returns `true` when using the eraser end of a stylus pen.

----

[Vector2](class_vector2.md) **position** = `Vector2(0, 0)` [🔗](class_inputeventscreendrag.md)

- |void| **set_position**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_position**()

The drag position in the viewport the node is in, using the coordinate system of this viewport.

----

[float](class_float.md) **pressure** = `0.0` [🔗](class_inputeventscreendrag.md)

- |void| **set_pressure**(value\: [float](class_float.md))
- [float](class_float.md) **get_pressure**()

Represents the pressure the user puts on the pen. Ranges from `0.0` to `1.0`.

----

[Vector2](class_vector2.md) **relative** = `Vector2(0, 0)` [🔗](class_inputeventscreendrag.md)

- |void| **set_relative**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_relative**()

The drag position relative to the previous position (position at the last frame).

**Note:** [relative](class_inputeventscreendrag.md) is automatically scaled according to the content scale factor, which is defined by the project's stretch mode settings. This means touch sensitivity will appear different depending on resolution when using [relative](class_inputeventscreendrag.md) in a script that handles touch aiming. To avoid this, use [screen_relative](class_inputeventscreendrag.md) instead.

----

[Vector2](class_vector2.md) **screen_relative** = `Vector2(0, 0)` [🔗](class_inputeventscreendrag.md)

- |void| **set_screen_relative**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_screen_relative**()

The unscaled drag position relative to the previous position in screen coordinates (position at the last frame). This position is *not* scaled according to the content scale factor or calls to [InputEvent.xformed_by()](class_inputevent.md). This should be preferred over [relative](class_inputeventscreendrag.md) for touch aiming regardless of the project's stretch mode.

----

[Vector2](class_vector2.md) **screen_velocity** = `Vector2(0, 0)` [🔗](class_inputeventscreendrag.md)

- |void| **set_screen_velocity**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_screen_velocity**()

The unscaled drag velocity in pixels per second in screen coordinates. This velocity is *not* scaled according to the content scale factor or calls to [InputEvent.xformed_by()](class_inputevent.md). This should be preferred over [velocity](class_inputeventscreendrag.md) for touch aiming regardless of the project's stretch mode.

----

[Vector2](class_vector2.md) **tilt** = `Vector2(0, 0)` [🔗](class_inputeventscreendrag.md)

- |void| **set_tilt**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_tilt**()

Represents the angles of tilt of the pen. Positive X-coordinate value indicates a tilt to the right. Positive Y-coordinate value indicates a tilt toward the user. Ranges from `-1.0` to `1.0` for both axes.

----

[Vector2](class_vector2.md) **velocity** = `Vector2(0, 0)` [🔗](class_inputeventscreendrag.md)

- |void| **set_velocity**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_velocity**()

The drag velocity.

**Note:** [velocity](class_inputeventscreendrag.md) is automatically scaled according to the content scale factor, which is defined by the project's stretch mode settings. This means touch sensitivity will appear different depending on resolution when using [velocity](class_inputeventscreendrag.md) in a script that handles touch aiming. To avoid this, use [screen_velocity](class_inputeventscreendrag.md) instead.
