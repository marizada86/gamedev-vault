---
title: "CurveXYZTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_curvexyztexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_curvexyztexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_curvexyztexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ea22c2eb25377dcc6f47de8197ee10c311b1cd6aa936dcf9d6bcaacf52c7f11f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CurveXYZTexture

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 1D texture where the red, green, and blue color channels correspond to points on 3 curves.

## Description

A 1D texture where the red, green, and blue color channels correspond to points on 3 unit [Curve](class_curve.md) resources. Compared to using separate [CurveTexture](class_curvetexture.md)s, this further simplifies the task of saving curves as image files.

If you only need to store one curve within a single texture, use [CurveTexture](class_curvetexture.md) instead. See also [GradientTexture1D](class_gradienttexture1d.md) and [GradientTexture2D](class_gradienttexture2d.md).

## Properties

| [Curve](class_curve.md) | [curve_x](class_curvexyztexture.md) |  |
| --- | --- | --- |
| [Curve](class_curve.md) | [curve_y](class_curvexyztexture.md) |  |
| [Curve](class_curve.md) | [curve_z](class_curvexyztexture.md) |  |
| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |
| [int](class_int.md) | [width](class_curvexyztexture.md) | `256` |

----

## Property Descriptions

[Curve](class_curve.md) **curve_x** [🔗](class_curvexyztexture.md)

- |void| **set_curve_x**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_curve_x**()

The [Curve](class_curve.md) that is rendered onto the texture's red channel. Should be a unit [Curve](class_curve.md).

----

[Curve](class_curve.md) **curve_y** [🔗](class_curvexyztexture.md)

- |void| **set_curve_y**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_curve_y**()

The [Curve](class_curve.md) that is rendered onto the texture's green channel. Should be a unit [Curve](class_curve.md).

----

[Curve](class_curve.md) **curve_z** [🔗](class_curvexyztexture.md)

- |void| **set_curve_z**(value\: [Curve](class_curve.md))
- [Curve](class_curve.md) **get_curve_z**()

The [Curve](class_curve.md) that is rendered onto the texture's blue channel. Should be a unit [Curve](class_curve.md).

----

[int](class_int.md) **width** = `256` [🔗](class_curvexyztexture.md)

- |void| **set_width**(value\: [int](class_int.md))
- [int](class_int.md) **get_width**()

The width of the texture (in pixels). Higher values make it possible to represent high-frequency data better (such as sudden direction changes), at the cost of increased generation time and memory usage.
