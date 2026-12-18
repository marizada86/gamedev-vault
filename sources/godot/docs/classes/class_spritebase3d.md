---
title: "SpriteBase3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_spritebase3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_spritebase3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_spritebase3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 343fc083fa59f6c0096c49c5c107a59fd21e3f6c288c1f78c532e13243c039f6
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SpriteBase3D

**Inherits:** [GeometryInstance3D](class_geometryinstance3d.md) **<** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [AnimatedSprite3D](class_animatedsprite3d.md), [Sprite3D](class_sprite3d.md)

2D sprite node in 3D environment.

## Description

A node that displays 2D texture information in a 3D environment. See also [Sprite3D](class_sprite3d.md) where many other properties are defined.

## Properties

| [float](class_float.md) | [alpha_antialiasing_edge](class_spritebase3d.md) | `0.0` |
| --- | --- | --- |
| [AlphaAntiAliasing](class_basematerial3d.md) | [alpha_antialiasing_mode](class_spritebase3d.md) | `0` |
| [AlphaCutMode](class_spritebase3d.md) | [alpha_cut](class_spritebase3d.md) | `0` |
| [float](class_float.md) | [alpha_hash_scale](class_spritebase3d.md) | `1.0` |
| [float](class_float.md) | [alpha_scissor_threshold](class_spritebase3d.md) | `0.5` |
| [Axis](class_vector3.md) | [axis](class_spritebase3d.md) | `2` |
| [BillboardMode](class_basematerial3d.md) | [billboard](class_spritebase3d.md) | `0` |
| [bool](class_bool.md) | [centered](class_spritebase3d.md) | `true` |
| [bool](class_bool.md) | [double_sided](class_spritebase3d.md) | `true` |
| [bool](class_bool.md) | [fixed_size](class_spritebase3d.md) | `false` |
| [bool](class_bool.md) | [flip_h](class_spritebase3d.md) | `false` |
| [bool](class_bool.md) | [flip_v](class_spritebase3d.md) | `false` |
| [Color](class_color.md) | [modulate](class_spritebase3d.md) | `Color(1, 1, 1, 1)` |
| [bool](class_bool.md) | [no_depth_test](class_spritebase3d.md) | `false` |
| [Vector2](class_vector2.md) | [offset](class_spritebase3d.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [pixel_size](class_spritebase3d.md) | `0.01` |
| [int](class_int.md) | [render_priority](class_spritebase3d.md) | `0` |
| [bool](class_bool.md) | [shaded](class_spritebase3d.md) | `false` |
| [TextureFilter](class_basematerial3d.md) | [texture_filter](class_spritebase3d.md) | `3` |
| [bool](class_bool.md) | [transparent](class_spritebase3d.md) | `true` |

## Methods

| [TriangleMesh](class_trianglemesh.md) | [generate_triangle_mesh](class_spritebase3d.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [get_draw_flag](class_spritebase3d.md)(flag\: [DrawFlags](class_spritebase3d.md)) \|const\| |
| [Rect2](class_rect2.md) | [get_item_rect](class_spritebase3d.md)() \|const\| |
| \|void\| | [set_draw_flag](class_spritebase3d.md)(flag\: [DrawFlags](class_spritebase3d.md), enabled\: [bool](class_bool.md)) |

----

## Enumerations

enum **DrawFlags**: [🔗](class_spritebase3d.md)

[DrawFlags](class_spritebase3d.md) **FLAG_TRANSPARENT** = `0`

If set, the texture's transparency and the opacity are used to make those parts of the sprite invisible.

[DrawFlags](class_spritebase3d.md) **FLAG_SHADED** = `1`

If set, lights in the environment affect the sprite.

[DrawFlags](class_spritebase3d.md) **FLAG_DOUBLE_SIDED** = `2`

If set, texture can be seen from the back as well. If not, the texture is invisible when looking at it from behind.

[DrawFlags](class_spritebase3d.md) **FLAG_DISABLE_DEPTH_TEST** = `3`

Disables the depth test, so this object is drawn on top of all others. However, objects drawn after it in the draw order may cover it.

[DrawFlags](class_spritebase3d.md) **FLAG_FIXED_SIZE** = `4`

Label is scaled by depth so that it always appears the same size on screen.

[DrawFlags](class_spritebase3d.md) **FLAG_MAX** = `5`

Represents the size of the [DrawFlags](class_spritebase3d.md) enum.

----

enum **AlphaCutMode**: [🔗](class_spritebase3d.md)

[AlphaCutMode](class_spritebase3d.md) **ALPHA_CUT_DISABLED** = `0`

This mode performs standard alpha blending. It can display translucent areas, but transparency sorting issues may be visible when multiple transparent materials are overlapping.

[AlphaCutMode](class_spritebase3d.md) **ALPHA_CUT_DISCARD** = `1`

This mode only allows fully transparent or fully opaque pixels. Harsh edges will be visible unless some form of screen-space antialiasing is enabled (see [ProjectSettings.rendering/anti_aliasing/quality/screen_space_aa](class_projectsettings.md)). On the bright side, this mode doesn't suffer from transparency sorting issues when multiple transparent materials are overlapping. This mode is also known as *alpha testing* or *1-bit transparency*.

[AlphaCutMode](class_spritebase3d.md) **ALPHA_CUT_OPAQUE_PREPASS** = `2`

This mode draws fully opaque pixels in the depth prepass. This is slower than [ALPHA_CUT_DISABLED](class_spritebase3d.md) or [ALPHA_CUT_DISCARD](class_spritebase3d.md), but it allows displaying translucent areas and smooth edges while using proper sorting.

[AlphaCutMode](class_spritebase3d.md) **ALPHA_CUT_HASH** = `3`

This mode draws cuts off all values below a spatially-deterministic threshold, the rest will remain opaque.

----

## Property Descriptions

[float](class_float.md) **alpha_antialiasing_edge** = `0.0` [🔗](class_spritebase3d.md)

- |void| **set_alpha_antialiasing_edge**(value\: [float](class_float.md))
- [float](class_float.md) **get_alpha_antialiasing_edge**()

Threshold at which antialiasing will be applied on the alpha channel.

----

[AlphaAntiAliasing](class_basematerial3d.md) **alpha_antialiasing_mode** = `0` [🔗](class_spritebase3d.md)

- |void| **set_alpha_antialiasing**(value\: [AlphaAntiAliasing](class_basematerial3d.md))
- [AlphaAntiAliasing](class_basematerial3d.md) **get_alpha_antialiasing**()

The type of alpha antialiasing to apply.

----

[AlphaCutMode](class_spritebase3d.md) **alpha_cut** = `0` [🔗](class_spritebase3d.md)

- |void| **set_alpha_cut_mode**(value\: [AlphaCutMode](class_spritebase3d.md))
- [AlphaCutMode](class_spritebase3d.md) **get_alpha_cut_mode**()

The alpha cutting mode to use for the sprite.

----

[float](class_float.md) **alpha_hash_scale** = `1.0` [🔗](class_spritebase3d.md)

- |void| **set_alpha_hash_scale**(value\: [float](class_float.md))
- [float](class_float.md) **get_alpha_hash_scale**()

The hashing scale for Alpha Hash. Recommended values between `0` and `2`.

----

[float](class_float.md) **alpha_scissor_threshold** = `0.5` [🔗](class_spritebase3d.md)

- |void| **set_alpha_scissor_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_alpha_scissor_threshold**()

Threshold at which the alpha scissor will discard values.

----

[Axis](class_vector3.md) **axis** = `2` [🔗](class_spritebase3d.md)

- |void| **set_axis**(value\: [Axis](class_vector3.md))
- [Axis](class_vector3.md) **get_axis**()

The direction in which the front of the texture faces.

----

[BillboardMode](class_basematerial3d.md) **billboard** = `0` [🔗](class_spritebase3d.md)

- |void| **set_billboard_mode**(value\: [BillboardMode](class_basematerial3d.md))
- [BillboardMode](class_basematerial3d.md) **get_billboard_mode**()

The billboard mode to use for the sprite.

**Note:** When billboarding is enabled and the material also casts shadows, billboards will face **the** camera in the scene when rendering shadows. In scenes with multiple cameras, the intended shadow cannot be determined and this will result in undefined behavior. See [GitHub Pull Request #72638](https://github.com/godotengine/godot/pull/72638) for details.

----

[bool](class_bool.md) **centered** = `true` [🔗](class_spritebase3d.md)

- |void| **set_centered**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_centered**()

If `true`, texture will be centered.

----

[bool](class_bool.md) **double_sided** = `true` [🔗](class_spritebase3d.md)

- |void| **set_draw_flag**(flag\: [DrawFlags](class_spritebase3d.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_draw_flag**(flag\: [DrawFlags](class_spritebase3d.md)) |const|

If `true`, texture can be seen from the back as well, if `false`, it is invisible when looking at it from behind.

----

[bool](class_bool.md) **fixed_size** = `false` [🔗](class_spritebase3d.md)

- |void| **set_draw_flag**(flag\: [DrawFlags](class_spritebase3d.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_draw_flag**(flag\: [DrawFlags](class_spritebase3d.md)) |const|

If `true`, the texture is rendered at the same size regardless of distance. The texture's size on screen is the same as if the camera was `1.0` units away from the texture's origin, regardless of the actual distance from the camera. The [Camera3D](class_camera3d.md)'s field of view (or [Camera3D.size](class_camera3d.md) when in orthogonal/frustum mode) still affects the size the sprite is drawn at.

----

[bool](class_bool.md) **flip_h** = `false` [🔗](class_spritebase3d.md)

- |void| **set_flip_h**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_flipped_h**()

If `true`, texture is flipped horizontally.

----

[bool](class_bool.md) **flip_v** = `false` [🔗](class_spritebase3d.md)

- |void| **set_flip_v**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_flipped_v**()

If `true`, texture is flipped vertically.

----

[Color](class_color.md) **modulate** = `Color(1, 1, 1, 1)` [🔗](class_spritebase3d.md)

- |void| **set_modulate**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_modulate**()

A color value used to *multiply* the texture's colors. Can be used for mood-coloring or to simulate the color of ambient light.

**Note:** Unlike [CanvasItem.modulate](class_canvasitem.md) for 2D, colors with values above `1.0` (overbright) are not supported.

**Note:** If a [GeometryInstance3D.material_override](class_geometryinstance3d.md) is defined on the **SpriteBase3D**, the material override must be configured to take vertex colors into account for albedo. Otherwise, the color defined in [modulate](class_spritebase3d.md) will be ignored. For a [BaseMaterial3D](class_basematerial3d.md), [BaseMaterial3D.vertex_color_use_as_albedo](class_basematerial3d.md) must be `true`. For a [ShaderMaterial](class_shadermaterial.md), `ALBEDO *= COLOR.rgb;` must be inserted in the shader's `fragment()` function.

----

[bool](class_bool.md) **no_depth_test** = `false` [🔗](class_spritebase3d.md)

- |void| **set_draw_flag**(flag\: [DrawFlags](class_spritebase3d.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_draw_flag**(flag\: [DrawFlags](class_spritebase3d.md)) |const|

If `true`, depth testing is disabled and the object will be drawn in render order.

----

[Vector2](class_vector2.md) **offset** = `Vector2(0, 0)` [🔗](class_spritebase3d.md)

- |void| **set_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_offset**()

The texture's drawing offset.

**Note:** When you increase [offset](class_spritebase3d.md).y in Sprite3D, the sprite moves upward in world space (i.e., +Y is up).

----

[float](class_float.md) **pixel_size** = `0.01` [🔗](class_spritebase3d.md)

- |void| **set_pixel_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_pixel_size**()

The size of one pixel's width on the sprite to scale it in 3D.

----

[int](class_int.md) **render_priority** = `0` [🔗](class_spritebase3d.md)

- |void| **set_render_priority**(value\: [int](class_int.md))
- [int](class_int.md) **get_render_priority**()

Sets the render priority for the sprite. Higher priority objects will be sorted in front of lower priority objects.

**Note:** This only applies if [alpha_cut](class_spritebase3d.md) is set to [ALPHA_CUT_DISABLED](class_spritebase3d.md) (default value).

**Note:** This only applies to sorting of transparent objects. This will not impact how transparent objects are sorted relative to opaque objects. This is because opaque objects are not sorted, while transparent objects are sorted from back to front (subject to priority).

----

[bool](class_bool.md) **shaded** = `false` [🔗](class_spritebase3d.md)

- |void| **set_draw_flag**(flag\: [DrawFlags](class_spritebase3d.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_draw_flag**(flag\: [DrawFlags](class_spritebase3d.md)) |const|

If `true`, the [Light3D](class_light3d.md) in the [Environment](class_environment.md) has effects on the sprite.

----

[TextureFilter](class_basematerial3d.md) **texture_filter** = `3` [🔗](class_spritebase3d.md)

- |void| **set_texture_filter**(value\: [TextureFilter](class_basematerial3d.md))
- [TextureFilter](class_basematerial3d.md) **get_texture_filter**()

Filter flags for the texture.

**Note:** Linear filtering may cause artifacts around the edges, which are especially noticeable on opaque textures. To prevent this, use textures with transparent or identical colors around the edges.

----

[bool](class_bool.md) **transparent** = `true` [🔗](class_spritebase3d.md)

- |void| **set_draw_flag**(flag\: [DrawFlags](class_spritebase3d.md), enabled\: [bool](class_bool.md))
- [bool](class_bool.md) **get_draw_flag**(flag\: [DrawFlags](class_spritebase3d.md)) |const|

If `true`, the texture's transparency and the opacity are used to make those parts of the sprite invisible.

----

## Method Descriptions

[TriangleMesh](class_trianglemesh.md) **generate_triangle_mesh**() |const| [🔗](class_spritebase3d.md)

Returns a [TriangleMesh](class_trianglemesh.md) with the sprite's vertices following its current configuration (such as its [axis](class_spritebase3d.md) and [pixel_size](class_spritebase3d.md)).

----

[bool](class_bool.md) **get_draw_flag**(flag\: [DrawFlags](class_spritebase3d.md)) |const| [🔗](class_spritebase3d.md)

Returns the value of the specified flag.

----

[Rect2](class_rect2.md) **get_item_rect**() |const| [🔗](class_spritebase3d.md)

Returns the rectangle representing this sprite.

----

|void| **set_draw_flag**(flag\: [DrawFlags](class_spritebase3d.md), enabled\: [bool](class_bool.md)) [🔗](class_spritebase3d.md)

If `true`, the specified flag will be enabled.
