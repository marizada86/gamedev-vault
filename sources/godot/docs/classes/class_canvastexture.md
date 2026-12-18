---
title: "CanvasTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_canvastexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_canvastexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_canvastexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2869e8a2496bf12d63c7fd0a4a629b1826271202681f84c176df4262862977bc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CanvasTexture

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Texture with optional normal and specular maps for use in 2D rendering.

## Description

**CanvasTexture** is an alternative to [ImageTexture](class_imagetexture.md) for 2D rendering. It allows using normal maps and specular maps in any node that inherits from [CanvasItem](class_canvasitem.md). **CanvasTexture** also allows overriding the texture's filter and repeat mode independently of the node's properties (or the project settings).

**Note:** **CanvasTexture** cannot be used in 3D. It will not display correctly when applied to any [VisualInstance3D](class_visualinstance3d.md), such as [Sprite3D](class_sprite3d.md) or [Decal](class_decal.md). For physically-based materials in 3D, use [BaseMaterial3D](class_basematerial3d.md) instead.

## Tutorials

- [2D Lights and Shadows](../tutorials/2d/2d_lights_and_shadows.md)

## Properties

| [Texture2D](class_texture2d.md) | [diffuse_texture](class_canvastexture.md) |  |
| --- | --- | --- |
| [Texture2D](class_texture2d.md) | [normal_texture](class_canvastexture.md) |  |
| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |
| [Color](class_color.md) | [specular_color](class_canvastexture.md) | `Color(1, 1, 1, 1)` |
| [float](class_float.md) | [specular_shininess](class_canvastexture.md) | `1.0` |
| [Texture2D](class_texture2d.md) | [specular_texture](class_canvastexture.md) |  |
| [TextureFilter](class_canvasitem.md) | [texture_filter](class_canvastexture.md) | `0` |
| [TextureRepeat](class_canvasitem.md) | [texture_repeat](class_canvastexture.md) | `0` |

----

## Property Descriptions

[Texture2D](class_texture2d.md) **diffuse_texture** [🔗](class_canvastexture.md)

- |void| **set_diffuse_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_diffuse_texture**()

The diffuse (color) texture to use. This is the main texture you want to set in most cases.

----

[Texture2D](class_texture2d.md) **normal_texture** [🔗](class_canvastexture.md)

- |void| **set_normal_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_normal_texture**()

The normal map texture to use. Only has a visible effect if [Light2D](class_light2d.md)s are affecting this **CanvasTexture**.

**Note:** Godot expects the normal map to use X+, Y+, and Z+ coordinates. See [this page](http://wiki.polycount.com/wiki/Normal_Map_Technical_Details#Common_Swizzle_Coordinates) for a comparison of normal map coordinates expected by popular engines.

----

[Color](class_color.md) **specular_color** = `Color(1, 1, 1, 1)` [🔗](class_canvastexture.md)

- |void| **set_specular_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_specular_color**()

The multiplier for specular reflection colors. The [Light2D](class_light2d.md)'s color is also taken into account when determining the reflection color. Only has a visible effect if [Light2D](class_light2d.md)s are affecting this **CanvasTexture**.

----

[float](class_float.md) **specular_shininess** = `1.0` [🔗](class_canvastexture.md)

- |void| **set_specular_shininess**(value\: [float](class_float.md))
- [float](class_float.md) **get_specular_shininess**()

The specular exponent for [Light2D](class_light2d.md) specular reflections. Higher values result in a more glossy/"wet" look, with reflections becoming more localized and less visible overall. The default value of `1.0` disables specular reflections entirely. Only has a visible effect if [Light2D](class_light2d.md)s are affecting this **CanvasTexture**.

----

[Texture2D](class_texture2d.md) **specular_texture** [🔗](class_canvastexture.md)

- |void| **set_specular_texture**(value\: [Texture2D](class_texture2d.md))
- [Texture2D](class_texture2d.md) **get_specular_texture**()

The specular map to use for [Light2D](class_light2d.md) specular reflections. This should be a grayscale or colored texture, with brighter areas resulting in a higher [specular_shininess](class_canvastexture.md) value. Using a colored [specular_texture](class_canvastexture.md) allows controlling specular shininess on a per-channel basis. Only has a visible effect if [Light2D](class_light2d.md)s are affecting this **CanvasTexture**.

----

[TextureFilter](class_canvasitem.md) **texture_filter** = `0` [🔗](class_canvastexture.md)

- |void| **set_texture_filter**(value\: [TextureFilter](class_canvasitem.md))
- [TextureFilter](class_canvasitem.md) **get_texture_filter**()

The texture filtering mode to use when drawing this **CanvasTexture**.

----

[TextureRepeat](class_canvasitem.md) **texture_repeat** = `0` [🔗](class_canvastexture.md)

- |void| **set_texture_repeat**(value\: [TextureRepeat](class_canvasitem.md))
- [TextureRepeat](class_canvasitem.md) **get_texture_repeat**()

The texture repeat mode to use when drawing this **CanvasTexture**.
