---
title: "Texture2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_texture2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_texture2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_texture2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 85d258321cfc01dd06cb7a9c43883ed87ef9cb86b30206b15ae922d267a35ae3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Texture2D

**Inherits:** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [AnimatedTexture](class_animatedtexture.md), [AtlasTexture](class_atlastexture.md), [CameraTexture](class_cameratexture.md), [CanvasTexture](class_canvastexture.md), [CompressedTexture2D](class_compressedtexture2d.md), [CurveTexture](class_curvetexture.md), [CurveXYZTexture](class_curvexyztexture.md), [DPITexture](class_dpitexture.md), [DrawableTexture2D](class_drawabletexture2d.md), [ExternalTexture](class_externaltexture.md), [GradientTexture1D](class_gradienttexture1d.md), [GradientTexture2D](class_gradienttexture2d.md), [ImageTexture](class_imagetexture.md), [MeshTexture](class_meshtexture.md), [NoiseTexture2D](class_noisetexture2d.md), [PlaceholderTexture2D](class_placeholdertexture2d.md), [PortableCompressedTexture2D](class_portablecompressedtexture2d.md), [StreamedTexture2D](class_streamedtexture2d.md), [Texture2DRD](class_texture2drd.md), [ViewportTexture](class_viewporttexture.md)

Texture for 2D and 3D.

## Description

A texture works by registering an image in the video hardware, which then can be used in 3D models or 2D [Sprite2D](class_sprite2d.md) or GUI [Control](class_control.md).

Textures are often created by loading them from a file. See [@GDScript.load()](class_@gdscript.md).

**Texture2D** is a base for other resources. It cannot be used directly.

**Note:** The maximum texture size is 16384×16384 pixels due to graphics hardware limitations. Larger textures may fail to import.

## Methods

| \|void\| | [_draw](class_texture2d.md)(to_canvas_item\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), modulate\: [Color](class_color.md), transpose\: [bool](class_bool.md)) \|virtual\| \|const\| |
| --- | --- |
| \|void\| | [_draw_rect](class_texture2d.md)(to_canvas_item\: [RID](class_rid.md), rect\: [Rect2](class_rect2.md), tile\: [bool](class_bool.md), modulate\: [Color](class_color.md), transpose\: [bool](class_bool.md)) \|virtual\| \|const\| |
| \|void\| | [_draw_rect_region](class_texture2d.md)(to_canvas_item\: [RID](class_rid.md), rect\: [Rect2](class_rect2.md), src_rect\: [Rect2](class_rect2.md), modulate\: [Color](class_color.md), transpose\: [bool](class_bool.md), clip_uv\: [bool](class_bool.md)) \|virtual\| \|const\| |
| [Format](class_image.md) | [_get_format](class_texture2d.md)() \|virtual\| \|const\| |
| [int](class_int.md) | [_get_height](class_texture2d.md)() \|virtual\| \|required\| \|const\| |
| [Image](class_image.md) | [_get_image](class_texture2d.md)() \|virtual\| \|const\| |
| [int](class_int.md) | [_get_mipmap_count](class_texture2d.md)() \|virtual\| \|const\| |
| [int](class_int.md) | [_get_width](class_texture2d.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_has_alpha](class_texture2d.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_has_mipmaps](class_texture2d.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_is_pixel_opaque](class_texture2d.md)(x\: [int](class_int.md), y\: [int](class_int.md)) \|virtual\| \|const\| |
| [Resource](class_resource.md) | [create_placeholder](class_texture2d.md)() \|const\| |
| \|void\| | [draw](class_texture2d.md)(canvas_item\: [RID](class_rid.md), position\: [Vector2](class_vector2.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), transpose\: [bool](class_bool.md) = false) \|const\| |
| \|void\| | [draw_rect](class_texture2d.md)(canvas_item\: [RID](class_rid.md), rect\: [Rect2](class_rect2.md), tile\: [bool](class_bool.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), transpose\: [bool](class_bool.md) = false) \|const\| |
| \|void\| | [draw_rect_region](class_texture2d.md)(canvas_item\: [RID](class_rid.md), rect\: [Rect2](class_rect2.md), src_rect\: [Rect2](class_rect2.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), transpose\: [bool](class_bool.md) = false, clip_uv\: [bool](class_bool.md) = true) \|const\| |
| [Format](class_image.md) | [get_format](class_texture2d.md)() \|const\| |
| [int](class_int.md) | [get_height](class_texture2d.md)() \|const\| |
| [Image](class_image.md) | [get_image](class_texture2d.md)() \|const\| |
| [int](class_int.md) | [get_mipmap_count](class_texture2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_size](class_texture2d.md)() \|const\| |
| [int](class_int.md) | [get_width](class_texture2d.md)() \|const\| |
| [bool](class_bool.md) | [has_alpha](class_texture2d.md)() \|const\| |
| [bool](class_bool.md) | [has_mipmaps](class_texture2d.md)() \|const\| |

----

## Method Descriptions

|void| **_draw**(to_canvas_item\: [RID](class_rid.md), pos\: [Vector2](class_vector2.md), modulate\: [Color](class_color.md), transpose\: [bool](class_bool.md)) |virtual| |const| [🔗](class_texture2d.md)

Called when the entire **Texture2D** is requested to be drawn over a [CanvasItem](class_canvasitem.md), with the top-left offset specified in `pos`. `modulate` specifies a multiplier for the colors being drawn, while `transpose` specifies whether drawing should be performed in column-major order instead of row-major order (resulting in 90-degree clockwise rotation).

**Note:** This is only used in 2D rendering, not 3D.

----

|void| **_draw_rect**(to_canvas_item\: [RID](class_rid.md), rect\: [Rect2](class_rect2.md), tile\: [bool](class_bool.md), modulate\: [Color](class_color.md), transpose\: [bool](class_bool.md)) |virtual| |const| [🔗](class_texture2d.md)

Called when the **Texture2D** is requested to be drawn onto [CanvasItem](class_canvasitem.md)'s specified `rect`. `modulate` specifies a multiplier for the colors being drawn, while `transpose` specifies whether drawing should be performed in column-major order instead of row-major order (resulting in 90-degree clockwise rotation).

**Note:** This is only used in 2D rendering, not 3D.

----

|void| **_draw_rect_region**(to_canvas_item\: [RID](class_rid.md), rect\: [Rect2](class_rect2.md), src_rect\: [Rect2](class_rect2.md), modulate\: [Color](class_color.md), transpose\: [bool](class_bool.md), clip_uv\: [bool](class_bool.md)) |virtual| |const| [🔗](class_texture2d.md)

Called when a part of the **Texture2D** specified by `src_rect`'s coordinates is requested to be drawn onto [CanvasItem](class_canvasitem.md)'s specified `rect`. `modulate` specifies a multiplier for the colors being drawn, while `transpose` specifies whether drawing should be performed in column-major order instead of row-major order (resulting in 90-degree clockwise rotation).

**Note:** This is only used in 2D rendering, not 3D.

----

[Format](class_image.md) **_get_format**() |virtual| |const| [🔗](class_texture2d.md)

Called when [get_format()](class_texture2d.md) is called.

----

[int](class_int.md) **_get_height**() |virtual| |required| |const| [🔗](class_texture2d.md)

Called when the **Texture2D**'s height is queried.

----

[Image](class_image.md) **_get_image**() |virtual| |const| [🔗](class_texture2d.md)

Called when [get_image()](class_texture2d.md) is called.

----

[int](class_int.md) **_get_mipmap_count**() |virtual| |const| [🔗](class_texture2d.md)

Called when [get_mipmap_count()](class_texture2d.md) is called.

----

[int](class_int.md) **_get_width**() |virtual| |required| |const| [🔗](class_texture2d.md)

Called when the **Texture2D**'s width is queried.

----

[bool](class_bool.md) **_has_alpha**() |virtual| |const| [🔗](class_texture2d.md)

Called when the presence of an alpha channel in the **Texture2D** is queried.

----

[bool](class_bool.md) **_has_mipmaps**() |virtual| |const| [🔗](class_texture2d.md)

Called when [has_mipmaps()](class_texture2d.md) is called.

----

[bool](class_bool.md) **_is_pixel_opaque**(x\: [int](class_int.md), y\: [int](class_int.md)) |virtual| |const| [🔗](class_texture2d.md)

Called when a pixel's opaque state in the **Texture2D** is queried at the specified `(x, y)` position.

----

[Resource](class_resource.md) **create_placeholder**() |const| [🔗](class_texture2d.md)

Creates a placeholder version of this resource ([PlaceholderTexture2D](class_placeholdertexture2d.md)).

----

|void| **draw**(canvas_item\: [RID](class_rid.md), position\: [Vector2](class_vector2.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), transpose\: [bool](class_bool.md) = false) |const| [🔗](class_texture2d.md)

Draws the texture using a [CanvasItem](class_canvasitem.md) with the [RenderingServer](class_renderingserver.md) API at the specified `position`.

----

|void| **draw_rect**(canvas_item\: [RID](class_rid.md), rect\: [Rect2](class_rect2.md), tile\: [bool](class_bool.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), transpose\: [bool](class_bool.md) = false) |const| [🔗](class_texture2d.md)

Draws the texture using a [CanvasItem](class_canvasitem.md) with the [RenderingServer](class_renderingserver.md) API.

----

|void| **draw_rect_region**(canvas_item\: [RID](class_rid.md), rect\: [Rect2](class_rect2.md), src_rect\: [Rect2](class_rect2.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), transpose\: [bool](class_bool.md) = false, clip_uv\: [bool](class_bool.md) = true) |const| [🔗](class_texture2d.md)

Draws a part of the texture using a [CanvasItem](class_canvasitem.md) with the [RenderingServer](class_renderingserver.md) API.

----

[Format](class_image.md) **get_format**() |const| [🔗](class_texture2d.md)

Returns the image format of the texture.

----

[int](class_int.md) **get_height**() |const| [🔗](class_texture2d.md)

Returns the texture height in pixels.

----

[Image](class_image.md) **get_image**() |const| [🔗](class_texture2d.md)

Returns an [Image](class_image.md) that is a copy of data from this **Texture2D** (a new [Image](class_image.md) is created each time). [Image](class_image.md)s can be accessed and manipulated directly.

**Note:** This will return `null` if this **Texture2D** is invalid.

**Note:** This will fetch the texture data from the GPU, which might cause performance problems when overused. Avoid calling [get_image()](class_texture2d.md) every frame, especially on large textures.

----

[int](class_int.md) **get_mipmap_count**() |const| [🔗](class_texture2d.md)

Returns the number of mipmaps of the texture.

----

[Vector2](class_vector2.md) **get_size**() |const| [🔗](class_texture2d.md)

Returns the texture size in pixels.

----

[int](class_int.md) **get_width**() |const| [🔗](class_texture2d.md)

Returns the texture width in pixels.

----

[bool](class_bool.md) **has_alpha**() |const| [🔗](class_texture2d.md)

Returns `true` if this **Texture2D** has an alpha channel.

----

[bool](class_bool.md) **has_mipmaps**() |const| [🔗](class_texture2d.md)

Returns `true` if the texture has mipmaps.
