---
title: "CurveTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_curvetexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_curvetexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_curvetexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b875f52e2567e9bc07f69851029b942dbdd3733206a8d3793f3323a7ed14f4f8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CurveTexture

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 1D texture where pixel brightness corresponds to points on a curve.

## Description

A 1D texture where pixel brightness corresponds to points on a unit [Curve](class_curve.md) resource, either in grayscale or in red. This visual representation simplifies the task of saving curves as image files.

If you need to store up to 3 curves within a single texture, use [CurveXYZTexture](class_curvexyztexture.md) instead. See also [GradientTexture1D](class_gradienttexture1d.md) and [GradientTexture2D](class_gradienttexture2d.md).

## Properties

| [Curve](class_curve.md) | [curve](class_curvetexture.md) |  |
| --- | --- | --- |
| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |
| [TextureMode](class_curvetexture.md) | [texture_mode](class_curvetexture.md) | `0` |
| [int](class_int.md) | [width](class_curvetexture.md) | `256` |

----

## Enumerations

enum **TextureMode**: [🔗](class_curvetexture.md)

[TextureMode](class_curvetexture.md) **TEXTURE_MODE_RGB** = `0`

Store the curve equally across the red, green and blue channels. This uses more video memory, but is more compatible with shaders that only read the green and blue values.

[TextureMode](class_curvetexture.md) **TEXTURE_MODE_RED** = `1`

Store the curve only in the red channel. This saves video memory, but some custom shaders may not be able to work with this.

----

## Property Descriptions

[Curve](class_curve.md) **curve** [🔗](class_curvetexture.md)

- |void| **set_curve**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_curve**()

The [Curve](class_curve.md) that is rendered onto the texture. Should be a unit [Curve](class_curve.md).

----

[TextureMode](class_curvetexture.md) **texture_mode** = `0` [🔗](class_curvetexture.md)

- |void| **set_texture_mode**(value\: [TextureMode](class_curvetexture.md))
- [TextureMode](class_curvetexture.md) **get_texture_mode**()

The format the texture should be generated with. When passing a CurveTexture as an input to a [Shader](class_shader.md), this may need to be adjusted.

----

[int](class_int.md) **width** = `256` [🔗](class_curvetexture.md)

- |void| **set_width**(value\: [int](class_int.md))
- [int](class_int.md) **get_width**()

The width of the texture (in pixels). Higher values make it possible to represent high-frequency data better (such as sudden direction changes), at the cost of increased generation time and memory usage.
