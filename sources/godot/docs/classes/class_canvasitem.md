---
title: "CanvasItem"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_canvasitem.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_canvasitem.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_canvasitem.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cc891a5ce7d97cd9cf0898dff43a8dbf8c2bad996b10319d1b4a93d3d99ba03f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CanvasItem

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [Control](class_control.md), [Node2D](class_node2d.md)

Abstract base class for everything in 2D space.

## Description

Abstract base class for everything in 2D space. Canvas items are laid out in a tree; children inherit and extend their parent's transform. **CanvasItem** is extended by [Control](class_control.md) for GUI-related nodes, and by [Node2D](class_node2d.md) for 2D game objects.

Any **CanvasItem** can draw. For this, [queue_redraw()](class_canvasitem.md) is called by the engine, then [NOTIFICATION_DRAW](class_canvasitem.md) will be received on idle time to request a redraw. Because of this, canvas items don't need to be redrawn on every frame, improving the performance significantly. Several functions for drawing on the **CanvasItem** are provided (see `draw_*` functions). However, they can only be used inside [_draw()](class_canvasitem.md), its corresponding [Object._notification()](class_object.md) or methods connected to the [draw](class_canvasitem.md) signal.

Canvas items are drawn in tree order on their canvas layer. By default, children are on top of their parents, so a root **CanvasItem** will be drawn behind everything. This behavior can be changed on a per-item basis.

A **CanvasItem** can be hidden, which will also hide its children. By adjusting various other properties of a **CanvasItem**, you can also modulate its color (via [modulate](class_canvasitem.md) or [self_modulate](class_canvasitem.md)), change its Z-index, blend mode, and more.

Note that properties like transform, modulation, and visibility are only propagated to *direct* **CanvasItem** child nodes. If there is a non-**CanvasItem** node in between, like [Node](class_node.md) or [AnimationPlayer](class_animationplayer.md), the **CanvasItem** nodes below will have an independent position and [modulate](class_canvasitem.md) chain. See also [top_level](class_canvasitem.md).

## Tutorials

- [Viewport and canvas transforms](../tutorials/2d/2d_transforms.md)

- [Custom drawing in 2D](../tutorials/2d/custom_drawing_in_2d.md)

- [Audio Spectrum Visualizer Demo](https://store.godotengine.org/asset/godot-foundation/audio-spectrum-demo/)

## Properties

| [ClipChildrenMode](class_canvasitem.md) | [clip_children](class_canvasitem.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [light_mask](class_canvasitem.md) | `1` |
| [Material](class_material.md) | [material](class_canvasitem.md) |  |
| [Color](class_color.md) | [modulate](class_canvasitem.md) | `Color(1, 1, 1, 1)` |
| [OversamplingWithScale](class_canvasitem.md) | [oversampling_with_scale](class_canvasitem.md) | `0` |
| [Color](class_color.md) | [self_modulate](class_canvasitem.md) | `Color(1, 1, 1, 1)` |
| [bool](class_bool.md) | [show_behind_parent](class_canvasitem.md) | `false` |
| [TextureFilter](class_canvasitem.md) | [texture_filter](class_canvasitem.md) | `0` |
| [TextureRepeat](class_canvasitem.md) | [texture_repeat](class_canvasitem.md) | `0` |
| [bool](class_bool.md) | [top_level](class_canvasitem.md) | `false` |
| [bool](class_bool.md) | [use_parent_material](class_canvasitem.md) | `false` |
| [int](class_int.md) | [visibility_layer](class_canvasitem.md) | `1` |
| [bool](class_bool.md) | [visible](class_canvasitem.md) | `true` |
| [bool](class_bool.md) | [y_sort_enabled](class_canvasitem.md) | `false` |
| [bool](class_bool.md) | [z_as_relative](class_canvasitem.md) | `true` |
| [int](class_int.md) | [z_index](class_canvasitem.md) | `0` |

## Methods

| \|void\| | [_draw](class_canvasitem.md)() \|virtual\| |
| --- | --- |
| \|void\| | [draw_animation_slice](class_canvasitem.md)(animation_length\: [float](class_float.md), slice_begin\: [float](class_float.md), slice_end\: [float](class_float.md), offset\: [float](class_float.md) = 0.0) |
| \|void\| | [draw_arc](class_canvasitem.md)(center\: [Vector2](class_vector2.md), radius\: [float](class_float.md), start_angle\: [float](class_float.md), end_angle\: [float](class_float.md), point_count\: [int](class_int.md), color\: [Color](class_color.md), width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) |
| \|void\| | [draw_char](class_canvasitem.md)(font\: [Font](class_font.md), pos\: [Vector2](class_vector2.md), char\: [String](class_string.md), font_size\: [int](class_int.md) = 16, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_char_outline](class_canvasitem.md)(font\: [Font](class_font.md), pos\: [Vector2](class_vector2.md), char\: [String](class_string.md), font_size\: [int](class_int.md) = 16, size\: [int](class_int.md) = -1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_circle](class_canvasitem.md)(position\: [Vector2](class_vector2.md), radius\: [float](class_float.md), color\: [Color](class_color.md), filled\: [bool](class_bool.md) = true, width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) |
| \|void\| | [draw_colored_polygon](class_canvasitem.md)(points\: [PackedVector2Array](class_packedvector2array.md), color\: [Color](class_color.md), uvs\: [PackedVector2Array](class_packedvector2array.md) = PackedVector2Array(), texture\: [Texture2D](class_texture2d.md) = null) |
| \|void\| | [draw_dashed_line](class_canvasitem.md)(from\: [Vector2](class_vector2.md), to\: [Vector2](class_vector2.md), color\: [Color](class_color.md), width\: [float](class_float.md) = -1.0, dash\: [float](class_float.md) = 2.0, aligned\: [bool](class_bool.md) = true, antialiased\: [bool](class_bool.md) = false) |
| \|void\| | [draw_ellipse](class_canvasitem.md)(position\: [Vector2](class_vector2.md), major\: [float](class_float.md), minor\: [float](class_float.md), color\: [Color](class_color.md), filled\: [bool](class_bool.md) = true, width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) |
| \|void\| | [draw_ellipse_arc](class_canvasitem.md)(center\: [Vector2](class_vector2.md), major\: [float](class_float.md), minor\: [float](class_float.md), start_angle\: [float](class_float.md), end_angle\: [float](class_float.md), point_count\: [int](class_int.md), color\: [Color](class_color.md), width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) |
| \|void\| | [draw_end_animation](class_canvasitem.md)() |
| \|void\| | [draw_lcd_texture_rect_region](class_canvasitem.md)(texture\: [Texture2D](class_texture2d.md), rect\: [Rect2](class_rect2.md), src_rect\: [Rect2](class_rect2.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1)) |
| \|void\| | [draw_line](class_canvasitem.md)(from\: [Vector2](class_vector2.md), to\: [Vector2](class_vector2.md), color\: [Color](class_color.md), width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) |
| \|void\| | [draw_mesh](class_canvasitem.md)(mesh\: [Mesh](class_mesh.md), texture\: [Texture2D](class_texture2d.md), transform\: [Transform2D](class_transform2d.md) = Transform2D(1, 0, 0, 1, 0, 0), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1)) |
| \|void\| | [draw_msdf_texture_rect_region](class_canvasitem.md)(texture\: [Texture2D](class_texture2d.md), rect\: [Rect2](class_rect2.md), src_rect\: [Rect2](class_rect2.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), outline\: [float](class_float.md) = 0.0, pixel_range\: [float](class_float.md) = 4.0, scale\: [float](class_float.md) = 1.0) |
| \|void\| | [draw_multiline](class_canvasitem.md)(points\: [PackedVector2Array](class_packedvector2array.md), color\: [Color](class_color.md), width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) |
| \|void\| | [draw_multiline_colors](class_canvasitem.md)(points\: [PackedVector2Array](class_packedvector2array.md), colors\: [PackedColorArray](class_packedcolorarray.md), width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) |
| \|void\| | [draw_multiline_string](class_canvasitem.md)(font\: [Font](class_font.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, max_lines\: [int](class_int.md) = -1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), brk_flags\: \|bitfield\|\[[LineBreakFlag](class_textserver.md)\] = 3, justification_flags\: \|bitfield\|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_multiline_string_outline](class_canvasitem.md)(font\: [Font](class_font.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, max_lines\: [int](class_int.md) = -1, size\: [int](class_int.md) = 1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), brk_flags\: \|bitfield\|\[[LineBreakFlag](class_textserver.md)\] = 3, justification_flags\: \|bitfield\|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_multimesh](class_canvasitem.md)(multimesh\: [MultiMesh](class_multimesh.md), texture\: [Texture2D](class_texture2d.md)) |
| \|void\| | [draw_polygon](class_canvasitem.md)(points\: [PackedVector2Array](class_packedvector2array.md), colors\: [PackedColorArray](class_packedcolorarray.md), uvs\: [PackedVector2Array](class_packedvector2array.md) = PackedVector2Array(), texture\: [Texture2D](class_texture2d.md) = null) |
| \|void\| | [draw_polyline](class_canvasitem.md)(points\: [PackedVector2Array](class_packedvector2array.md), color\: [Color](class_color.md), width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) |
| \|void\| | [draw_polyline_colors](class_canvasitem.md)(points\: [PackedVector2Array](class_packedvector2array.md), colors\: [PackedColorArray](class_packedcolorarray.md), width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) |
| \|void\| | [draw_primitive](class_canvasitem.md)(points\: [PackedVector2Array](class_packedvector2array.md), colors\: [PackedColorArray](class_packedcolorarray.md), uvs\: [PackedVector2Array](class_packedvector2array.md), texture\: [Texture2D](class_texture2d.md) = null) |
| \|void\| | [draw_rect](class_canvasitem.md)(rect\: [Rect2](class_rect2.md), color\: [Color](class_color.md), filled\: [bool](class_bool.md) = true, width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) |
| \|void\| | [draw_set_transform](class_canvasitem.md)(position\: [Vector2](class_vector2.md), rotation\: [float](class_float.md) = 0.0, scale\: [Vector2](class_vector2.md) = Vector2(1, 1)) |
| \|void\| | [draw_set_transform_matrix](class_canvasitem.md)(xform\: [Transform2D](class_transform2d.md)) |
| \|void\| | [draw_string](class_canvasitem.md)(font\: [Font](class_font.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), justification_flags\: \|bitfield\|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_string_outline](class_canvasitem.md)(font\: [Font](class_font.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, size\: [int](class_int.md) = 1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), justification_flags\: \|bitfield\|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) \|const\| |
| \|void\| | [draw_style_box](class_canvasitem.md)(style_box\: [StyleBox](class_stylebox.md), rect\: [Rect2](class_rect2.md)) |
| \|void\| | [draw_texture](class_canvasitem.md)(texture\: [Texture2D](class_texture2d.md), position\: [Vector2](class_vector2.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1)) |
| \|void\| | [draw_texture_rect](class_canvasitem.md)(texture\: [Texture2D](class_texture2d.md), rect\: [Rect2](class_rect2.md), tile\: [bool](class_bool.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), transpose\: [bool](class_bool.md) = false) |
| \|void\| | [draw_texture_rect_region](class_canvasitem.md)(texture\: [Texture2D](class_texture2d.md), rect\: [Rect2](class_rect2.md), src_rect\: [Rect2](class_rect2.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), transpose\: [bool](class_bool.md) = false, clip_uv\: [bool](class_bool.md) = true) |
| \|void\| | [force_update_transform](class_canvasitem.md)() |
| [RID](class_rid.md) | [get_canvas](class_canvasitem.md)() \|const\| |
| [RID](class_rid.md) | [get_canvas_item](class_canvasitem.md)() \|const\| |
| [CanvasLayer](class_canvaslayer.md) | [get_canvas_layer_node](class_canvasitem.md)() \|const\| |
| [Transform2D](class_transform2d.md) | [get_canvas_transform](class_canvasitem.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_global_mouse_position](class_canvasitem.md)() \|const\| |
| [Transform2D](class_transform2d.md) | [get_global_transform](class_canvasitem.md)() \|const\| |
| [Transform2D](class_transform2d.md) | [get_global_transform_with_canvas](class_canvasitem.md)() \|const\| |
| [Variant](class_variant.md) | [get_instance_shader_parameter](class_canvasitem.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_local_mouse_position](class_canvasitem.md)() \|const\| |
| [Transform2D](class_transform2d.md) | [get_screen_transform](class_canvasitem.md)() \|const\| |
| [Transform2D](class_transform2d.md) | [get_transform](class_canvasitem.md)() \|const\| |
| [Rect2](class_rect2.md) | [get_viewport_rect](class_canvasitem.md)() \|const\| |
| [Transform2D](class_transform2d.md) | [get_viewport_transform](class_canvasitem.md)() \|const\| |
| [bool](class_bool.md) | [get_visibility_layer_bit](class_canvasitem.md)(layer\: [int](class_int.md)) \|const\| |
| [World2D](class_world2d.md) | [get_world_2d](class_canvasitem.md)() \|const\| |
| \|void\| | [hide](class_canvasitem.md)() |
| [bool](class_bool.md) | [is_local_transform_notification_enabled](class_canvasitem.md)() \|const\| |
| [bool](class_bool.md) | [is_transform_notification_enabled](class_canvasitem.md)() \|const\| |
| [bool](class_bool.md) | [is_visible_in_tree](class_canvasitem.md)() \|const\| |
| [Vector2](class_vector2.md) | [make_canvas_position_local](class_canvasitem.md)(viewport_point\: [Vector2](class_vector2.md)) \|const\| |
| [InputEvent](class_inputevent.md) | [make_input_local](class_canvasitem.md)(event\: [InputEvent](class_inputevent.md)) \|const\| |
| \|void\| | [move_to_front](class_canvasitem.md)() |
| \|void\| | [queue_redraw](class_canvasitem.md)() |
| \|void\| | [set_instance_shader_parameter](class_canvasitem.md)(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_notify_local_transform](class_canvasitem.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_notify_transform](class_canvasitem.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_visibility_layer_bit](class_canvasitem.md)(layer\: [int](class_int.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [show](class_canvasitem.md)() |

----

## Signals

**draw**() [🔗](class_canvasitem.md)

Emitted when the **CanvasItem** must redraw, *after* the related [NOTIFICATION_DRAW](class_canvasitem.md) notification, and *before* [_draw()](class_canvasitem.md) is called.

**Note:** Deferred connections do not allow drawing through the `draw_*` methods.

----

**hidden**() [🔗](class_canvasitem.md)

Emitted when this node becomes hidden, i.e. it's no longer visible in the tree (see [is_visible_in_tree()](class_canvasitem.md)).

----

**item_rect_changed**() [🔗](class_canvasitem.md)

Emitted when the **CanvasItem**'s boundaries (position or size) change, or when an action took place that may have affected these boundaries (e.g. changing [Sprite2D.texture](class_sprite2d.md)).

----

**visibility_changed**() [🔗](class_canvasitem.md)

Emitted when the **CanvasItem**'s visibility changes, either because its own [visible](class_canvasitem.md) property changed or because its visibility in the tree changed (see [is_visible_in_tree()](class_canvasitem.md)).

This signal is emitted *after* the related [NOTIFICATION_VISIBILITY_CHANGED](class_canvasitem.md) notification.

----

## Enumerations

enum **TextureFilter**: [🔗](class_canvasitem.md)

[TextureFilter](class_canvasitem.md) **TEXTURE_FILTER_PARENT_NODE** = `0`

The **CanvasItem** will inherit the filter from its parent.

[TextureFilter](class_canvasitem.md) **TEXTURE_FILTER_NEAREST** = `1`

The texture filter reads from the nearest pixel only. This makes the texture look pixelated from up close, and grainy from a distance (due to mipmaps not being sampled).

[TextureFilter](class_canvasitem.md) **TEXTURE_FILTER_LINEAR** = `2`

The texture filter blends between the nearest 4 pixels. This makes the texture look smooth from up close, and grainy from a distance (due to mipmaps not being sampled).

[TextureFilter](class_canvasitem.md) **TEXTURE_FILTER_NEAREST_WITH_MIPMAPS** = `3`

The texture filter reads from the nearest pixel and blends between the nearest 2 mipmaps (or uses the nearest mipmap if [ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter](class_projectsettings.md) is `true`). This makes the texture look pixelated from up close, and smooth from a distance.

Use this for non-pixel art textures that may be viewed at a low scale (e.g. due to [Camera2D](class_camera2d.md) zoom or sprite scaling), as mipmaps are important to smooth out pixels that are smaller than on-screen pixels.

[TextureFilter](class_canvasitem.md) **TEXTURE_FILTER_LINEAR_WITH_MIPMAPS** = `4`

The texture filter blends between the nearest 4 pixels and between the nearest 2 mipmaps (or uses the nearest mipmap if [ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter](class_projectsettings.md) is `true`). This makes the texture look smooth from up close, and smooth from a distance.

Use this for non-pixel art textures that may be viewed at a low scale (e.g. due to [Camera2D](class_camera2d.md) zoom or sprite scaling), as mipmaps are important to smooth out pixels that are smaller than on-screen pixels.

[TextureFilter](class_canvasitem.md) **TEXTURE_FILTER_NEAREST_WITH_MIPMAPS_ANISOTROPIC** = `5`

The texture filter reads from the nearest pixel and blends between 2 mipmaps (or uses the nearest mipmap if [ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter](class_projectsettings.md) is `true`) based on the angle between the surface and the camera view. This makes the texture look pixelated from up close, and smooth from a distance. Anisotropic filtering improves texture quality on surfaces that are almost in line with the camera, but is slightly slower. The anisotropic filtering level can be changed by adjusting [ProjectSettings.rendering/textures/default_filters/anisotropic_filtering_level](class_projectsettings.md).

**Note:** This texture filter is rarely useful in 2D projects. [TEXTURE_FILTER_NEAREST_WITH_MIPMAPS](class_canvasitem.md) is usually more appropriate in this case.

[TextureFilter](class_canvasitem.md) **TEXTURE_FILTER_LINEAR_WITH_MIPMAPS_ANISOTROPIC** = `6`

The texture filter blends between the nearest 4 pixels and blends between 2 mipmaps (or uses the nearest mipmap if [ProjectSettings.rendering/textures/default_filters/use_nearest_mipmap_filter](class_projectsettings.md) is `true`) based on the angle between the surface and the camera view. This makes the texture look smooth from up close, and smooth from a distance. Anisotropic filtering improves texture quality on surfaces that are almost in line with the camera, but is slightly slower. The anisotropic filtering level can be changed by adjusting [ProjectSettings.rendering/textures/default_filters/anisotropic_filtering_level](class_projectsettings.md).

**Note:** This texture filter is rarely useful in 2D projects. [TEXTURE_FILTER_LINEAR_WITH_MIPMAPS](class_canvasitem.md) is usually more appropriate in this case.

[TextureFilter](class_canvasitem.md) **TEXTURE_FILTER_MAX** = `7`

Represents the size of the [TextureFilter](class_canvasitem.md) enum.

----

enum **TextureRepeat**: [🔗](class_canvasitem.md)

[TextureRepeat](class_canvasitem.md) **TEXTURE_REPEAT_PARENT_NODE** = `0`

The **CanvasItem** will inherit the repeat mode from its parent.

[TextureRepeat](class_canvasitem.md) **TEXTURE_REPEAT_DISABLED** = `1`

The texture does not repeat. Sampling the texture outside its extents will result in "stretching" of the edge pixels. You can avoid this by ensuring a 1-pixel fully transparent border on each side of the texture.

[TextureRepeat](class_canvasitem.md) **TEXTURE_REPEAT_ENABLED** = `2`

The texture repeats when exceeding the texture's size.

[TextureRepeat](class_canvasitem.md) **TEXTURE_REPEAT_MIRROR** = `3`

The texture repeats when the exceeding the texture's size in a "2×2 tiled mode". Repeated textures at even positions are mirrored.

[TextureRepeat](class_canvasitem.md) **TEXTURE_REPEAT_MAX** = `4`

Represents the size of the [TextureRepeat](class_canvasitem.md) enum.

----

enum **ClipChildrenMode**: [🔗](class_canvasitem.md)

[ClipChildrenMode](class_canvasitem.md) **CLIP_CHILDREN_DISABLED** = `0`

Children are drawn over this node and are not clipped.

[ClipChildrenMode](class_canvasitem.md) **CLIP_CHILDREN_ONLY** = `1`

This node is used as a mask and is **not** drawn. The mask is based on this node's alpha channel: Opaque pixels are kept, transparent pixels are discarded, and semi-transparent pixels are blended in according to their opacity. Children are clipped to this node's drawn area.

[ClipChildrenMode](class_canvasitem.md) **CLIP_CHILDREN_AND_DRAW** = `2`

This node is used as a mask and is also drawn. The mask is based on this node's alpha channel: Opaque pixels are kept, transparent pixels are discarded, and semi-transparent pixels are blended in according to their opacity. Children are clipped to the parent's drawn area.

[ClipChildrenMode](class_canvasitem.md) **CLIP_CHILDREN_MAX** = `3`

Represents the size of the [ClipChildrenMode](class_canvasitem.md) enum.

----

enum **OversamplingWithScale**: [🔗](class_canvasitem.md)

[OversamplingWithScale](class_canvasitem.md) **OVERSAMPLING_WITH_SCALE_PARENT_NODE** = `0`

The **CanvasItem** will inherit the oversampling mode from its parent.

[OversamplingWithScale](class_canvasitem.md) **OVERSAMPLING_WITH_SCALE_DISABLED** = `1`

The oversampling is not affected by **CanvasItem** scale, and is equal to the [Viewport](class_viewport.md) oversampling.

[OversamplingWithScale](class_canvasitem.md) **OVERSAMPLING_WITH_SCALE_ENABLED** = `2`

The oversampling is a product of **CanvasItem** scale and [Viewport](class_viewport.md) oversampling.

[OversamplingWithScale](class_canvasitem.md) **OVERSAMPLING_WITH_SCALE_MAX** = `3`

Represents the size of the [OversamplingWithScale](class_canvasitem.md) enum.

----

## Constants

**NOTIFICATION_TRANSFORM_CHANGED** = `2000` [🔗](class_canvasitem.md)

Notification received when this node's global transform changes, if [is_transform_notification_enabled()](class_canvasitem.md) is `true`. See also [set_notify_transform()](class_canvasitem.md) and [get_transform()](class_canvasitem.md).

**Note:** Many canvas items such as [Camera2D](class_camera2d.md) or [CollisionObject2D](class_collisionobject2d.md) automatically enable this in order to function correctly.

**NOTIFICATION_LOCAL_TRANSFORM_CHANGED** = `35` [🔗](class_canvasitem.md)

Notification received when this node's transform changes, if [is_local_transform_notification_enabled()](class_canvasitem.md) is `true`. This is not received when a parent [Node2D](class_node2d.md)'s transform changes. See also [set_notify_local_transform()](class_canvasitem.md).

**Note:** Many canvas items such as [Camera2D](class_camera2d.md) or [CollisionShape2D](class_collisionshape2d.md) automatically enable this in order to function correctly.

**NOTIFICATION_DRAW** = `30` [🔗](class_canvasitem.md)

The **CanvasItem** is requested to draw (see [_draw()](class_canvasitem.md)).

**NOTIFICATION_VISIBILITY_CHANGED** = `31` [🔗](class_canvasitem.md)

Notification received when this node's visibility changes (see [visible](class_canvasitem.md) and [is_visible_in_tree()](class_canvasitem.md)).

This notification is received *before* the related [visibility_changed](class_canvasitem.md) signal.

**NOTIFICATION_ENTER_CANVAS** = `32` [🔗](class_canvasitem.md)

The **CanvasItem** has entered the canvas.

**NOTIFICATION_EXIT_CANVAS** = `33` [🔗](class_canvasitem.md)

The **CanvasItem** has exited the canvas.

This notification is sent in reversed order.

**NOTIFICATION_WORLD_2D_CHANGED** = `36` [🔗](class_canvasitem.md)

Notification received when this **CanvasItem** is registered to a new [World2D](class_world2d.md) (see [get_world_2d()](class_canvasitem.md)).

----

## Property Descriptions

[ClipChildrenMode](class_canvasitem.md) **clip_children** = `0` [🔗](class_canvasitem.md)

- |void| **set_clip_children_mode**(value\: [ClipChildrenMode](class_canvasitem.md))
- [ClipChildrenMode](class_canvasitem.md) **get_clip_children_mode**()

The mode in which this node clips its children, acting as a mask.

**Note:** Clipping nodes cannot be nested or placed within a [CanvasGroup](class_canvasgroup.md). If an ancestor of this node clips its children or is a [CanvasGroup](class_canvasgroup.md), then this node's clip mode should be set to [CLIP_CHILDREN_DISABLED](class_canvasitem.md) to avoid unexpected behavior.

----

[int](class_int.md) **light_mask** = `1` [🔗](class_canvasitem.md)

- |void| **set_light_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_light_mask**()

The rendering layers in which this **CanvasItem** responds to [Light2D](class_light2d.md) nodes.

----

[Material](class_material.md) **material** [🔗](class_canvasitem.md)

- |void| **set_material**(value\: [Material](class_material.md))
- [Material](class_material.md) **get_material**()

The material applied to this **CanvasItem**.

----

[Color](class_color.md) **modulate** = `Color(1, 1, 1, 1)` [🔗](class_canvasitem.md)

- |void| **set_modulate**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_modulate**()

The color applied to this **CanvasItem**. This property does affect child **CanvasItem**s, unlike [self_modulate](class_canvasitem.md) which only affects the node itself.

----

[OversamplingWithScale](class_canvasitem.md) **oversampling_with_scale** = `0` [🔗](class_canvasitem.md)

- |void| **set_oversampling_with_scale**(value\: [OversamplingWithScale](class_canvasitem.md))
- [OversamplingWithScale](class_canvasitem.md) **get_oversampling_with_scale**()

If enabled, oversampling for this **CanvasItem** is automatically adjusted with scale. This makes fonts and [DPITexture](class_dpitexture.md) images automatically re-render to match the actual scale they are drawn at, for crisper visuals. This has a performance impact on the CPU every time the node's scale changes, so it is disabled by default.

**Note:** For [Control](class_control.md) nodes with [Control.offset_transform_enabled](class_control.md) set to `true`, scale-based oversampling is only effective if [Control.offset_transform_visual_only](class_control.md) is `false`. This ensures there is no performance overhead when using visual-only offset transforms (as often used in animations).

----

[Color](class_color.md) **self_modulate** = `Color(1, 1, 1, 1)` [🔗](class_canvasitem.md)

- |void| **set_self_modulate**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_self_modulate**()

The color applied to this **CanvasItem**. This property does **not** affect child **CanvasItem**s, unlike [modulate](class_canvasitem.md) which affects both the node itself and its children.

**Note:** Internal children are also not affected by this property (see the `include_internal` parameter in [Node.add_child()](class_node.md)). For built-in nodes this includes sliders in [ColorPicker](class_colorpicker.md), and the tab bar in [TabContainer](class_tabcontainer.md).

----

[bool](class_bool.md) **show_behind_parent** = `false` [🔗](class_canvasitem.md)

- |void| **set_draw_behind_parent**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_draw_behind_parent_enabled**()

If `true`, this node draws behind its parent.

----

[TextureFilter](class_canvasitem.md) **texture_filter** = `0` [🔗](class_canvasitem.md)

- |void| **set_texture_filter**(value\: [TextureFilter](class_canvasitem.md))
- [TextureFilter](class_canvasitem.md) **get_texture_filter**()

The filtering mode used to render this **CanvasItem**'s texture(s).

----

[TextureRepeat](class_canvasitem.md) **texture_repeat** = `0` [🔗](class_canvasitem.md)

- |void| **set_texture_repeat**(value\: [TextureRepeat](class_canvasitem.md))
- [TextureRepeat](class_canvasitem.md) **get_texture_repeat**()

The repeating mode used to render this **CanvasItem**'s texture(s). It affects what happens when the texture is sampled outside its extents, for example by setting a [Sprite2D.region_rect](class_sprite2d.md) that is larger than the texture or assigning [Polygon2D](class_polygon2d.md) UV points outside the texture.

**Note:** [TextureRect](class_texturerect.md) is not affected by [texture_repeat](class_canvasitem.md), as it uses its own texture repeating implementation.

----

[bool](class_bool.md) **top_level** = `false` [🔗](class_canvasitem.md)

- |void| **set_as_top_level**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_set_as_top_level**()

If `true`, this **CanvasItem** will *not* inherit its transform from parent **CanvasItem**s. Its draw order will also be changed to make it draw on top of other **CanvasItem**s that do not have [top_level](class_canvasitem.md) set to `true`. The **CanvasItem** will effectively act as if it was placed as a child of a bare [Node](class_node.md).

----

[bool](class_bool.md) **use_parent_material** = `false` [🔗](class_canvasitem.md)

- |void| **set_use_parent_material**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_use_parent_material**()

If `true`, the parent **CanvasItem**'s [material](class_canvasitem.md) is used as this node's material.

----

[int](class_int.md) **visibility_layer** = `1` [🔗](class_canvasitem.md)

- |void| **set_visibility_layer**(value\: [int](class_int.md))
- [int](class_int.md) **get_visibility_layer**()

The rendering layer in which this **CanvasItem** is rendered by [Viewport](class_viewport.md) nodes. A [Viewport](class_viewport.md) will render a **CanvasItem** if it and all its parents share a layer with the [Viewport](class_viewport.md)'s canvas cull mask. For an easier way to change this value from a script, see [set_visibility_layer_bit()](class_canvasitem.md).

**Note:** A **CanvasItem** does not inherit its parents' visibility layers. This means that if a parent **CanvasItem** does not have all the same layers as its child, the child may not be visible even if both the parent and child have [visible](class_canvasitem.md) set to `true`. For example, if a parent has layer 1 and a child has layer 2, the child will not be visible in a [Viewport](class_viewport.md) with the canvas cull mask set to layer 1 or 2 (see [Viewport.canvas_cull_mask](class_viewport.md)). To ensure that both the parent and child are visible, the parent must have both layers 1 and 2, or the child must have [top_level](class_canvasitem.md) set to `true`.

----

[bool](class_bool.md) **visible** = `true` [🔗](class_canvasitem.md)

- |void| **set_visible**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_visible**()

If `true`, this **CanvasItem** may be drawn. Whether this **CanvasItem** is actually drawn depends on the visibility of all of its **CanvasItem** ancestors. In other words: this **CanvasItem** will be drawn when [is_visible_in_tree()](class_canvasitem.md) returns `true` and all **CanvasItem** ancestors share at least one [visibility_layer](class_canvasitem.md) with this **CanvasItem**.

**Note:** For controls that inherit [Popup](class_popup.md), the correct way to make them visible is to call one of the multiple `popup*()` functions instead.

----

[bool](class_bool.md) **y_sort_enabled** = `false` [🔗](class_canvasitem.md)

- |void| **set_y_sort_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_y_sort_enabled**()

If `true`, this and child **CanvasItem** nodes with a higher Y position are rendered in front of nodes with a lower Y position. If `false`, this and child **CanvasItem** nodes are rendered normally in scene tree order.

With Y-sorting enabled on a parent node ('A') but disabled on a child node ('B'), the child node ('B') is sorted but its children ('C1', 'C2', etc.) render together on the same Y position as the child node ('B'). This allows you to organize the render order of a scene without changing the scene tree.

Nodes sort relative to each other only if they are on the same [z_index](class_canvasitem.md).

**Note:** Y-sorting does **not** affect the order in which **CanvasItem** nodes are processed, or the way input events are handled. This is especially important to keep in mind for [Control](class_control.md) nodes.

----

[bool](class_bool.md) **z_as_relative** = `true` [🔗](class_canvasitem.md)

- |void| **set_z_as_relative**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_z_relative**()

If `true`, this node's final Z index is relative to its parent's Z index.

For example, if [z_index](class_canvasitem.md) is `2` and its parent's final Z index is `3`, then this node's final Z index will be `5` (`2 + 3`).

----

[int](class_int.md) **z_index** = `0` [🔗](class_canvasitem.md)

- |void| **set_z_index**(value\: [int](class_int.md))
- [int](class_int.md) **get_z_index**()

The order in which this node is drawn. A node with a higher Z index will display in front of others. Must be between [RenderingServer.CANVAS_ITEM_Z_MIN](class_renderingserver.md) and [RenderingServer.CANVAS_ITEM_Z_MAX](class_renderingserver.md) (inclusive).

**Note:** The Z index does **not** affect the order in which **CanvasItem** nodes are processed, or the way input events are handled. This is especially important to keep in mind for [Control](class_control.md) nodes.

----

## Method Descriptions

|void| **_draw**() |virtual| [🔗](class_canvasitem.md)

Called when **CanvasItem** has been requested to redraw (after [queue_redraw()](class_canvasitem.md) is called, either manually or by the engine).

Corresponds to the [NOTIFICATION_DRAW](class_canvasitem.md) notification in [Object._notification()](class_object.md).

----

|void| **draw_animation_slice**(animation_length\: [float](class_float.md), slice_begin\: [float](class_float.md), slice_end\: [float](class_float.md), offset\: [float](class_float.md) = 0.0) [🔗](class_canvasitem.md)

Subsequent drawing commands will be ignored unless they fall within the specified animation slice. This is a faster way to implement animations that loop on background rather than redrawing constantly.

----

|void| **draw_arc**(center\: [Vector2](class_vector2.md), radius\: [float](class_float.md), start_angle\: [float](class_float.md), end_angle\: [float](class_float.md), point_count\: [int](class_int.md), color\: [Color](class_color.md), width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) [🔗](class_canvasitem.md)

Draws an unfilled arc between the given angles with a uniform `color` and `width` and optional antialiasing (supported only for positive `width`). The larger the value of `point_count`, the smoother the curve. `center` is defined in local space. For elliptical arcs, see [draw_ellipse_arc()](class_canvasitem.md). See also [draw_circle()](class_canvasitem.md).

If `width` is negative, it will be ignored and the arc will be drawn using [RenderingServer.PRIMITIVE_LINE_STRIP](class_renderingserver.md). This means that when the CanvasItem is scaled, the arc will remain thin. If this behavior is not desired, then pass a positive `width` like `1.0`.

The arc is drawn from `start_angle` towards the value of `end_angle` so in clockwise direction if `start_angle < end_angle` and counter-clockwise otherwise. Passing the same angles but in reversed order will produce the same arc. If absolute difference of `start_angle` and `end_angle` is greater than [@GDScript.TAU](class_@gdscript.md) radians, then a full circle arc is drawn (i.e. arc will not overlap itself).

----

|void| **draw_char**(font\: [Font](class_font.md), pos\: [Vector2](class_vector2.md), char\: [String](class_string.md), font_size\: [int](class_int.md) = 16, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_canvasitem.md)

Draws a string first character using a custom font. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used. `pos` is defined in local space.

----

|void| **draw_char_outline**(font\: [Font](class_font.md), pos\: [Vector2](class_vector2.md), char\: [String](class_string.md), font_size\: [int](class_int.md) = 16, size\: [int](class_int.md) = -1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_canvasitem.md)

Draws a string first character outline using a custom font. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used. `pos` is defined in local space.

----

|void| **draw_circle**(position\: [Vector2](class_vector2.md), radius\: [float](class_float.md), color\: [Color](class_color.md), filled\: [bool](class_bool.md) = true, width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) [🔗](class_canvasitem.md)

Draws a circle, with `position` defined in local space. See also [draw_ellipse()](class_canvasitem.md), [draw_arc()](class_canvasitem.md), [draw_polyline()](class_canvasitem.md), and [draw_polygon()](class_canvasitem.md).

If `filled` is `true`, the circle will be filled with the `color` specified. If `filled` is `false`, the circle will be drawn as a stroke with the `color` and `width` specified.

If `width` is negative, then two-point primitives will be drawn instead of four-point ones. This means that when the CanvasItem is scaled, the lines will remain thin. If this behavior is not desired, then pass a positive `width` like `1.0`.

If `antialiased` is `true`, half transparent "feathers" will be attached to the boundary, making outlines smooth.

**Note:** `width` is only effective if `filled` is `false`.

----

|void| **draw_colored_polygon**(points\: [PackedVector2Array](class_packedvector2array.md), color\: [Color](class_color.md), uvs\: [PackedVector2Array](class_packedvector2array.md) = PackedVector2Array(), texture\: [Texture2D](class_texture2d.md) = null) [🔗](class_canvasitem.md)

Draws a colored polygon of any number of points, convex or concave. The points in the `points` array are defined in local space. Unlike [draw_polygon()](class_canvasitem.md), a single color must be specified for the whole polygon.

**Note:** If you frequently redraw the same polygon with a large number of vertices, consider pre-calculating the triangulation with [Geometry2D.triangulate_polygon()](class_geometry2d.md) and using [draw_mesh()](class_canvasitem.md), [draw_multimesh()](class_canvasitem.md), or [RenderingServer.canvas_item_add_triangle_array()](class_renderingserver.md).

**Note:** Styleboxes, textures, and meshes stored only inside local variables should **not** be used with this method in GDScript, because the drawing operation doesn't begin immediately once this method is called. In GDScript, when the function with the local variables ends, the local variables get destroyed before the rendering takes place.

----

|void| **draw_dashed_line**(from\: [Vector2](class_vector2.md), to\: [Vector2](class_vector2.md), color\: [Color](class_color.md), width\: [float](class_float.md) = -1.0, dash\: [float](class_float.md) = 2.0, aligned\: [bool](class_bool.md) = true, antialiased\: [bool](class_bool.md) = false) [🔗](class_canvasitem.md)

Draws a dashed line from a 2D point to another, with a given color and width. The `from` and `to` positions are defined in local space. See also [draw_line()](class_canvasitem.md), [draw_multiline()](class_canvasitem.md), and [draw_polyline()](class_canvasitem.md).

If `width` is negative, then two-point primitives will be drawn instead of four-point ones. This means that when the CanvasItem is scaled, the line parts will remain thin. If this behavior is not desired, then pass a positive `width` like `1.0`.

`dash` is the length of each dash in pixels, with the gap between each dash being the same length. If `aligned` is `true`, the length of the first and last dashes may be shortened or lengthened to allow the line to begin and end at the precise points defined by `from` and `to`. Both ends are always symmetrical when `aligned` is `true`. If `aligned` is `false`, all dashes will have the same length, but the line may appear incomplete at the end due to the dash length not dividing evenly into the line length. Only full dashes are drawn when `aligned` is `false`.

If `antialiased` is `true`, half transparent "feathers" will be attached to the boundary, making outlines smooth.

**Note:** `antialiased` is only effective if `width` is greater than `0.0`.

----

|void| **draw_ellipse**(position\: [Vector2](class_vector2.md), major\: [float](class_float.md), minor\: [float](class_float.md), color\: [Color](class_color.md), filled\: [bool](class_bool.md) = true, width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) [🔗](class_canvasitem.md)

Draws an ellipse with semi-major axis `major` and semi-minor axis `minor`. See also [draw_circle()](class_canvasitem.md), [draw_ellipse_arc()](class_canvasitem.md), [draw_polyline()](class_canvasitem.md), and [draw_polygon()](class_canvasitem.md).

If `filled` is `true`, the ellipse will be filled with the `color` specified. If `filled` is `false`, the ellipse will be drawn as a stroke with the `color` and `width` specified.

If `width` is negative, then two-point primitives will be drawn instead of four-point ones. This means that when the CanvasItem is scaled, the lines will remain thin. If this behavior is not desired, then pass a positive `width` like `1.0`.

If `antialiased` is `true`, half transparent "feathers" will be attached to the boundary, making outlines smooth.

**Note:** `width` is only effective if `filled` is `false`.

----

|void| **draw_ellipse_arc**(center\: [Vector2](class_vector2.md), major\: [float](class_float.md), minor\: [float](class_float.md), start_angle\: [float](class_float.md), end_angle\: [float](class_float.md), point_count\: [int](class_int.md), color\: [Color](class_color.md), width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) [🔗](class_canvasitem.md)

Draws an unfilled elliptical arc between the given angles with a uniform `color` and `width` and optional antialiasing (supported only for positive `width`). The larger the value of `point_count`, the smoother the curve. For circular arcs, see [draw_arc()](class_canvasitem.md). See also [draw_ellipse()](class_canvasitem.md).

If `width` is negative, it will be ignored and the arc will be drawn using [RenderingServer.PRIMITIVE_LINE_STRIP](class_renderingserver.md). This means that when the CanvasItem is scaled, the arc will remain thin. If this behavior is not desired, then pass a positive `width` like `1.0`.

The arc is drawn from `start_angle` towards the value of `end_angle` so in clockwise direction if `start_angle < end_angle` and counter-clockwise otherwise. Passing the same angles but in reversed order will produce the same arc. If absolute difference of `start_angle` and `end_angle` is greater than [@GDScript.TAU](class_@gdscript.md) radians, then a full ellipse is drawn (i.e. arc will not overlap itself).

----

|void| **draw_end_animation**() [🔗](class_canvasitem.md)

After submitting all animations slices via [draw_animation_slice()](class_canvasitem.md), this function can be used to revert drawing to its default state (all subsequent drawing commands will be visible). If you don't care about this particular use case, usage of this function after submitting the slices is not required.

----

|void| **draw_lcd_texture_rect_region**(texture\: [Texture2D](class_texture2d.md), rect\: [Rect2](class_rect2.md), src_rect\: [Rect2](class_rect2.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1)) [🔗](class_canvasitem.md)

Draws a textured rectangle region of the font texture with LCD subpixel anti-aliasing at a given position, optionally modulated by a color. The `rect` is defined in local space.

Texture is drawn using the following blend operation, blend mode of the [CanvasItemMaterial](class_canvasitemmaterial.md) is ignored:

```
dst.r = texture.r * modulate.r * modulate.a + dst.r * (1.0 - texture.r * modulate.a);
dst.g = texture.g * modulate.g * modulate.a + dst.g * (1.0 - texture.g * modulate.a);
dst.b = texture.b * modulate.b * modulate.a + dst.b * (1.0 - texture.b * modulate.a);
dst.a = modulate.a + dst.a * (1.0 - modulate.a);
```

**Note:** Styleboxes, textures, and meshes stored only inside local variables should **not** be used with this method in GDScript, because the drawing operation doesn't begin immediately once this method is called. In GDScript, when the function with the local variables ends, the local variables get destroyed before the rendering takes place.

----

|void| **draw_line**(from\: [Vector2](class_vector2.md), to\: [Vector2](class_vector2.md), color\: [Color](class_color.md), width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) [🔗](class_canvasitem.md)

Draws a line from a 2D point to another, with a given color and width. It can be optionally antialiased. The `from` and `to` positions are defined in local space. See also [draw_dashed_line()](class_canvasitem.md), [draw_multiline()](class_canvasitem.md), and [draw_polyline()](class_canvasitem.md).

If `width` is negative, then a two-point primitive will be drawn instead of a four-point one. This means that when the CanvasItem is scaled, the line will remain thin. If this behavior is not desired, then pass a positive `width` like `1.0`.

----

|void| **draw_mesh**(mesh\: [Mesh](class_mesh.md), texture\: [Texture2D](class_texture2d.md), transform\: [Transform2D](class_transform2d.md) = Transform2D(1, 0, 0, 1, 0, 0), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1)) [🔗](class_canvasitem.md)

Draws a [Mesh](class_mesh.md) in 2D, using the provided texture. See [MeshInstance2D](class_meshinstance2d.md) for related documentation. The `transform` is defined in local space.

**Note:** Styleboxes, textures, and meshes stored only inside local variables should **not** be used with this method in GDScript, because the drawing operation doesn't begin immediately once this method is called. In GDScript, when the function with the local variables ends, the local variables get destroyed before the rendering takes place.

----

|void| **draw_msdf_texture_rect_region**(texture\: [Texture2D](class_texture2d.md), rect\: [Rect2](class_rect2.md), src_rect\: [Rect2](class_rect2.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), outline\: [float](class_float.md) = 0.0, pixel_range\: [float](class_float.md) = 4.0, scale\: [float](class_float.md) = 1.0) [🔗](class_canvasitem.md)

Draws a textured rectangle region of the multichannel signed distance field texture at a given position, optionally modulated by a color. The `rect` is defined in local space. See [FontFile.multichannel_signed_distance_field](class_fontfile.md) for more information and caveats about MSDF font rendering.

If `outline` is positive, each alpha channel value of pixel in region is set to maximum value of true distance in the `outline` radius.

Value of the `pixel_range` should the same that was used during distance field texture generation.

**Note:** Styleboxes, textures, and meshes stored only inside local variables should **not** be used with this method in GDScript, because the drawing operation doesn't begin immediately once this method is called. In GDScript, when the function with the local variables ends, the local variables get destroyed before the rendering takes place.

----

|void| **draw_multiline**(points\: [PackedVector2Array](class_packedvector2array.md), color\: [Color](class_color.md), width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) [🔗](class_canvasitem.md)

Draws multiple disconnected lines with a uniform `width` and `color`. Each line is defined by two consecutive points from `points` array in local space, i.e. i-th segment consists of `points[2 * i]`, `points[2 * i + 1]` endpoints. When drawing large amounts of lines, this is faster than using individual [draw_line()](class_canvasitem.md) calls. To draw interconnected lines, use [draw_polyline()](class_canvasitem.md) instead.

If `width` is negative, then two-point primitives will be drawn instead of four-point ones. This means that when the CanvasItem is scaled, the lines will remain thin. If this behavior is not desired, then pass a positive `width` like `1.0`.

**Note:** `antialiased` is only effective if `width` is greater than `0.0`.

----

|void| **draw_multiline_colors**(points\: [PackedVector2Array](class_packedvector2array.md), colors\: [PackedColorArray](class_packedcolorarray.md), width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) [🔗](class_canvasitem.md)

Draws multiple disconnected lines with a uniform `width` and segment-by-segment coloring. Each segment is defined by two consecutive points from `points` array in local space and a corresponding color from `colors` array, i.e. i-th segment consists of `points[2 * i]`, `points[2 * i + 1]` endpoints and has `colors[i]` color. When drawing large amounts of lines, this is faster than using individual [draw_line()](class_canvasitem.md) calls. To draw interconnected lines, use [draw_polyline_colors()](class_canvasitem.md) instead.

If `width` is negative, then two-point primitives will be drawn instead of four-point ones. This means that when the CanvasItem is scaled, the lines will remain thin. If this behavior is not desired, then pass a positive `width` like `1.0`.

**Note:** `antialiased` is only effective if `width` is greater than `0.0`.

----

|void| **draw_multiline_string**(font\: [Font](class_font.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, max_lines\: [int](class_int.md) = -1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), brk_flags\: |bitfield|\[[LineBreakFlag](class_textserver.md)\] = 3, justification_flags\: |bitfield|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_canvasitem.md)

Breaks `text` into lines and draws it using the specified `font` at the `pos` in local space. `pos.x` indicates the left side of the column of text (including the full `width` even if the text is narrower, and regardless of `alignment`); `pos.y` indicates the vertical position of the baseline of the first line of text. The text will have its color multiplied by `modulate`. If `width` is greater than or equal to 0, the text will be clipped if it exceeds the specified width. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

|void| **draw_multiline_string_outline**(font\: [Font](class_font.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, max_lines\: [int](class_int.md) = -1, size\: [int](class_int.md) = 1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), brk_flags\: |bitfield|\[[LineBreakFlag](class_textserver.md)\] = 3, justification_flags\: |bitfield|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_canvasitem.md)

Breaks `text` to the lines and draws text outline using the specified `font` at the `pos` in local space (top-left corner). The text will have its color multiplied by `modulate`. If `width` is greater than or equal to 0, the text will be clipped if it exceeds the specified width. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

|void| **draw_multimesh**(multimesh\: [MultiMesh](class_multimesh.md), texture\: [Texture2D](class_texture2d.md)) [🔗](class_canvasitem.md)

Draws a [MultiMesh](class_multimesh.md) in 2D with the provided texture. See [MultiMeshInstance2D](class_multimeshinstance2d.md) for related documentation.

**Note:** Styleboxes, textures, and meshes stored only inside local variables should **not** be used with this method in GDScript, because the drawing operation doesn't begin immediately once this method is called. In GDScript, when the function with the local variables ends, the local variables get destroyed before the rendering takes place.

----

|void| **draw_polygon**(points\: [PackedVector2Array](class_packedvector2array.md), colors\: [PackedColorArray](class_packedcolorarray.md), uvs\: [PackedVector2Array](class_packedvector2array.md) = PackedVector2Array(), texture\: [Texture2D](class_texture2d.md) = null) [🔗](class_canvasitem.md)

Draws a solid polygon of any number of points, convex or concave. Unlike [draw_colored_polygon()](class_canvasitem.md), each point's color can be changed individually. The `points` array is defined in local space. See also [draw_polyline()](class_canvasitem.md) and [draw_polyline_colors()](class_canvasitem.md). If you need more flexibility (such as being able to use bones), use [RenderingServer.canvas_item_add_triangle_array()](class_renderingserver.md) instead.

**Note:** If you frequently redraw the same polygon with a large number of vertices, consider pre-calculating the triangulation with [Geometry2D.triangulate_polygon()](class_geometry2d.md) and using [draw_mesh()](class_canvasitem.md), [draw_multimesh()](class_canvasitem.md), or [RenderingServer.canvas_item_add_triangle_array()](class_renderingserver.md).

**Note:** Styleboxes, textures, and meshes stored only inside local variables should **not** be used with this method in GDScript, because the drawing operation doesn't begin immediately once this method is called. In GDScript, when the function with the local variables ends, the local variables get destroyed before the rendering takes place.

----

|void| **draw_polyline**(points\: [PackedVector2Array](class_packedvector2array.md), color\: [Color](class_color.md), width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) [🔗](class_canvasitem.md)

Draws interconnected line segments with a uniform `color` and `width` and optional antialiasing (supported only for positive `width`). The `points` array is defined in local space. When drawing large amounts of lines, this is faster than using individual [draw_line()](class_canvasitem.md) calls. To draw disconnected lines, use [draw_multiline()](class_canvasitem.md) instead. See also [draw_polygon()](class_canvasitem.md).

If `width` is negative, it will be ignored and the polyline will be drawn using [RenderingServer.PRIMITIVE_LINE_STRIP](class_renderingserver.md). This means that when the CanvasItem is scaled, the polyline will remain thin. If this behavior is not desired, then pass a positive `width` like `1.0`.

----

|void| **draw_polyline_colors**(points\: [PackedVector2Array](class_packedvector2array.md), colors\: [PackedColorArray](class_packedcolorarray.md), width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) [🔗](class_canvasitem.md)

Draws interconnected line segments with a uniform `width`, point-by-point coloring, and optional antialiasing (supported only for positive `width`). Colors assigned to line points match by index between `points` and `colors`, i.e. each line segment is filled with a gradient between the colors of the endpoints. The `points` array is defined in local space. When drawing large amounts of lines, this is faster than using individual [draw_line()](class_canvasitem.md) calls. To draw disconnected lines, use [draw_multiline_colors()](class_canvasitem.md) instead. See also [draw_polygon()](class_canvasitem.md).

If `width` is negative, it will be ignored and the polyline will be drawn using [RenderingServer.PRIMITIVE_LINE_STRIP](class_renderingserver.md). This means that when the CanvasItem is scaled, the polyline will remain thin. If this behavior is not desired, then pass a positive `width` like `1.0`.

----

|void| **draw_primitive**(points\: [PackedVector2Array](class_packedvector2array.md), colors\: [PackedColorArray](class_packedcolorarray.md), uvs\: [PackedVector2Array](class_packedvector2array.md), texture\: [Texture2D](class_texture2d.md) = null) [🔗](class_canvasitem.md)

Draws a custom primitive. 1 point for a point, 2 points for a line, 3 points for a triangle, and 4 points for a quad. If 0 points or more than 4 points are specified, nothing will be drawn and an error message will be printed. The `points` array is defined in local space. See also [draw_line()](class_canvasitem.md), [draw_polyline()](class_canvasitem.md), [draw_polygon()](class_canvasitem.md), and [draw_rect()](class_canvasitem.md).

**Note:** Styleboxes, textures, and meshes stored only inside local variables should **not** be used with this method in GDScript, because the drawing operation doesn't begin immediately once this method is called. In GDScript, when the function with the local variables ends, the local variables get destroyed before the rendering takes place.

----

|void| **draw_rect**(rect\: [Rect2](class_rect2.md), color\: [Color](class_color.md), filled\: [bool](class_bool.md) = true, width\: [float](class_float.md) = -1.0, antialiased\: [bool](class_bool.md) = false) [🔗](class_canvasitem.md)

Draws a rectangle. If `filled` is `true`, the rectangle will be filled with the `color` specified. If `filled` is `false`, the rectangle will be drawn as a stroke with the `color` and `width` specified. The `rect` is specified in local space. See also [draw_texture_rect()](class_canvasitem.md).

If `width` is negative, then two-point primitives will be drawn instead of four-point ones. This means that when the CanvasItem is scaled, the lines will remain thin. If this behavior is not desired, then pass a positive `width` like `1.0`.

If `antialiased` is `true`, half transparent "feathers" will be attached to the boundary, making outlines smooth.

**Note:** `width` is only effective if `filled` is `false`.

**Note:** Unfilled rectangles drawn with a negative `width` may not display perfectly. For example, corners may be missing or brighter due to overlapping lines (for a translucent `color`).

----

|void| **draw_set_transform**(position\: [Vector2](class_vector2.md), rotation\: [float](class_float.md) = 0.0, scale\: [Vector2](class_vector2.md) = Vector2(1, 1)) [🔗](class_canvasitem.md)

Sets a custom local transform for drawing via components. Anything drawn afterwards will be transformed by this.

**Note:** [FontFile.oversampling](class_fontfile.md) does *not* take `scale` into account. This means that scaling up/down will cause bitmap fonts and rasterized (non-MSDF) dynamic fonts to appear blurry or pixelated. To ensure text remains crisp regardless of scale, you can enable MSDF font rendering by enabling [ProjectSettings.gui/theme/default_font_multichannel_signed_distance_field](class_projectsettings.md) (applies to the default project font only), or enabling **Multichannel Signed Distance Field** in the import options of a DynamicFont for custom fonts. On system fonts, [SystemFont.multichannel_signed_distance_field](class_systemfont.md) can be enabled in the inspector.

----

|void| **draw_set_transform_matrix**(xform\: [Transform2D](class_transform2d.md)) [🔗](class_canvasitem.md)

Sets a custom local transform for drawing via matrix. Anything drawn afterwards will be transformed by this.

----

|void| **draw_string**(font\: [Font](class_font.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), justification_flags\: |bitfield|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_canvasitem.md)

Draws `text` using the specified `font` at the `pos` in local space (bottom-left corner using the baseline of the font). The text will have its color multiplied by `modulate`. If `width` is greater than or equal to 0, the text will be clipped if it exceeds the specified width. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

**Example:** Draw "Hello world", using the project's default font:

```gdscript
draw_string(ThemeDB.fallback_font, Vector2(64, 64), "Hello world", HORIZONTAL_ALIGNMENT_LEFT, -1, ThemeDB.fallback_font_size)
```

```csharp
DrawString(ThemeDB.FallbackFont, new Vector2(64, 64), "Hello world", HorizontalAlignment.Left, -1, ThemeDB.FallbackFontSize);
```

See also [Font.draw_string()](class_font.md).

----

|void| **draw_string_outline**(font\: [Font](class_font.md), pos\: [Vector2](class_vector2.md), text\: [String](class_string.md), alignment\: [HorizontalAlignment](class_@globalscope.md) = 0, width\: [float](class_float.md) = -1, font_size\: [int](class_int.md) = 16, size\: [int](class_int.md) = 1, modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), justification_flags\: |bitfield|\[[JustificationFlag](class_textserver.md)\] = 3, direction\: [Direction](class_textserver.md) = 0, orientation\: [Orientation](class_textserver.md) = 0, oversampling\: [float](class_float.md) = 0.0) |const| [🔗](class_canvasitem.md)

Draws `text` outline using the specified `font` at the `pos` in local space (bottom-left corner using the baseline of the font). The text will have its color multiplied by `modulate`. If `width` is greater than or equal to 0, the text will be clipped if it exceeds the specified width. If `oversampling` is greater than zero, it is used as font oversampling factor, otherwise viewport oversampling settings are used.

----

|void| **draw_style_box**(style_box\: [StyleBox](class_stylebox.md), rect\: [Rect2](class_rect2.md)) [🔗](class_canvasitem.md)

Draws a styled rectangle. The `rect` is defined in local space.

**Note:** Styleboxes, textures, and meshes stored only inside local variables should **not** be used with this method in GDScript, because the drawing operation doesn't begin immediately once this method is called. In GDScript, when the function with the local variables ends, the local variables get destroyed before the rendering takes place.

----

|void| **draw_texture**(texture\: [Texture2D](class_texture2d.md), position\: [Vector2](class_vector2.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1)) [🔗](class_canvasitem.md)

Draws a texture at a given position. The `position` is defined in local space.

**Note:** Styleboxes, textures, and meshes stored only inside local variables should **not** be used with this method in GDScript, because the drawing operation doesn't begin immediately once this method is called. In GDScript, when the function with the local variables ends, the local variables get destroyed before the rendering takes place.

----

|void| **draw_texture_rect**(texture\: [Texture2D](class_texture2d.md), rect\: [Rect2](class_rect2.md), tile\: [bool](class_bool.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), transpose\: [bool](class_bool.md) = false) [🔗](class_canvasitem.md)

Draws a textured rectangle at a given position, optionally modulated by a color. The `rect` is defined in local space. If `transpose` is `true`, the texture will have its X and Y coordinates swapped. See also [draw_rect()](class_canvasitem.md) and [draw_texture_rect_region()](class_canvasitem.md).

**Note:** Styleboxes, textures, and meshes stored only inside local variables should **not** be used with this method in GDScript, because the drawing operation doesn't begin immediately once this method is called. In GDScript, when the function with the local variables ends, the local variables get destroyed before the rendering takes place.

----

|void| **draw_texture_rect_region**(texture\: [Texture2D](class_texture2d.md), rect\: [Rect2](class_rect2.md), src_rect\: [Rect2](class_rect2.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), transpose\: [bool](class_bool.md) = false, clip_uv\: [bool](class_bool.md) = true) [🔗](class_canvasitem.md)

Draws a textured rectangle from a texture's region (specified by `src_rect`) at a given position in local space, optionally modulated by a color. If `transpose` is `true`, the texture will have its X and Y coordinates swapped. See also [draw_texture_rect()](class_canvasitem.md).

**Note:** Styleboxes, textures, and meshes stored only inside local variables should **not** be used with this method in GDScript, because the drawing operation doesn't begin immediately once this method is called. In GDScript, when the function with the local variables ends, the local variables get destroyed before the rendering takes place.

----

|void| **force_update_transform**() [🔗](class_canvasitem.md)

Forces the node's transform to update. Fails if the node is not inside the tree. See also [get_transform()](class_canvasitem.md).

**Note:** For performance reasons, transform changes are usually accumulated and applied *once* at the end of the frame. The update propagates through **CanvasItem** children, as well. Therefore, use this method only when you need an up-to-date transform (such as during physics operations).

----

[RID](class_rid.md) **get_canvas**() |const| [🔗](class_canvasitem.md)

Returns the [RID](class_rid.md) of the [World2D](class_world2d.md) canvas where this node is registered to, used by the [RenderingServer](class_renderingserver.md).

----

[RID](class_rid.md) **get_canvas_item**() |const| [🔗](class_canvasitem.md)

Returns the internal canvas item [RID](class_rid.md) used by the [RenderingServer](class_renderingserver.md) for this node.

----

[CanvasLayer](class_canvaslayer.md) **get_canvas_layer_node**() |const| [🔗](class_canvasitem.md)

Returns the [CanvasLayer](class_canvaslayer.md) that contains this node, or `null` if the node is not in any [CanvasLayer](class_canvaslayer.md).

----

[Transform2D](class_transform2d.md) **get_canvas_transform**() |const| [🔗](class_canvasitem.md)

Returns the transform of this node, converted from its registered canvas's coordinate system to its viewport's coordinate system. See also [Node.get_viewport()](class_node.md).

----

[Vector2](class_vector2.md) **get_global_mouse_position**() |const| [🔗](class_canvasitem.md)

Returns mouse cursor's global position relative to the [CanvasLayer](class_canvaslayer.md) that contains this node.

**Note:** For screen-space coordinates (e.g. when using a non-embedded [Popup](class_popup.md)), you can use [DisplayServer.mouse_get_position()](class_displayserver.md).

----

[Transform2D](class_transform2d.md) **get_global_transform**() |const| [🔗](class_canvasitem.md)

Returns the global transform matrix of this item, i.e. the combined transform up to the topmost **CanvasItem** node. The topmost item is a **CanvasItem** that either has no parent, has non-**CanvasItem** parent or it has [top_level](class_canvasitem.md) enabled.

----

[Transform2D](class_transform2d.md) **get_global_transform_with_canvas**() |const| [🔗](class_canvasitem.md)

Returns the transform from the local coordinate system of this **CanvasItem** to the [Viewport](class_viewport.md)'s coordinate system.

----

[Variant](class_variant.md) **get_instance_shader_parameter**(name\: [StringName](class_stringname.md)) |const| [🔗](class_canvasitem.md)

Get the value of a shader parameter as set on this instance.

----

[Vector2](class_vector2.md) **get_local_mouse_position**() |const| [🔗](class_canvasitem.md)

Returns the mouse's position in this **CanvasItem** using the local coordinate system of this **CanvasItem**.

----

[Transform2D](class_transform2d.md) **get_screen_transform**() |const| [🔗](class_canvasitem.md)

Returns the transform of this **CanvasItem** in global screen coordinates (i.e. taking window position into account). Mostly useful for editor plugins.

Equivalent to [get_global_transform_with_canvas()](class_canvasitem.md) if the window is embedded (see [Viewport.gui_embed_subwindows](class_viewport.md)).

----

[Transform2D](class_transform2d.md) **get_transform**() |const| [🔗](class_canvasitem.md)

Returns the transform matrix of this **CanvasItem**.

----

[Rect2](class_rect2.md) **get_viewport_rect**() |const| [🔗](class_canvasitem.md)

Returns this node's viewport boundaries as a [Rect2](class_rect2.md). See also [Node.get_viewport()](class_node.md).

----

[Transform2D](class_transform2d.md) **get_viewport_transform**() |const| [🔗](class_canvasitem.md)

Returns the transform of this node, converted from its registered canvas's coordinate system to its viewport embedder's coordinate system. See also [Viewport.get_final_transform()](class_viewport.md) and [Node.get_viewport()](class_node.md).

----

[bool](class_bool.md) **get_visibility_layer_bit**(layer\: [int](class_int.md)) |const| [🔗](class_canvasitem.md)

Returns `true` if the layer at the given index is set in [visibility_layer](class_canvasitem.md).

----

[World2D](class_world2d.md) **get_world_2d**() |const| [🔗](class_canvasitem.md)

Returns the [World2D](class_world2d.md) this node is registered to.

Usually, this is the same as this node's viewport (see [Node.get_viewport()](class_node.md) and [Viewport.find_world_2d()](class_viewport.md)).

----

|void| **hide**() [🔗](class_canvasitem.md)

Hide the **CanvasItem** if it's currently visible. This is equivalent to setting [visible](class_canvasitem.md) to `false`.

----

[bool](class_bool.md) **is_local_transform_notification_enabled**() |const| [🔗](class_canvasitem.md)

Returns `true` if the node receives [NOTIFICATION_LOCAL_TRANSFORM_CHANGED](class_canvasitem.md) whenever its local transform changes. This is enabled with [set_notify_local_transform()](class_canvasitem.md).

----

[bool](class_bool.md) **is_transform_notification_enabled**() |const| [🔗](class_canvasitem.md)

Returns `true` if the node receives [NOTIFICATION_TRANSFORM_CHANGED](class_canvasitem.md) whenever its global transform changes. This is enabled with [set_notify_transform()](class_canvasitem.md).

----

[bool](class_bool.md) **is_visible_in_tree**() |const| [🔗](class_canvasitem.md)

Returns `true` if the node is present in the [SceneTree](class_scenetree.md), its [visible](class_canvasitem.md) property is `true` and all its ancestors are also visible. If any ancestor is hidden, this node will not be visible in the scene tree, and is therefore not drawn (see [_draw()](class_canvasitem.md)).

Visibility is checked only in parent nodes that inherit from **CanvasItem**, [CanvasLayer](class_canvaslayer.md), and [Window](class_window.md). If the parent is of any other type (such as [Node](class_node.md), [AnimationPlayer](class_animationplayer.md), or [Node3D](class_node3d.md)), it is assumed to be visible.

**Note:** This method does not take [visibility_layer](class_canvasitem.md) into account, so even if this method returns `true`, the node might end up not being rendered.

----

[Vector2](class_vector2.md) **make_canvas_position_local**(viewport_point\: [Vector2](class_vector2.md)) |const| [🔗](class_canvasitem.md)

Transforms `viewport_point` from the viewport's coordinates to this node's local coordinates.

For the opposite operation, use [get_global_transform_with_canvas()](class_canvasitem.md).

```
var viewport_point = get_global_transform_with_canvas() * local_point
```

----

[InputEvent](class_inputevent.md) **make_input_local**(event\: [InputEvent](class_inputevent.md)) |const| [🔗](class_canvasitem.md)

Returns a copy of the given `event` with its coordinates converted from global space to this **CanvasItem**'s local space. If not possible, returns the same [InputEvent](class_inputevent.md) unchanged.

----

|void| **move_to_front**() [🔗](class_canvasitem.md)

Moves this node below its siblings, usually causing the node to draw on top of its siblings. Does nothing if this node does not have a parent. See also [Node.move_child()](class_node.md).

----

|void| **queue_redraw**() [🔗](class_canvasitem.md)

Queues the **CanvasItem** to redraw. During idle time, if **CanvasItem** is visible, [NOTIFICATION_DRAW](class_canvasitem.md) is sent and [_draw()](class_canvasitem.md) is called. This only occurs **once** per frame, even if this method has been called multiple times.

----

|void| **set_instance_shader_parameter**(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_canvasitem.md)

Set the value of a shader uniform for this instance only ([per-instance uniform](../tutorials/shaders/shader_reference/shading_language.html#per-instance-uniforms)). See also [ShaderMaterial.set_shader_parameter()](class_shadermaterial.md) to assign a uniform on all instances using the same [ShaderMaterial](class_shadermaterial.md).

**Note:** For a shader uniform to be assignable on a per-instance basis, it *must* be defined with `instance uniform ...` rather than `uniform ...` in the shader code.

**Note:** `name` is case-sensitive and must match the name of the uniform in the code exactly (not the capitalized name in the inspector).

----

|void| **set_notify_local_transform**(enable\: [bool](class_bool.md)) [🔗](class_canvasitem.md)

If `true`, the node will receive [NOTIFICATION_LOCAL_TRANSFORM_CHANGED](class_canvasitem.md) whenever its local transform changes.

**Note:** Many canvas items such as [Bone2D](class_bone2d.md) or [CollisionShape2D](class_collisionshape2d.md) automatically enable this in order to function correctly.

----

|void| **set_notify_transform**(enable\: [bool](class_bool.md)) [🔗](class_canvasitem.md)

If `true`, the node will receive [NOTIFICATION_TRANSFORM_CHANGED](class_canvasitem.md) whenever its global transform changes.

**Note:** Many canvas items such as [Camera2D](class_camera2d.md) or [Light2D](class_light2d.md) automatically enable this in order to function correctly.

----

|void| **set_visibility_layer_bit**(layer\: [int](class_int.md), enabled\: [bool](class_bool.md)) [🔗](class_canvasitem.md)

Set/clear individual bits on the rendering visibility layer (`layer` is between `0` and `31`). This simplifies editing this **CanvasItem**'s visibility layer compared to assigning the [visibility_layer](class_canvasitem.md) property directly.

----

|void| **show**() [🔗](class_canvasitem.md)

Show the **CanvasItem** if it's currently hidden. This is equivalent to setting [visible](class_canvasitem.md) to `true`.

**Note:** For controls that inherit [Popup](class_popup.md), the correct way to make them visible is to call one of the multiple `popup*()` functions instead.
