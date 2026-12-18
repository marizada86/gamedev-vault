---
title: "StyleBox"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_stylebox.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_stylebox.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_stylebox.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: da495e06c61ceb27ce8f62f81900bb82ed996ec0221beaad012c47595cbc3820
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# StyleBox

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [StyleBoxEmpty](class_styleboxempty.md), [StyleBoxFlat](class_styleboxflat.md), [StyleBoxLine](class_styleboxline.md), [StyleBoxTexture](class_styleboxtexture.md)

Abstract base class for defining stylized boxes for UI elements.

## Description

**StyleBox** is an abstract base class for drawing stylized boxes for UI elements. It is used for panels, buttons, [LineEdit](class_lineedit.md) backgrounds, [Tree](class_tree.md) backgrounds, etc. and also for testing a transparency mask for pointer signals. If mask test fails on a **StyleBox** assigned as mask to a control, clicks and motion signals will go through it to the one below.

**Note:** For control nodes that have *Theme Properties*, the `focus` **StyleBox** is displayed over the `normal`, `hover` or `pressed` **StyleBox**. This makes the `focus` **StyleBox** more reusable across different nodes.

## Properties

| [float](class_float.md) | [content_margin_bottom](class_stylebox.md) | `-1.0` |
| --- | --- | --- |
| [float](class_float.md) | [content_margin_left](class_stylebox.md) | `-1.0` |
| [float](class_float.md) | [content_margin_right](class_stylebox.md) | `-1.0` |
| [float](class_float.md) | [content_margin_top](class_stylebox.md) | `-1.0` |

## Methods

| \|void\| | [_draw](class_stylebox.md)(to_canvas_item\: [RID](class_rid.md), rect\: [Rect2](class_rect2.md)) \|virtual\| \|required\| \|const\| |
| --- | --- |
| [Rect2](class_rect2.md) | [_get_draw_rect](class_stylebox.md)(rect\: [Rect2](class_rect2.md)) \|virtual\| \|const\| |
| [Vector2](class_vector2.md) | [_get_minimum_size](class_stylebox.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_test_mask](class_stylebox.md)(point\: [Vector2](class_vector2.md), rect\: [Rect2](class_rect2.md)) \|virtual\| \|const\| |
| \|void\| | [draw](class_stylebox.md)(canvas_item\: [RID](class_rid.md), rect\: [Rect2](class_rect2.md)) \|const\| |
| [float](class_float.md) | [get_content_margin](class_stylebox.md)(margin\: [Side](class_@globalscope.md)) \|const\| |
| [CanvasItem](class_canvasitem.md) | [get_current_item_drawn](class_stylebox.md)() \|const\| |
| [float](class_float.md) | [get_margin](class_stylebox.md)(margin\: [Side](class_@globalscope.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_minimum_size](class_stylebox.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_offset](class_stylebox.md)() \|const\| |
| \|void\| | [set_content_margin](class_stylebox.md)(margin\: [Side](class_@globalscope.md), offset\: [float](class_float.md)) |
| \|void\| | [set_content_margin_all](class_stylebox.md)(offset\: [float](class_float.md)) |
| [bool](class_bool.md) | [test_mask](class_stylebox.md)(point\: [Vector2](class_vector2.md), rect\: [Rect2](class_rect2.md)) \|const\| |

----

## Property Descriptions

[float](class_float.md) **content_margin_bottom** = `-1.0` [🔗](class_stylebox.md)

- |void| **set_content_margin**(margin\: [Side](class_@globalscope.md), offset\: [float](class_float.md))
- [float](class_float.md) **get_content_margin**(margin\: [Side](class_@globalscope.md)) |const|

The bottom margin for the contents of this style box. Increasing this value reduces the space available to the contents from the bottom.

If this value is negative, it is ignored and a child-specific margin is used instead. For example, for [StyleBoxFlat](class_styleboxflat.md), the border thickness (if any) is used instead.

It is up to the code using this style box to decide what these contents are: for example, a [Button](class_button.md) respects this content margin for the textual contents of the button.

[get_margin()](class_stylebox.md) should be used to fetch this value as consumer instead of reading these properties directly. This is because it correctly respects negative values and the fallback mentioned above.

----

[float](class_float.md) **content_margin_left** = `-1.0` [🔗](class_stylebox.md)

- |void| **set_content_margin**(margin\: [Side](class_@globalscope.md), offset\: [float](class_float.md))
- [float](class_float.md) **get_content_margin**(margin\: [Side](class_@globalscope.md)) |const|

The left margin for the contents of this style box. Increasing this value reduces the space available to the contents from the left.

Refer to [content_margin_bottom](class_stylebox.md) for extra considerations.

----

[float](class_float.md) **content_margin_right** = `-1.0` [🔗](class_stylebox.md)

- |void| **set_content_margin**(margin\: [Side](class_@globalscope.md), offset\: [float](class_float.md))
- [float](class_float.md) **get_content_margin**(margin\: [Side](class_@globalscope.md)) |const|

The right margin for the contents of this style box. Increasing this value reduces the space available to the contents from the right.

Refer to [content_margin_bottom](class_stylebox.md) for extra considerations.

----

[float](class_float.md) **content_margin_top** = `-1.0` [🔗](class_stylebox.md)

- |void| **set_content_margin**(margin\: [Side](class_@globalscope.md), offset\: [float](class_float.md))
- [float](class_float.md) **get_content_margin**(margin\: [Side](class_@globalscope.md)) |const|

The top margin for the contents of this style box. Increasing this value reduces the space available to the contents from the top.

Refer to [content_margin_bottom](class_stylebox.md) for extra considerations.

----

## Method Descriptions

|void| **_draw**(to_canvas_item\: [RID](class_rid.md), rect\: [Rect2](class_rect2.md)) |virtual| |required| |const| [🔗](class_stylebox.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Rect2](class_rect2.md) **_get_draw_rect**(rect\: [Rect2](class_rect2.md)) |virtual| |const| [🔗](class_stylebox.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Vector2](class_vector2.md) **_get_minimum_size**() |virtual| |const| [🔗](class_stylebox.md)

Virtual method to be implemented by the user. Returns a custom minimum size that the stylebox must respect when drawing. By default [get_minimum_size()](class_stylebox.md) only takes content margins into account. This method can be overridden to add another size restriction. A combination of the default behavior and the output of this method will be used, to account for both sizes.

----

[bool](class_bool.md) **_test_mask**(point\: [Vector2](class_vector2.md), rect\: [Rect2](class_rect2.md)) |virtual| |const| [🔗](class_stylebox.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **draw**(canvas_item\: [RID](class_rid.md), rect\: [Rect2](class_rect2.md)) |const| [🔗](class_stylebox.md)

Draws this stylebox using a canvas item identified by the given [RID](class_rid.md).

The [RID](class_rid.md) value can either be the result of [CanvasItem.get_canvas_item()](class_canvasitem.md) called on an existing [CanvasItem](class_canvasitem.md)-derived node, or directly from creating a canvas item in the [RenderingServer](class_renderingserver.md) with [RenderingServer.canvas_item_create()](class_renderingserver.md).

----

[float](class_float.md) **get_content_margin**(margin\: [Side](class_@globalscope.md)) |const| [🔗](class_stylebox.md)

Returns the default margin of the specified [Side](class_@globalscope.md).

----

[CanvasItem](class_canvasitem.md) **get_current_item_drawn**() |const| [🔗](class_stylebox.md)

Returns the [CanvasItem](class_canvasitem.md) that handles its [CanvasItem.NOTIFICATION_DRAW](class_canvasitem.md) or [CanvasItem._draw()](class_canvasitem.md) callback at this moment.

----

[float](class_float.md) **get_margin**(margin\: [Side](class_@globalscope.md)) |const| [🔗](class_stylebox.md)

Returns the content margin offset for the specified [Side](class_@globalscope.md).

Positive values reduce size inwards, unlike [Control](class_control.md)'s margin values.

----

[Vector2](class_vector2.md) **get_minimum_size**() |const| [🔗](class_stylebox.md)

Returns the minimum size that this stylebox can be shrunk to.

----

[Vector2](class_vector2.md) **get_offset**() |const| [🔗](class_stylebox.md)

Returns the "offset" of a stylebox. This helper function returns a value equivalent to `Vector2(style.get_margin(MARGIN_LEFT), style.get_margin(MARGIN_TOP))`.

----

|void| **set_content_margin**(margin\: [Side](class_@globalscope.md), offset\: [float](class_float.md)) [🔗](class_stylebox.md)

Sets the default value of the specified [Side](class_@globalscope.md) to `offset` pixels.

----

|void| **set_content_margin_all**(offset\: [float](class_float.md)) [🔗](class_stylebox.md)

Sets the default margin to `offset` pixels for all sides.

----

[bool](class_bool.md) **test_mask**(point\: [Vector2](class_vector2.md), rect\: [Rect2](class_rect2.md)) |const| [🔗](class_stylebox.md)

Test a position in a rectangle, return whether it passes the mask test.
