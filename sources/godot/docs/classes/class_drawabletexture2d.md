---
title: "DrawableTexture2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_drawabletexture2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_drawabletexture2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_drawabletexture2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9b4acfc5b4f75ef42988193ad0141a638d2948b5a18f04e38b842691bf73093d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# DrawableTexture2D

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 2D texture that supports drawing to itself via Blit calls.

## Description

A 2D texture that can be modified via blit calls, copying from a target texture to itself. Primarily intended to be managed in code, a user must call [setup()](class_drawabletexture2d.md) to initialize the state before drawing. Each [blit_rect()](class_drawabletexture2d.md) call takes at least a rectangle, the area to draw to, and another texture, what to be drawn. The draw calls use a Texture_Blit Shader to process and calculate the result, pixel by pixel. Users can supply their own ShaderMaterial with custom Texture_Blit shaders for more complex behaviors.

## Properties

| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |
| --- | --- | --- |

## Methods

| \|void\| | [blit_rect](class_drawabletexture2d.md)(rect\: [Rect2i](class_rect2i.md), source\: [Texture2D](class_texture2d.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), mipmap\: [int](class_int.md) = 0, material\: [Material](class_material.md) = null) |
| --- | --- |
| \|void\| | [blit_rect_multi](class_drawabletexture2d.md)(rect\: [Rect2i](class_rect2i.md), sources\: [Array](class_array.md)\[[Texture2D](class_texture2d.md)\], extra_targets\: [Array](class_array.md)\[[DrawableTexture2D](class_drawabletexture2d.md)\], modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), mipmap\: [int](class_int.md) = 0, material\: [Material](class_material.md) = null) |
| \|void\| | [generate_mipmaps](class_drawabletexture2d.md)() |
| [bool](class_bool.md) | [get_use_mipmaps](class_drawabletexture2d.md)() \|const\| |
| \|void\| | [set_format](class_drawabletexture2d.md)(format\: [DrawableFormat](class_drawabletexture2d.md)) |
| \|void\| | [set_use_mipmaps](class_drawabletexture2d.md)(mipmaps\: [bool](class_bool.md)) |
| \|void\| | [setup](class_drawabletexture2d.md)(width\: [int](class_int.md), height\: [int](class_int.md), format\: [DrawableFormat](class_drawabletexture2d.md), color\: [Color](class_color.md) = Color(1, 1, 1, 1), use_mipmaps\: [bool](class_bool.md) = false) |

----

## Enumerations

enum **DrawableFormat**: [🔗](class_drawabletexture2d.md)

[DrawableFormat](class_drawabletexture2d.md) **DRAWABLE_FORMAT_RGBA8** = `0`

OpenGL texture format RGBA with four components, each with a bitdepth of 8.

[DrawableFormat](class_drawabletexture2d.md) **DRAWABLE_FORMAT_RGBA8_SRGB** = `1`

OpenGL texture format RGBA with four components, each with a bitdepth of 8.

When drawn to, a linear to sRGB color encoding conversion is performed.

[DrawableFormat](class_drawabletexture2d.md) **DRAWABLE_FORMAT_RGBAH** = `2`

OpenGL texture format GL_RGBA16F where there are four components, each a 16-bit "half-precision" floating-point value.

[DrawableFormat](class_drawabletexture2d.md) **DRAWABLE_FORMAT_RGBAF** = `3`

OpenGL texture format GL_RGBA32F where there are four components, each a 32-bit floating-point value.

----

## Method Descriptions

|void| **blit_rect**(rect\: [Rect2i](class_rect2i.md), source\: [Texture2D](class_texture2d.md), modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), mipmap\: [int](class_int.md) = 0, material\: [Material](class_material.md) = null) [🔗](class_drawabletexture2d.md)

**Experimental:** This method may be changed or removed in future versions.

Draws to given `rect` on this texture by copying from the given `source`. A `modulate` color can be passed in for the shader to use, but defaults to White. The `mipmap` value can specify a draw to a lower mipmap level. The `material` parameter can take a ShaderMaterial with a TextureBlit Shader for custom drawing behavior.

----

|void| **blit_rect_multi**(rect\: [Rect2i](class_rect2i.md), sources\: [Array](class_array.md)\[[Texture2D](class_texture2d.md)\], extra_targets\: [Array](class_array.md)\[[DrawableTexture2D](class_drawabletexture2d.md)\], modulate\: [Color](class_color.md) = Color(1, 1, 1, 1), mipmap\: [int](class_int.md) = 0, material\: [Material](class_material.md) = null) [🔗](class_drawabletexture2d.md)

**Experimental:** This method may be changed or removed in future versions.

Draws to the given `rect` on this texture, as well as on up to 3 DrawableTexture `extra_targets`. All `extra_targets` must be the same size and DrawableFormat as the original target, otherwise the Shader may fail. Expects up to 4 Texture `sources`, but will replace missing `sources` with default Black Textures.

----

|void| **generate_mipmaps**() [🔗](class_drawabletexture2d.md)

Re-calculates the mipmaps for this texture on demand.

----

[bool](class_bool.md) **get_use_mipmaps**() |const| [🔗](class_drawabletexture2d.md)

Returns `true` if mipmaps are set to be used on this DrawableTexture.

----

|void| **set_format**(format\: [DrawableFormat](class_drawabletexture2d.md)) [🔗](class_drawabletexture2d.md)

Sets the format of this DrawableTexture.

----

|void| **set_use_mipmaps**(mipmaps\: [bool](class_bool.md)) [🔗](class_drawabletexture2d.md)

Sets if mipmaps should be used on this DrawableTexture.

----

|void| **setup**(width\: [int](class_int.md), height\: [int](class_int.md), format\: [DrawableFormat](class_drawabletexture2d.md), color\: [Color](class_color.md) = Color(1, 1, 1, 1), use_mipmaps\: [bool](class_bool.md) = false) [🔗](class_drawabletexture2d.md)

**Experimental:** This method may be changed or removed in future versions.

Initializes the DrawableTexture to a White texture of the given `width`, `height`, and `format`.
