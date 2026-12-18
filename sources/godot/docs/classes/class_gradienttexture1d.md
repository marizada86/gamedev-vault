---
title: "GradientTexture1D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gradienttexture1d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gradienttexture1d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gradienttexture1d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7edb9655938beacc7411ec61c6aea7759cb0874ee7554d447be65e8066a1e752
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GradientTexture1D

**Inherits:** [Texture2D](class_texture2d.md) **<** [Texture](class_texture.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A 1D texture that uses colors obtained from a [Gradient](class_gradient.md).

## Description

A 1D texture that obtains colors from a [Gradient](class_gradient.md) to fill the texture data. The texture is filled by sampling the gradient for each pixel. Therefore, the texture does not necessarily represent an exact copy of the gradient, as it may miss some colors if there are not enough pixels. See also [GradientTexture2D](class_gradienttexture2d.md), [CurveTexture](class_curvetexture.md) and [CurveXYZTexture](class_curvexyztexture.md).

## Properties

| [Gradient](class_gradient.md) | [gradient](class_gradienttexture1d.md) |  |
| --- | --- | --- |
| [bool](class_bool.md) | resource_local_to_scene | `false` (overrides [Resource](class_resource.md)) |
| [bool](class_bool.md) | [use_hdr](class_gradienttexture1d.md) | `false` |
| [int](class_int.md) | [width](class_gradienttexture1d.md) | `256` |

----

## Property Descriptions

[Gradient](class_gradient.md) **gradient** [🔗](class_gradienttexture1d.md)

- |void| **set_gradient**(value\: [Gradient](class_gradient.md))
- [Gradient](class_gradient.md) **get_gradient**()

The [Gradient](class_gradient.md) used to fill the texture.

----

[bool](class_bool.md) **use_hdr** = `false` [🔗](class_gradienttexture1d.md)

- |void| **set_use_hdr**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_hdr**()

If `true`, the generated texture will support high dynamic range ([Image.FORMAT_RGBAF](class_image.md) format). This allows for glow effects to work if [Environment.glow_enabled](class_environment.md) is `true`. If `false`, the generated texture will use low dynamic range; overbright colors will be clamped ([Image.FORMAT_RGBA8](class_image.md) format).

----

[int](class_int.md) **width** = `256` [🔗](class_gradienttexture1d.md)

- |void| **set_width**(value\: [int](class_int.md))
- [int](class_int.md) **get_width**()

The number of color samples that will be obtained from the [Gradient](class_gradient.md).
