---
title: "SubViewport"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_subviewport.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_subviewport.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_subviewport.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 23e541ccd60c0b63ebca0449230d6855c381eee607e3da3373e9d2207f662847
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SubViewport

**Inherits:** [Viewport](class_viewport.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [OpenXRFoveatedInsetViewport](class_openxrfoveatedinsetviewport.md)

An interface to a game world that doesn't create a window or draw to the screen directly.

## Description

**SubViewport** Isolates a rectangular region of a scene to be displayed independently. This can be used, for example, to display UI in 3D space.

**Note:** **SubViewport** is a [Viewport](class_viewport.md) that isn't a [Window](class_window.md), i.e. it doesn't draw anything by itself. To display anything, **SubViewport** must have a non-zero size and be either put inside a [SubViewportContainer](class_subviewportcontainer.md) or assigned to a [ViewportTexture](class_viewporttexture.md).

**Note:** [InputEvent](class_inputevent.md)s are not passed to a standalone **SubViewport** by default. To ensure [InputEvent](class_inputevent.md) propagation, a **SubViewport** can be placed inside of a [SubViewportContainer](class_subviewportcontainer.md).

## Tutorials

- [Using Viewports](../tutorials/rendering/viewports.md)

- [Viewport and canvas transforms](../tutorials/2d/2d_transforms.md)

- [GUI in 3D Viewport Demo](https://store.godotengine.org/asset/godot-foundation/gui-in-3d-demo/)

- [3D in 2D Viewport Demo](https://store.godotengine.org/asset/godot-foundation/viewport-3d-in-2d-demo/)

- [2D in 3D Viewport Demo](https://store.godotengine.org/asset/godot-foundation/viewport-2d-in-3d-demo/)

- [Screen Capture Demo](https://store.godotengine.org/asset/godot-foundation/screen-capture-demo/)

- [Dynamic Split Screen Demo](https://store.godotengine.org/asset/godot-foundation/dynamic-split-screen-demo/)

- [3D Resolution Scaling Demo](https://store.godotengine.org/asset/godot-foundation/viewport-3d-resolution-scaling-demo/)

## Properties

| [ClearMode](class_subviewport.md) | [render_target_clear_mode](class_subviewport.md) | `0` |
| --- | --- | --- |
| [UpdateMode](class_subviewport.md) | [render_target_update_mode](class_subviewport.md) | `2` |
| [Vector2i](class_vector2i.md) | [size](class_subviewport.md) | `Vector2i(512, 512)` |
| [Vector2i](class_vector2i.md) | [size_2d_override](class_subviewport.md) | `Vector2i(0, 0)` |
| [bool](class_bool.md) | [size_2d_override_stretch](class_subviewport.md) | `false` |
| [int](class_int.md) | [view_count](class_subviewport.md) | `1` |

----

## Enumerations

enum **ClearMode**: [🔗](class_subviewport.md)

[ClearMode](class_subviewport.md) **CLEAR_MODE_ALWAYS** = `0`

Always clear the render target before drawing.

[ClearMode](class_subviewport.md) **CLEAR_MODE_NEVER** = `1`

Never clear the render target.

[ClearMode](class_subviewport.md) **CLEAR_MODE_ONCE** = `2`

Clear the render target on the next frame, then switch to [CLEAR_MODE_NEVER](class_subviewport.md).

----

enum **UpdateMode**: [🔗](class_subviewport.md)

[UpdateMode](class_subviewport.md) **UPDATE_DISABLED** = `0`

Do not update the render target.

[UpdateMode](class_subviewport.md) **UPDATE_ONCE** = `1`

Update the render target once, then switch to [UPDATE_DISABLED](class_subviewport.md).

[UpdateMode](class_subviewport.md) **UPDATE_WHEN_VISIBLE** = `2`

Update the render target only when it is visible. This is the default value.

[UpdateMode](class_subviewport.md) **UPDATE_WHEN_PARENT_VISIBLE** = `3`

Update the render target only when its parent is visible.

[UpdateMode](class_subviewport.md) **UPDATE_ALWAYS** = `4`

Always update the render target.

----

## Property Descriptions

[ClearMode](class_subviewport.md) **render_target_clear_mode** = `0` [🔗](class_subviewport.md)

- |void| **set_clear_mode**(value\: [ClearMode](class_subviewport.md))
- [ClearMode](class_subviewport.md) **get_clear_mode**()

The clear mode when the sub-viewport is used as a render target.

**Note:** This property is intended for 2D usage.

----

[UpdateMode](class_subviewport.md) **render_target_update_mode** = `2` [🔗](class_subviewport.md)

- |void| **set_update_mode**(value\: [UpdateMode](class_subviewport.md))
- [UpdateMode](class_subviewport.md) **get_update_mode**()

The update mode when the sub-viewport is used as a render target.

----

[Vector2i](class_vector2i.md) **size** = `Vector2i(512, 512)` [🔗](class_subviewport.md)

- |void| **set_size**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_size**()

The width and height of the sub-viewport. Must be set to a value greater than or equal to 2 pixels on both dimensions. Otherwise, nothing will be displayed.

**Note:** If the parent node is a [SubViewportContainer](class_subviewportcontainer.md) and its [SubViewportContainer.stretch](class_subviewportcontainer.md) is `true`, the viewport size cannot be changed manually.

----

[Vector2i](class_vector2i.md) **size_2d_override** = `Vector2i(0, 0)` [🔗](class_subviewport.md)

- |void| **set_size_2d_override**(value\: [Vector2i](class_vector2i.md))
- [Vector2i](class_vector2i.md) **get_size_2d_override**()

The 2D size override of the sub-viewport. If either the width or height is `0`, the override is disabled.

----

[bool](class_bool.md) **size_2d_override_stretch** = `false` [🔗](class_subviewport.md)

- |void| **set_size_2d_override_stretch**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_size_2d_override_stretch_enabled**()

If `true`, the 2D size override affects stretch as well.

----

[int](class_int.md) **view_count** = `1` [🔗](class_subviewport.md)

- |void| **set_view_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_view_count**()

The number of view layers we are rendering to. Set this to `2` to enable stereo rendering.
