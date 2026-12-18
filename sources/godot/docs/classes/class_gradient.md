---
title: "Gradient"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_gradient.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_gradient.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_gradient.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: acb31ba6387f892590145ff37bedc5224c58d053a9485e896c2323fe4969ace7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Gradient

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A color transition.

## Description

This resource describes a color transition by defining a set of colored points and how to interpolate between them.

See also [Curve](class_curve.md) which supports more complex easing methods, but does not support colors.

## Properties

| [PackedColorArray](class_packedcolorarray.md) | [colors](class_gradient.md) | `PackedColorArray(0, 0, 0, 1, 1, 1, 1, 1)` |
| --- | --- | --- |
| [ColorSpace](class_gradient.md) | [interpolation_color_space](class_gradient.md) | `0` |
| [InterpolationMode](class_gradient.md) | [interpolation_mode](class_gradient.md) | `0` |
| [PackedFloat32Array](class_packedfloat32array.md) | [offsets](class_gradient.md) | `PackedFloat32Array(0, 1)` |

## Methods

| \|void\| | [add_point](class_gradient.md)(offset\: [float](class_float.md), color\: [Color](class_color.md)) |
| --- | --- |
| [Color](class_color.md) | [get_color](class_gradient.md)(point\: [int](class_int.md)) |
| [float](class_float.md) | [get_offset](class_gradient.md)(point\: [int](class_int.md)) |
| [int](class_int.md) | [get_point_count](class_gradient.md)() \|const\| |
| \|void\| | [remove_point](class_gradient.md)(point\: [int](class_int.md)) |
| \|void\| | [reverse](class_gradient.md)() |
| [Color](class_color.md) | [sample](class_gradient.md)(offset\: [float](class_float.md)) |
| \|void\| | [set_color](class_gradient.md)(point\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [set_offset](class_gradient.md)(point\: [int](class_int.md), offset\: [float](class_float.md)) |

----

## Enumerations

enum **InterpolationMode**: [🔗](class_gradient.md)

[InterpolationMode](class_gradient.md) **GRADIENT_INTERPOLATE_LINEAR** = `0`

Linear interpolation.

[InterpolationMode](class_gradient.md) **GRADIENT_INTERPOLATE_CONSTANT** = `1`

Constant interpolation, color changes abruptly at each point and stays uniform between. This might cause visible aliasing when used for a gradient texture in some cases.

[InterpolationMode](class_gradient.md) **GRADIENT_INTERPOLATE_CUBIC** = `2`

Cubic interpolation.

----

enum **ColorSpace**: [🔗](class_gradient.md)

[ColorSpace](class_gradient.md) **GRADIENT_COLOR_SPACE_SRGB** = `0`

sRGB color space.

[ColorSpace](class_gradient.md) **GRADIENT_COLOR_SPACE_LINEAR_SRGB** = `1`

Linear sRGB color space.

[ColorSpace](class_gradient.md) **GRADIENT_COLOR_SPACE_OKLAB** = `2`

[Oklab](https://bottosson.github.io/posts/oklab/) color space. This color space provides a smooth and uniform-looking transition between colors.

----

## Property Descriptions

[PackedColorArray](class_packedcolorarray.md) **colors** = `PackedColorArray(0, 0, 0, 1, 1, 1, 1, 1)` [🔗](class_gradient.md)

- |void| **set_colors**(value\: [PackedColorArray](class_packedcolorarray.md))
- [PackedColorArray](class_packedcolorarray.md) **get_colors**()

Gradient's colors as a [PackedColorArray](class_packedcolorarray.md).

**Note:** Setting this property updates all colors at once. To update any color individually use [set_color()](class_gradient.md).

----

[ColorSpace](class_gradient.md) **interpolation_color_space** = `0` [🔗](class_gradient.md)

- |void| **set_interpolation_color_space**(value\: [ColorSpace](class_gradient.md))
- [ColorSpace](class_gradient.md) **get_interpolation_color_space**()

The color space used to interpolate between points of the gradient. It does not affect the returned colors, which will always use nonlinear sRGB encoding.

**Note:** This setting has no effect when [interpolation_mode](class_gradient.md) is set to [GRADIENT_INTERPOLATE_CONSTANT](class_gradient.md).

----

[InterpolationMode](class_gradient.md) **interpolation_mode** = `0` [🔗](class_gradient.md)

- |void| **set_interpolation_mode**(value\: [InterpolationMode](class_gradient.md))
- [InterpolationMode](class_gradient.md) **get_interpolation_mode**()

The algorithm used to interpolate between points of the gradient.

----

[PackedFloat32Array](class_packedfloat32array.md) **offsets** = `PackedFloat32Array(0, 1)` [🔗](class_gradient.md)

- |void| **set_offsets**(value\: [PackedFloat32Array](class_packedfloat32array.md))
- [PackedFloat32Array](class_packedfloat32array.md) **get_offsets**()

Gradient's offsets as a [PackedFloat32Array](class_packedfloat32array.md).

**Note:** Setting this property updates all offsets at once. To update any offset individually use [set_offset()](class_gradient.md).

----

## Method Descriptions

|void| **add_point**(offset\: [float](class_float.md), color\: [Color](class_color.md)) [🔗](class_gradient.md)

Adds the specified color to the gradient, with the specified offset.

----

[Color](class_color.md) **get_color**(point\: [int](class_int.md)) [🔗](class_gradient.md)

Returns the color of the gradient color at index `point`.

----

[float](class_float.md) **get_offset**(point\: [int](class_int.md)) [🔗](class_gradient.md)

Returns the offset of the gradient color at index `point`.

----

[int](class_int.md) **get_point_count**() |const| [🔗](class_gradient.md)

Returns the number of colors in the gradient.

----

|void| **remove_point**(point\: [int](class_int.md)) [🔗](class_gradient.md)

Removes the color at index `point`.

----

|void| **reverse**() [🔗](class_gradient.md)

Reverses/mirrors the gradient.

**Note:** This method mirrors all points around the middle of the gradient, which may produce unexpected results when [interpolation_mode](class_gradient.md) is set to [GRADIENT_INTERPOLATE_CONSTANT](class_gradient.md).

----

[Color](class_color.md) **sample**(offset\: [float](class_float.md)) [🔗](class_gradient.md)

Returns the interpolated color specified by `offset`. `offset` should be between `0.0` and `1.0` (inclusive). Using a value lower than `0.0` will return the same color as `0.0`, and using a value higher than `1.0` will return the same color as `1.0`. If your input value is not within this range, consider using [@GlobalScope.remap()](class_@globalscope.md) on the input value with output values set to `0.0` and `1.0`.

----

|void| **set_color**(point\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_gradient.md)

Sets the color of the gradient color at index `point`.

----

|void| **set_offset**(point\: [int](class_int.md), offset\: [float](class_float.md)) [🔗](class_gradient.md)

Sets the offset for the gradient color at index `point`.
