---
title: "GradientTexture2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gradienttexture2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gradienttexture2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gradienttexture2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 24c7a58c14d5347895aaedfa304f2949e98c67f414e525c48634a86e7b26a2c3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GradientTexture2D

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 2D texture that creates a pattern with colors obtained from a [Gradient](class_gradient.md).

## Description

A 2D texture that obtains colors from a [Gradient](class_gradient.md) to fill the texture data. This texture is able to transform a color transition into different patterns such as a linear or a radial gradient. The texture is filled by interpolating colors starting from [fill_from](class_gradienttexture2d.md) to [fill_to](class_gradienttexture2d.md) offsets by default, but the gradient fill can be repeated to cover the entire texture.

The gradient is sampled individually for each pixel so it does not necessarily represent an exact copy of the gradient (see [width](class_gradienttexture2d.md) and [height](class_gradienttexture2d.md)). See also [GradientTexture1D](class_gradienttexture1d.md), [CurveTexture](class_curvetexture.md) and [CurveXYZTexture](class_curvexyztexture.md).

## Properties

| [Fill](class_gradienttexture2d.md) | [fill](class_gradienttexture2d.md) | `0` |
| --- | --- | --- |
| [Vector2](class_vector2.md) | [fill_from](class_gradienttexture2d.md) | `Vector2(0, 0)` |
| [Vector2](class_vector2.md) | [fill_to](class_gradienttexture2d.md) | `Vector2(1, 0)` |
| [Gradient](class_gradient.md) | [gradient](class_gradienttexture2d.md) |  |
| [int](class_int.md) | [height](class_gradienttexture2d.md) | `64` |
| [Repeat](class_gradienttexture2d.md) | [repeat](class_gradienttexture2d.md) | `0` |
| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |
| [bool](class_bool.md) | [use_hdr](class_gradienttexture2d.md) | `false` |
| [int](class_int.md) | [width](class_gradienttexture2d.md) | `64` |

----

## Enumerations

enum **Fill**: [🔗](class_gradienttexture2d.md)

[Fill](class_gradienttexture2d.md) **FILL_LINEAR** = `0`

The colors are linearly interpolated in a straight line.

[Fill](class_gradienttexture2d.md) **FILL_RADIAL** = `1`

The colors are linearly interpolated in a circular pattern.

[Fill](class_gradienttexture2d.md) **FILL_SQUARE** = `2`

The colors are linearly interpolated in a square pattern.

[Fill](class_gradienttexture2d.md) **FILL_CONIC** = `3`

The colors are linearly interpolated in a cone pattern.

----

enum **Repeat**: [🔗](class_gradienttexture2d.md)

[Repeat](class_gradienttexture2d.md) **REPEAT_NONE** = `0`

The gradient fill is restricted to the range defined by [fill_from](class_gradienttexture2d.md) to [fill_to](class_gradienttexture2d.md) offsets.

[Repeat](class_gradienttexture2d.md) **REPEAT** = `1`

The texture is filled starting from [fill_from](class_gradienttexture2d.md) to [fill_to](class_gradienttexture2d.md) offsets, repeating the same pattern in both directions.

[Repeat](class_gradienttexture2d.md) **REPEAT_MIRROR** = `2`

The texture is filled starting from [fill_from](class_gradienttexture2d.md) to [fill_to](class_gradienttexture2d.md) offsets, mirroring the pattern in both directions.

----

## Property Descriptions

[Fill](class_gradienttexture2d.md) **fill** = `0` [🔗](class_gradienttexture2d.md)

- |void| **set_fill**(value\: [Fill](class_gradienttexture2d.md))
- [Fill](class_gradienttexture2d.md) **get_fill**()

The gradient's fill type.

----

[Vector2](class_vector2.md) **fill_from** = `Vector2(0, 0)` [🔗](class_gradienttexture2d.md)

- |void| **set_fill_from**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_fill_from**()

The initial offset used to fill the texture specified in UV coordinates.

----

[Vector2](class_vector2.md) **fill_to** = `Vector2(1, 0)` [🔗](class_gradienttexture2d.md)

- |void| **set_fill_to**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_fill_to**()

The final offset used to fill the texture specified in UV coordinates.

----

[Gradient](class_gradient.md) **gradient** [🔗](class_gradienttexture2d.md)

- |void| **set_gradient**(value\: [Gradient](class_gradient.md))
- [Gradient](class_gradient.md) **get_gradient**()

The [Gradient](class_gradient.md) used to fill the texture.

----

[int](class_int.md) **height** = `64` [🔗](class_gradienttexture2d.md)

- |void| **set_height**(value\: [int](class_int.md))
- [int](class_int.md) **get_height**()

The number of vertical color samples that will be obtained from the [Gradient](class_gradient.md), which also represents the texture's height.

----

[Repeat](class_gradienttexture2d.md) **repeat** = `0` [🔗](class_gradienttexture2d.md)

- |void| **set_repeat**(value\: [Repeat](class_gradienttexture2d.md))
- [Repeat](class_gradienttexture2d.md) **get_repeat**()

The gradient's repeat type.

----

[bool](class_bool.md) **use_hdr** = `false` [🔗](class_gradienttexture2d.md)

- |void| **set_use_hdr**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_hdr**()

If `true`, the generated texture will support high dynamic range ([Image.FORMAT_RGBAF](class_image.md) format). This allows for glow effects to work if [Environment.glow_enabled](class_environment.md) is `true`. If `false`, the generated texture will use low dynamic range; overbright colors will be clamped ([Image.FORMAT_RGBA8](class_image.md) format).

----

[int](class_int.md) **width** = `64` [🔗](class_gradienttexture2d.md)

- |void| **set_width**(value\: [int](class_int.md))
- [int](class_int.md) **get_width**()

The number of horizontal color samples that will be obtained from the [Gradient](class_gradient.md), which also represents the texture's width.
